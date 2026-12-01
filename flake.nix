# Nix entry points: SchellingBoard built from source, a NixOS service for
# hosting it, and a shell with the tools it is developed with. None of it is
# needed to use or work on the project; Docker and `make install` remain the
# documented paths.
{
  description = "SchellingBoard, a scheduling app for participant-driven events";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = {
    self,
    nixpkgs,
  }: let
    lib = nixpkgs.lib;
    linux = ["x86_64-linux" "aarch64-linux"];
    forSystems = systems: f: lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
    # The commit, for the footer's version, as scripts/app-version.js gives it.
    appVersion =
      if self ? rev
      then lib.substring 0 8 self.rev
      else if self ? dirtyRev
      then "${lib.substring 0 8 self.dirtyRev}-dirty"
      else "dev";
  in {
    packages = forSystems linux (pkgs: {
      default = self.packages.${pkgs.stdenv.hostPlatform.system}.schellingboard;
      schellingboard = pkgs.callPackage ./package.nix {inherit appVersion;};
    });

    overlays.default = final: prev: {
      schellingboard = final.callPackage ./package.nix {inherit appVersion;};
    };

    # services.schellingboard; see docs/public/self-hosting/nixos.md
    nixosModules.default = import ./module.nix self.packages;

    checks = forSystems linux (pkgs: {
      package = self.packages.${pkgs.stdenv.hostPlatform.system}.default;

      # Boots a machine with the service on and checks that it serves, made
      # its secret and database, and logged the first admin's link.
      nixos = pkgs.testers.runNixOSTest {
        name = "schellingboard";
        nodes.machine = {
          imports = [self.nixosModules.default];
          services.schellingboard = {
            enable = true;
            settings.SITE_URL = "http://machine:3000";
          };
          virtualisation.memorySize = 1024;
        };
        testScript = ''
          machine.wait_for_unit("schellingboard.service")
          machine.wait_for_open_port(3000)
          machine.succeed("curl -fsS http://localhost:3000/api/health | grep -q ok")
          machine.succeed("curl -fsS http://localhost:3000/ | grep -qi '<html'")
          machine.succeed("test -s /var/lib/schellingboard/auth-secret")
          machine.succeed("test -s /var/lib/schellingboard/data.db")
          machine.wait_until_succeeds("journalctl -u schellingboard | grep -qi admin")

          # The secret survives a restart, so sign-ins do too.
          before = machine.succeed("cat /var/lib/schellingboard/auth-secret")
          machine.systemctl("restart schellingboard.service")
          machine.wait_for_open_port(3000)
          assert before == machine.succeed("cat /var/lib/schellingboard/auth-secret")
        '';
      };

      # A person's key is part of a credential's name, so evaluation refuses
      # what could change its meaning.
      declared-keys = let
        refuses = key:
          lib.any ({
            assertion,
            message,
          }:
            !assertion && lib.hasInfix "declared.people" message)
          (lib.nixosSystem {
            modules = [
              self.nixosModules.default
              {
                nixpkgs.hostPlatform = pkgs.stdenv.hostPlatform.system;
                services.schellingboard = {
                  enable = true;
                  declared.people.${key} = {
                    name = "Ada";
                    initialPasswordFile = "/run/password";
                  };
                };
              }
            ];
          }).config.assertions;
      in
        assert lib.all refuses ["a:b" "a/b" "a b" "a%b" "a\nb" ""];
        assert !refuses "ada-l_1";
          pkgs.runCommand "schellingboard-declared-keys" {} "touch $out";

      # Declares an event and its people, changes the event, then declares
      # what cannot be applied and finally nothing of it.
      nixos-declared = pkgs.testers.runNixOSTest {
        name = "schellingboard-declared";
        nodes.machine = {lib, ...}: {
          imports = [self.nixosModules.default];
          environment.systemPackages = [pkgs.sqlite];
          environment.etc = {
            "grace-password".text = "correct horse";
            "people.json".text = builtins.toJSON {
              people.ada = {
                name = "Ada";
                email = "ada@example.org";
                events = ["retreat"];
              };
            };
            "malformed.json".text = "{";
            "broken.json".text = builtins.toJSON {
              site.title = "Not applied";
              events.retreat.timezone = "Europe/Nowhere";
            };
          };
          services.schellingboard = {
            enable = true;
            settings.SITE_URL = "http://machine:3000";
            declared = {
              site.title = "Summer";
              locations.hall.name = "Great Hall";
              events.retreat = {
                name = lib.mkDefault "Summer Retreat";
                timezone = "Europe/Berlin";
                locations = ["hall"];
                days.friday = {
                  start = "2027-06-18T09:00:00+02:00";
                  end = "2027-06-18T18:00:00+02:00";
                };
              };
              people.grace = {
                name = "Grace";
                username = "grace";
                initialPasswordFile = "/etc/grace-password";
                siteAdmin = true;
                events = ["retreat"];
              };
              files = ["/etc/people.json"];
            };
          };
          specialisation = {
            changed.configuration.services.schellingboard.declared.events.retreat.name = "Autumn Retreat";
            broken.configuration.services.schellingboard.declared.files = ["/etc/broken.json"];
            malformed.configuration.services.schellingboard.declared.files = ["/etc/malformed.json"];
            missing.configuration.services.schellingboard.declared.files = ["/etc/missing.json"];
            removed.configuration.services.schellingboard.declared = {
              locations = lib.mkForce {};
              events = lib.mkForce {};
              people = lib.mkForce {};
              files = lib.mkForce [];
            };
          };
          virtualisation.memorySize = 1024;
        };
        testScript = {nodes, ...}: ''
          system = "${nodes.machine.system.build.toplevel}"

          def sql(query):
              return machine.succeed(f'sqlite3 -readonly /var/lib/schellingboard/data.db "{query}"').strip()

          def dump():
              tables = ["site_settings", "events", "days", "locations", "event_locations", "guests", "event_guests", "declared_items", "changes"]
              return {table: sql(f"select * from {table}") for table in tables}

          def started():
              machine.wait_for_unit("schellingboard.service")
              machine.wait_for_open_port(3000)

          def switch(name):
              return machine.execute(f"{system}/specialisation/{name}/bin/switch-to-configuration test")[0]

          started()
          assert sql("select slug, name, timezone from events") == "retreat|Summer Retreat|Europe/Berlin"
          assert sql("select start from days") == "2027-06-18T07:00:00.000Z"
          assert sql("select count(*) from event_locations") == "1"
          assert sql("select name, email, site_admin from guests order by name") == "Ada|ada@example.org|0\nGrace||1"
          assert sql("select count(*) from event_guests") == "2"
          machine.succeed(
              "curl -fsS http://localhost:3000/api/v1/auth/login -H 'content-type: application/json'"
              " -d '{\"identifier\": \"grace\", \"credential\": \"correct horse\"}'"
          )
          machine.fail("journalctl -u schellingboard | grep -F 'become a site admin'")

          with subtest("A second start changes nothing"):
              before = dump()
              machine.systemctl("restart schellingboard.service")
              started()
              assert dump() == before

          with subtest("A changed declaration reaches the same event"):
              event = sql("select id from events")
              assert switch("changed") == 0
              started()
              assert sql("select id, name from events") == f"{event}|Autumn Retreat"

          def not_applied(name, reason):
              before = dump()
              machine.succeed("journalctl --rotate --vacuum-time=1s")
              assert switch(name) == 0
              started()
              machine.succeed("curl -fsS http://localhost:3000/api/health | grep -q ok")
              assert dump() == before
              machine.succeed(f"journalctl -u schellingboard | grep -F '{reason}'")
              machine.succeed("journalctl -u schellingboard -p err | grep -F 'DECLARED CONFIGURATION NOT APPLIED'")

          with subtest("A declaration that cannot be applied changes nothing"):
              not_applied("broken", "events.retreat: Unknown timezone")

          with subtest("Nor does one with a malformed file"):
              not_applied("malformed", "is not valid JSON")

          with subtest("Nor does one with a missing file"):
              not_applied("missing", "the file is missing or empty")

          with subtest("What is no longer declared stays"):
              before = dump()
              assert switch("removed") == 0
              started()
              assert dump() == before
        '';
      };
    });

    devShells = forSystems (linux ++ ["aarch64-darwin"]) (pkgs: {
      default = pkgs.mkShell {
        packages = [
          pkgs.bun
          pkgs.nodejs
          # The Makefile's tasks: `make install`, `make dev`, `make test`.
          pkgs.gnumake
          # For reading the database directly, as the backup guide does.
          pkgs.sqlite
        ];
      };
    });

    formatter = forSystems (linux ++ ["aarch64-darwin"]) (pkgs: pkgs.alejandra);
  };
}
