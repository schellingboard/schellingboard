# services.schellingboard: SchellingBoard as a NixOS service, built from this
# repository. The flake passes in its packages, so the default is the build of
# the same commit.
packages: {
  config,
  lib,
  pkgs,
  ...
}: let
  cfg = config.services.schellingboard;
  stateDir = "/var/lib/schellingboard";
  apply = lib.getExe' cfg.package "schellingboard-apply";
  json = pkgs.formats.json {};

  declared = lib.filterAttrsRecursive (_: value: value != null) (removeAttrs cfg.declared ["files"]);
  isDeclared = cfg.declared.files != [] || lib.any (part: part != {}) (lib.attrValues declared);

  # They become parts of credential names, where ":" and "/" have a meaning.
  badKeys = lib.filter (key: builtins.match "[A-Za-z0-9][A-Za-z0-9_-]*" key == null) (lib.attrNames cfg.declared.people);

  # The service's user cannot read these files, so systemd hands it copies.
  passwordFiles = lib.filterAttrs (_: file: file != null) (lib.mapAttrs (_: person: person.initialPasswordFile) cfg.declared.people);
  credentials =
    lib.imap0 (i: file: "declared-${toString i}:${file}") cfg.declared.files
    ++ lib.mapAttrsToList (key: file: "password-${key}:${file}") passwordFiles;

  declaredFile = json.generate "schellingboard-declared.json" (lib.recursiveUpdate declared {
    people = lib.mapAttrs (key: _: {initialPasswordFile = "password-${key}";}) passwordFiles;
  });
  # systemd refuses to start a service whose credential file is missing, unless
  # there is a default. Blank ones are reported by schellingboard-apply.
  blankCredentials = map (credential: "${lib.head (lib.splitString ":" credential)}:\\n") credentials;

  # Tried on an empty database, so that a mistake fails the build instead of
  # stopping the site.
  checkedFile =
    if pkgs.stdenv.buildPlatform.canExecute pkgs.stdenv.hostPlatform
    then
      pkgs.runCommand "schellingboard-declared-checked.json" {} ''
        ${apply} --check ${declaredFile}
        cp ${declaredFile} $out
      ''
    else declaredFile;

  secret = ["SITE_PASSWORD" "AUTH_SECRET" "SMTP_PASSWORD" "SMTP_URL"];
