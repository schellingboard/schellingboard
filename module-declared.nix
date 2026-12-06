# services.schellingboard.declared: the site's events and people. module.nix
# turns it into the JSON that schellingboard-apply reads before every start;
# server/declared/config.ts is the format.
{lib}: let
  inherit (lib) mkOption types;

  # null is "not declared": the admin keeps that field.
  optional = type: description:
    mkOption {
      type = types.nullOr type;
      default = null;
      inherit description;
    };
  required = type: example: description:
    mkOption {inherit type example description;};
  set = options: description:
    mkOption {
      type = types.attrsOf (types.submodule {inherit options;});
      default = {};
      inherit description;
    };

  instant = types.strMatching "[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}(:[0-9]{2})?(Z|[+-][0-9]{2}:[0-9]{2})";
  anInstant = "2027-06-18T09:00:00+02:00";

  phase = what: optional instant "When the ${what}. Not declared, it is cleared.";
  phases = {
    proposalPhaseStart = phase "proposal phase starts";
    proposalPhaseEnd = phase "proposal phase ends";
    votingPhaseStart = phase "voting phase starts";
    votingPhaseEnd = phase "voting phase ends";
    schedulingPhaseStart = phase "scheduling phase starts";
    schedulingPhaseEnd = phase "scheduling phase ends";
  };

  day = {
    start = required instant anInstant "When the day starts, with its UTC offset.";
    end = required instant anInstant "When the day ends.";
    startBookings = mkOption {
      type = types.nullOr instant;
      default = null;
      description = "From when sessions may start; by default from `start`.";
    };
    endBookings = mkOption {
      type = types.nullOr instant;
      default = null;
      description = "By when sessions must end; by default by `end`.";
    };
  };

  event = {
    name = required types.str "Summer Retreat" "The event's name. Changing it keeps the URL.";
    description = optional types.str "The event's description, in Markdown.";
    website = optional types.str "The event's website; empty for none.";
    proposalHelp = optional types.str ''
      Markdown help for people who don't know what to propose; empty for the
      default text.
    '';
    timezone = optional types.str "The IANA time zone its times are shown in. A new event has UTC.";
    maxSessionDuration = optional types.ints.positive "The longest a session may be, in minutes. A new event has 120.";
    breakMinutes = optional types.ints.unsigned "The break before each session, in minutes. A new event has 10.";
    slotIncrementMinutes = optional (types.enum [15 30 45 60]) "The length of a slot, in minutes. A new event has 30.";
    rsvpCapacityHardLimit = optional types.bool "Whether a full session refuses RSVPs.";
    icon = optional types.str "The name of the event's icon, as the admin offers it; empty for none.";
    identityMode = optional (types.enum ["open" "verified"]) ''
      Whether picking a name is enough to act as that person (`open`), or they
      must sign in (`verified`). A new event is `verified`.
    '';
    readAccess = optional (types.enum ["public" "link" "participants"]) ''
      Who may read the event: anyone, whoever has the event link, or signed-in
      members only, which `open` identity does not allow.
    '';
    phases = mkOption {
      type = types.nullOr (types.submodule {options = phases;});
      default = null;
      example = {proposalPhaseStart = anInstant;};
      description = "The phase dates. Declare all of them or none: those left out are cleared.";
    };
    meetings = {
      enabled = optional types.bool "Whether attendees can book 1-on-1 meetings.";
      maxOpenRequests = optional types.ints.positive ''
        How many unanswered requests one attendee may have. Needs
        `meetings.enabled`.
      '';
    };
    locations = mkOption {
      type = types.listOf types.str;
      default = [];
      example = ["hall"];
      description = "The keys of the locations this event uses. Leaving one out does not take it away.";
    };
    days = set day ''
      The event's days, by a key of your choice. Changing a day's times moves
      it; changing its key declares another day.
    '';
  };

  location = {
    name = required types.str "Great Hall" "The location's name.";
    description = optional types.str "The location's description.";
    areaDescription = optional types.str "Where the location is; empty for none.";
    capacity = optional types.ints.unsigned "How many people it holds; 0 for no limit.";
    color = optional types.str "The name of its colour in the schedule, as the admin offers it.";
    bookable = optional types.bool "Whether attendees can book it.";
    order = mkOption {
      type = types.int;
      default = 0;
      description = ''
        New locations are added in this order, those of the same number by key.
        Their order is the admin's from then on.
      '';
    };
  };

  person = {
    name = required types.str "Ada" "The name a new person gets. Theirs to change from then on.";
    email = optional types.str ''
      The private email the person signs in with; empty for none. It ends up in
      the world-readable Nix store, unless declared through `files`.
    '';
    username = optional types.str "The sign-in name a new person gets. Theirs to change from then on.";
    initialPasswordFile = optional types.str ''
      A file outside the Nix store with the password a new person gets. Theirs
      to change from then on, and never set on someone who exists already.
    '';
    siteAdmin = optional types.bool ''
      Whether the person is a site admin. They need an initial password, or an
      email and a site that can send to it.
    '';
    events = mkOption {
      type = types.listOf types.str;
      default = [];
      example = ["summer-retreat"];
      description = "The events the person takes part in. Leaving one out does not take them off it.";
    };
  };
in {
  site = {
    title = optional types.str "The site's title.";
    description = optional types.str "The text on the site's front page, in Markdown.";
  };

  locations = set location "The locations, by a key of your choice.";

  events = set event ''
    The events, by the last part of their URL. An event that has that URL
    already is taken over.
  '';

  people = set person ''
    The people, by a key of your choice. Someone who has the declared email
    already is taken over.
  '';

  files = mkOption {
    # Not types.path, as for environmentFile.
    type = types.listOf types.str;
    default = [];
    example = ["/run/secrets/schellingboard-people.json"];
    description = ''
      JSON files that are read when the service starts and merged into the
      options above, later files last. Use them for what must not be in the
      Nix store, such as people's emails.
    '';
  };
}
