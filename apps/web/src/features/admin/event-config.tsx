import { i18n } from "@lingui/core";
import { msg, plural, t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import {
  utcToZonedInput,
  zonedInputToInstant,
} from "@schellingboard/domain/admin-datetime";
import type { IdentityMode, ReadAccess } from "@schellingboard/domain/event";
import { isEventIconName } from "@schellingboard/domain/event-icons";
import {
  BREAK_PLACEMENTS,
  breakEdges,
  type BreakPlacement,
  hasSlotBreak,
  SLOT_INCREMENT_OPTIONS,
  type SlotBreak,
} from "@schellingboard/domain/slots";
import { useMemo, useState } from "react";

import type { AdminEventCalls } from "../../commands/admin-events";
import type {
  AdminEventDay,
  AdminEventMoment,
} from "../../queries/admin-event";
import type { AdminEvent } from "../../queries/admin-events";
import type { MeetingPoint } from "../../queries/admin-meeting-points";
import type { ScheduledSession } from "../../queries/admin-sessions";
import { Button } from "../../ui/button";
import {
  CheckboxField,
  ComboboxField,
  DateTimeField,
  MarkdownField,
  SelectField,
  TextField,
} from "../../ui/form";
import { FormErrorSummary } from "../../ui/form-error-summary";
import {
  defaultProposalHelp,
  proposalHelpOf,
} from "../proposals/default-proposal-help";
import {
  type Access,
  changeEffects,
  entryText,
  peopleText,
  programText,
  readAccessOptions,
} from "./access-text";
import { ConfirmByTyping } from "./confirm-by-typing";
import { EventDaysManager } from "./event-days";
import { DeletionDetails } from "./event-deletion-details";
import { EventIconPicker } from "./event-icon-picker";
import { EventLinks } from "./event-links";
import { EventMeetingsForm } from "./event-meetings";
import { EventMomentsManager } from "./event-moments";
import { identityModeHint, identityModeOptions } from "./identity-mode-options";
import { matchingZones, timezones } from "./timezones";
import { useEventSection } from "./use-event-section";
import { jumpTo, useSectionSave } from "./use-section-save";

function SaveRow({
  pending,
  saved,
  label,
}: {
  pending: boolean;
  saved: boolean;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <Button type="submit" disabled={pending}>
        {pending ? t`Saving...` : label}
      </Button>
      {saved && (
        <span className="text-sm text-success-fg">
          <Trans>Saved!</Trans>
        </span>
      )}
    </div>
  );
}

const detailsOf = (event: AdminEvent) => ({
  name: event.name,
  description: event.description,
  website: event.website,
  proposalHelp: proposalHelpOf(event),
  timezone: event.timezone,
  maxSessionDuration: String(event.maxSessionDuration),
  breakMinutes: String(event.breakMinutes),
  breakPlacement: event.breakPlacement,
  slotIncrementMinutes: String(event.slotIncrementMinutes),
  rsvpCapacityHardLimit: event.rsvpCapacityHardLimit,
  identityMode: event.identityMode,
  proxyJoins: event.proxyJoins,
  readAccess: event.readAccess,
  icon: event.icon && isEventIconName(event.icon) ? event.icon : "",
});

type Details = ReturnType<typeof detailsOf>;

function AccessSummary({ saved, next }: { saved: Access; next: Access }) {
  const effects = changeEffects(saved, next);
  return (
    <div className="space-y-2 text-sm text-fg-subtle">
      <ul className="list-disc pl-5">
        <li>{programText(next.readAccess)}</li>
        <li>{peopleText(next)}</li>
        <li>{entryText(next.identityMode)}</li>
      </ul>
      {effects.length > 0 && (
        <div role="note" className="rounded-md bg-warning-tint p-3 text-fg">
          <p className="font-medium">
            <Trans>When you save:</Trans>
          </p>
          <ul className="list-disc pl-5">
            {effects.map((effect) => (
              <li key={effect}>{effect}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const sameEdges = (a: SlotBreak, b: SlotBreak) => {
  const [x, y] = [breakEdges(a), breakEdges(b)];
  return x.head === y.head && x.tail === y.tail;
};

function sessionsKeepingBreak(
  event: AdminEvent,
  days: AdminEventDay[],
  sessions: ScheduledSession[],
  next: SlotBreak
): number {
  if (!Number.isInteger(next.breakMinutes) || sameEdges(event, next)) return 0;
  return sessions.filter((s) => {
    if (s.blocker) return false;
    const start = new Date(s.startTime);
    const day = days.find(
      (d) => new Date(d.start) <= start && start < new Date(d.end)
    );
    return (
      !!day &&
      hasSlotBreak(
        { start, end: new Date(s.endTime) },
        new Date(day.start),
        event.slotIncrementMinutes,
        event
      )
    );
  }).length;
}

function DetailsForm({
  event,
  days,
  sessions,
  calls,
  onSaved,
  onChanged,
}: {
  event: AdminEvent;
  days: AdminEventDay[];
  sessions: ScheduledSession[];
  calls: AdminEventCalls;
  onSaved: (event: AdminEvent) => void;
  onChanged: () => void;
}) {
  const { form, setForm, version, markSaved } = useEventSection(
    detailsOf(event),
    event.version
  );
  const zones = useMemo(() => timezones(), []);
  const body = {
    ...form,
    maxSessionDuration: Number(form.maxSessionDuration),
    breakMinutes: Number(form.breakMinutes),
    slotIncrementMinutes: Number(form.slotIncrementMinutes),
    icon: isEventIconName(form.icon) ? form.icon : null,
    proposalHelp:
      form.proposalHelp.trim() === defaultProposalHelp()
        ? ""
        : form.proposalHelp,
  };
  const section = useSectionSave({
    call: (key) => calls.update(event.id, body, version, key),
    fieldNames: [
      "name",
      "description",
      "website",
      "proposalHelp",
      "timezone",
      "maxSessionDuration",
      "breakMinutes",
      "breakPlacement",
      "slotIncrementMinutes",
      "icon",
      "identityMode",
      "readAccess",
    ],
    onSaved: (saved) => {
      markSaved(form);
      if (saved) onSaved(saved);
    },
    onChanged,
  });
  const setField =
    <K extends keyof Details>(key: K) =>
    (value: Details[K]) => {
      section.clearSaved();
      setForm((prev) => ({ ...prev, [key]: value }));
    };
  const { fields } = section;
  const keepingBreak = sessionsKeepingBreak(event, days, sessions, {
    breakMinutes: Number(form.breakMinutes),
    breakPlacement: form.breakPlacement,
  });

  return (
    <form
      onSubmit={(e) => void section.save(e)}
      noValidate
      className="space-y-4"
    >
      <h2 className="text-lg font-semibold text-fg">
        <Trans>Basic info</Trans>
      </h2>
      <TextField
        label={t`Name`}
        name="name"
        required
        value={form.name}
        onChange={setField("name")}
        error={fields.name}
      />
      <MarkdownField
        label={t`Description`}
        name="description"
        value={form.description}
        onChange={setField("description")}
        error={fields.description}
      />
      <TextField
        label={t`Website`}
        name="website"
        value={form.website}
        onChange={setField("website")}
        error={fields.website}
      />
      <div className="space-y-2">
        <MarkdownField
          label={t`Help for proposers`}
          name="proposalHelp"
          hint={t`Opens from the Need ideas? button. Markdown supported.`}
          value={form.proposalHelp}
          onChange={setField("proposalHelp")}
          error={fields.proposalHelp}
        />
        <Button
          type="button"
          variant="quiet"
          onClick={() => setField("proposalHelp")(defaultProposalHelp())}
        >
          <Trans>Reset to default</Trans>
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ComboboxField
          label={t`Timezone`}
          name="timezone"
          required
          strict
          value={form.timezone}
          onChange={setField("timezone")}
          options={matchingZones(zones, form.timezone)}
          error={fields.timezone}
        />
        <TextField
          label={t`Max session duration (min)`}
          name="maxSessionDuration"
          type="number"
          min={1}
          required
          value={form.maxSessionDuration}
          onChange={setField("maxSessionDuration")}
          error={fields.maxSessionDuration}
        />
        <TextField
          label={t`Break between sessions (min)`}
          name="breakMinutes"
          type="number"
          min={0}
          required
          hint={t`Applies to sessions booked from now on.`}
          value={form.breakMinutes}
          onChange={setField("breakMinutes")}
          error={fields.breakMinutes}
        />
        <SelectField
          label={t`Break placement`}
          name="breakPlacement"
          value={form.breakPlacement}
          onChange={(v) => setField("breakPlacement")(v as BreakPlacement)}
          options={BREAK_PLACEMENTS.map((value) => ({
            value,
            label:
              value === "after"
                ? t`After each session`
                : t`Before each session`,
          }))}
          hint={t`Before: sessions start once the break is over. After: they start on time and end early.`}
          error={fields.breakPlacement}
        />
        <SelectField
          label={t`Schedule increment (min)`}
          name="slotIncrementMinutes"
          value={form.slotIncrementMinutes}
          onChange={setField("slotIncrementMinutes")}
          options={SLOT_INCREMENT_OPTIONS.map((o) => ({
            value: String(o),
            label: String(o),
          }))}
          error={fields.slotIncrementMinutes}
        />
      </div>
      {keepingBreak > 0 && (
        <p role="status" className="text-sm text-warning-fg">
          {plural(keepingBreak, {
            one: "# session keeps its times with the current break. Only sessions booked from now on use the new break.",
            other:
              "# sessions keep their times with the current break. Only sessions booked from now on use the new break.",
          })}
        </p>
      )}
      <SelectField
        label={t`Who can read`}
        name="readAccess"
        value={form.readAccess}
        onChange={(v) => {
          const readAccess = v as ReadAccess;
          setField("readAccess")(readAccess);
          if (readAccess === "participants")
            setField("identityMode")("verified");
        }}
        options={readAccessOptions()}
        error={fields.readAccess}
      />
      <SelectField
        label={t`Identity`}
        name="identityMode"
        value={form.identityMode}
        onChange={(v) => setField("identityMode")(v as IdentityMode)}
        options={identityModeOptions().filter(
          (o) => !(form.readAccess === "participants" && o.value === "open")
        )}
        hint={identityModeHint()}
        error={fields.identityMode}
      />
      <AccessSummary
        saved={{
          readAccess: event.readAccess,
          identityMode: event.identityMode,
        }}
        next={{ readAccess: form.readAccess, identityMode: form.identityMode }}
      />
      <CheckboxField
        label={t`Enforce session capacity as a hard limit — reject RSVPs once a session is full (capacity 0 means unlimited)`}
        name="rsvpCapacityHardLimit"
        checked={form.rsvpCapacityHardLimit}
        onChange={setField("rsvpCapacityHardLimit")}
      />
      <CheckboxField
        label={t`People who sign in through the proxy join this event`}
        name="proxyJoins"
        checked={form.proxyJoins}
        onChange={setField("proxyJoins")}
      />
      <div className="flex flex-col gap-1">
        <span className="font-medium">
          <Trans>Icon</Trans>
        </span>
        <EventIconPicker
          label={t`Icon`}
          value={form.icon}
          onChange={setField("icon")}
        />
      </div>
      <FormErrorSummary fields={fields} error={section.error} onJump={jumpTo} />
      <SaveRow
        pending={section.pending}
        saved={section.saved}
        label={t`Save changes`}
      />
    </form>
  );
}

const PHASES = [
  {
    label: msg`Proposal phase`,
    start: "proposalPhaseStart",
    end: "proposalPhaseEnd",
  },
  {
    label: msg`Voting phase`,
    start: "votingPhaseStart",
    end: "votingPhaseEnd",
  },
  {
    label: msg`Scheduling phase`,
    start: "schedulingPhaseStart",
    end: "schedulingPhaseEnd",
  },
] as const;

type PhaseKey = (typeof PHASES)[number]["start" | "end"];

const PHASE_KEYS = PHASES.flatMap((p) => [p.start, p.end]);

function PhasesForm({
  event,
  calls,
  onSaved,
  onChanged,
}: {
  event: AdminEvent;
  calls: AdminEventCalls;
  onSaved: (event: AdminEvent) => void;
  onChanged: () => void;
}) {
  const timezone = event.timezone;
  const { form, setForm, version, markSaved } = useEventSection(
    Object.fromEntries(
      PHASE_KEYS.map((k) => [k, utcToZonedInput(event[k], event.timezone)])
    ) as Record<PhaseKey, string>,
    event.version
  );
  const body = Object.fromEntries(
    PHASE_KEYS.map((k) => [k, zonedInputToInstant(form[k], event.timezone)])
  ) as Record<PhaseKey, string | null>;
  const section = useSectionSave({
    call: (key) => calls.updatePhases(event.id, body, version, key),
    fieldNames: PHASE_KEYS,
    onSaved: (saved) => {
      markSaved(form);
      if (saved) onSaved(saved);
    },
    onChanged,
  });
  const setField = (key: PhaseKey) => (value: string) => {
    section.clearSaved();
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <form
      onSubmit={(e) => void section.save(e)}
      noValidate
      className="space-y-4"
    >
      <h2 className="text-lg font-semibold text-fg">
        <Trans>Phases</Trans>
      </h2>
      <p className="text-sm text-fg-subtle">
        <Trans>
          All times are in the event timezone ({timezone}). Leave fields empty
          to unset a phase. A phase with no end runs until the next phase
          starts; set an end earlier than the next start to leave an inactive
          gap.
        </Trans>
      </p>
      {PHASES.map(({ label, start, end }) => (
        <fieldset key={start}>
          <legend className="text-sm font-medium text-fg-muted">
            {i18n._(label)}
          </legend>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <DateTimeField
              label={t({
                message: "Start",
                context: "Date field: when it begins",
              })}
              name={start}
              kind="datetime-local"
              value={form[start]}
              onChange={setField(start)}
              error={section.fields[start]}
            />
            <DateTimeField
              label={t({ message: "End", context: "Date field: when it ends" })}
              name={end}
              kind="datetime-local"
              value={form[end]}
              onChange={setField(end)}
              error={section.fields[end]}
            />
          </div>
        </fieldset>
      ))}
      <FormErrorSummary
        fields={section.fields}
        error={section.error}
        onJump={jumpTo}
      />
      <SaveRow
        pending={section.pending}
        saved={section.saved}
        label={t`Save phases`}
      />
    </form>
  );
}

function DangerZone({
  event,
  calls,
  onDeleted,
}: {
  event: AdminEvent;
  calls: AdminEventCalls;
  onDeleted: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [keepLocations, setKeepLocations] = useState(true);

  return (
    <section
      aria-label={t`Danger zone`}
      className="space-y-3 border-t border-danger-border pt-6"
    >
      <h2 className="text-lg font-semibold text-danger-fg">
        <Trans>Danger zone</Trans>
      </h2>
      {!confirming ? (
        <Button variant="danger" onClick={() => setConfirming(true)}>
          <Trans>Delete event</Trans>
        </Button>
      ) : (
        <div className="rounded-md border border-danger-border p-4">
          <ConfirmByTyping
            label={t`Type the event name to confirm`}
            expected={event.name}
            warning={t`This will permanently delete the event and all associated days, proposals, sessions, RSVPs, and assignments. No one is notified. There is no undo.`}
            details={
              <DeletionDetails
                load={() => calls.deletionPreview(event.id)}
                keepLocations={keepLocations}
                onKeepLocations={setKeepLocations}
              />
            }
            call={(key) => calls.remove(event.id, keepLocations, key)}
            onDeleted={onDeleted}
            onCancel={() => setConfirming(false)}
          />
        </div>
      )}
    </section>
  );
}

export function EventConfigTab({
  event,
  days,
  moments,
  points,
  sessions,
  calls,
  onChanged,
  onPointsChanged,
  onDeleted,
}: {
  event: AdminEvent;
  days: AdminEventDay[];
  moments: AdminEventMoment[];
  points: MeetingPoint[];
  sessions: ScheduledSession[];
  calls: AdminEventCalls;
  /** The event, its days and its sessions are out of date: load them again. */
  onChanged: () => void;
  onPointsChanged: () => void;
  onDeleted: () => void;
}) {
  // A save answers with the event's new version before the reload brings it:
  // a section edited after that answer must send it, or its save is refused.
  const [lastSaved, setLastSaved] = useState<AdminEvent | null>(null);
  const current =
    lastSaved && lastSaved.version > event.version ? lastSaved : event;
  const onSaved = (next: AdminEvent) =>
    setLastSaved((prev) =>
      prev && prev.version >= next.version ? prev : next
    );
  return (
    <div className="space-y-6">
      <div className="max-w-3xl space-y-8">
        <DetailsForm
          event={current}
          days={days}
          sessions={sessions}
          calls={calls}
          onSaved={onSaved}
          onChanged={onChanged}
        />
        <EventLinks
          eventId={current.id}
          readAccess={current.readAccess}
          calls={calls}
          onSaved={onSaved}
          onChanged={onChanged}
        />
        <DangerZone event={current} calls={calls} onDeleted={onDeleted} />
      </div>
      <hr className="border-line-subtle" />
      <div className="max-w-3xl">
        <PhasesForm
          event={current}
          calls={calls}
          onSaved={onSaved}
          onChanged={onChanged}
        />
      </div>
      <hr className="border-line-subtle" />
      <div className="max-w-3xl">
        <EventMeetingsForm
          event={current}
          points={points}
          calls={calls}
          onSaved={onSaved}
          onChanged={onChanged}
          onPointsChanged={onPointsChanged}
        />
      </div>
      <hr className="border-line-subtle" />
      <EventDaysManager
        eventId={current.id}
        timezone={current.timezone}
        days={days}
        moments={moments}
        sessions={sessions}
        calls={calls}
        onChanged={onChanged}
      />
      <hr className="border-line-subtle" />
      <EventMomentsManager
        eventId={current.id}
        timezone={current.timezone}
        days={days}
        moments={moments}
        calls={calls}
        onChanged={onChanged}
      />
    </div>
  );
}