in {
  options.services.schellingboard = {
    enable = lib.mkEnableOption "SchellingBoard, a scheduling app for participant-driven events";

    package = lib.mkOption {
      type = lib.types.package;
      default = packages.${pkgs.stdenv.hostPlatform.system}.default;
      defaultText = lib.literalExpression "schellingboard.packages.\${system}.default";
      description = "The SchellingBoard package to run.";
    };

    port = lib.mkOption {
      type = lib.types.port;
      default = 3000;
      description = ''
        The port to listen on. The app listens on every address; the firewall
        keeps it closed unless `openFirewall` is set, so a reverse proxy on
        the same host is what reaches it.
      '';
    };

    openFirewall = lib.mkOption {
      type = lib.types.bool;
      default = false;
      description = ''
        Open `port` in the firewall, to reach the app directly: a laptop on
        the venue's wifi for a trial run. Installing it to a phone's home
        screen and notifications need HTTPS, so for an event put a reverse
        proxy in front instead.
      '';
    };

    settings = lib.mkOption {
      type = lib.types.attrsOf lib.types.str;
      default = {};
      example = lib.literalExpression ''
        {
          SITE_URL = "https://sessions.example.org";
          SB_TRUSTED_PROXIES = "1";
          SMTP_HOST = "smtp.example.org";
          SMTP_FROM = "sessions@example.org";
        }
      '';
      description = ''
        Environment variables for everything that is not secret; the
        Configuration guide lists every one. They end up in the
        world-readable Nix store, so put passwords in `environmentFile`.
      '';
    };

    environmentFile = lib.mkOption {
      # Not types.path: a path literal would copy the secrets into the store.
      type = lib.types.nullOr lib.types.str;
      default = null;
      example = "/run/secrets/schellingboard";
      description = ''
        A file of `NAME=value` lines for the secret settings:
        ${lib.concatMapStringsSep ", " (s: "`${s}`") secret}. Without an
        `AUTH_SECRET` in it, one is generated on the first start and kept in
        `${stateDir}/auth-secret`.
      '';
    };

    declared = import ./module-declared.nix {inherit lib;};
  };

  config = lib.mkIf cfg.enable {
    assertions = [
      {
        assertion = !lib.any (s: cfg.settings ? ${s}) secret;
        message = ''
          services.schellingboard.settings holds one of ${lib.concatStringsSep ", " secret},
          which would be written to the world-readable Nix store. Put it in
          services.schellingboard.environmentFile.
        '';
      }
      {
        assertion = badKeys == [];
        message = ''
          services.schellingboard.declared.people has keys with other characters
          than letters, digits, dashes and underscores: ${lib.concatStringsSep ", " badKeys}
        '';
      }
    ];

    systemd.services.schellingboard = {
      description = "SchellingBoard";
      wantedBy = ["multi-user.target"];
      wants = ["network-online.target"];
      after = ["network-online.target"];

      environment =
        {
          PORT = toString cfg.port;
          DATABASE_URL = "file:${stateDir}/data.db";
          SB_UPLOADS_DIR = "${stateDir}/uploads";
        }
        // cfg.settings;

      # A declaration that cannot be applied must not take the site down. The
      # limit keeps a stuck one under systemd's own start timeout.
      preStart = lib.mkIf isDeclared ''
        if ! ${lib.getExe' pkgs.coreutils "timeout"} -k 5 60 ${lib.concatStringsSep " " (
          [apply checkedFile]
          ++ lib.imap0 (i: _: "\"$CREDENTIALS_DIRECTORY/declared-${toString i}\"") cfg.declared.files
        )}; then
          echo "<3>schellingboard: DECLARED CONFIGURATION NOT APPLIED. Starting with every setting as it was; the reason is above." >&2
        fi
      '';

      script = ''
        if [ -z "''${AUTH_SECRET:-}" ]; then
          if [ ! -s ${stateDir}/auth-secret ]; then
            (umask 077; head -c 32 /dev/urandom | base64 > ${stateDir}/auth-secret)
          fi
          AUTH_SECRET=$(cat ${stateDir}/auth-secret)
          export AUTH_SECRET
        fi
        exec ${lib.getExe cfg.package}
      '';

      serviceConfig = {
        LoadCredential = credentials;
        SetCredential = blankCredentials;
        EnvironmentFile = lib.optional (cfg.environmentFile != null) cfg.environmentFile;
        DynamicUser = true;
        StateDirectory = "schellingboard";
        StateDirectoryMode = "0700";
        Restart = "on-failure";
        RestartSec = 5;

        # It serves HTTP and sends mail, web push and the release check; it
        # needs nothing else.
        RestrictAddressFamilies = ["AF_INET" "AF_INET6" "AF_UNIX"];
        ProtectHome = true;
        ProtectSystem = "strict";
        PrivateTmp = true;
        PrivateDevices = true;
        DevicePolicy = "closed";
        PrivateUsers = true;
        PrivateIPC = true;
        ProtectProc = "invisible";
        ProcSubset = "pid";
        ProtectClock = true;
        ProtectHostname = true;
        ProtectKernelLogs = true;
        ProtectKernelModules = true;
        ProtectKernelTunables = true;
        ProtectControlGroups = true;
        CapabilityBoundingSet = "";
        NoNewPrivileges = true;
        RestrictNamespaces = true;
        RestrictRealtime = true;
        RestrictSUIDSGID = true;
        LockPersonality = true;
        RemoveIPC = true;
        SystemCallArchitectures = "native";
        SystemCallFilter = ["@system-service" "~@privileged"];
        SystemCallErrorNumber = "EPERM";
        UMask = "0077";
      };
    };

    networking.firewall.allowedTCPPorts = lib.mkIf cfg.openFirewall [cfg.port];
  };
}
