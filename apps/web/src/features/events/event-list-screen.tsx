import { t } from "@lingui/core/macro";
import type { Event } from "@schellingboard/domain/event";
import { formatEventDates } from "@schellingboard/domain/time";

import type { EventSummary } from "../../app/use-events";
import { toEvent } from "../../replica/selectors";
import { EventIcon } from "../../ui/event-icon";
import { CalendarIcon, ChevronRightIcon, LinkIcon } from "../../ui/icons";
import type { OnParams } from "../../ui/list-paging";
import { Markdown } from "../../ui/markdown";
import { usePaging } from "../../ui/use-paging";

export interface SiteInfo {
  title: string;
  description: string;
}

export function EventListScreen({
  site,
  events,
  params,
  onParams,
}: {
  site: SiteInfo;
  events: EventSummary[];
  params: URLSearchParams;
  onParams: OnParams;
}) {
  const { visible, pager, top } = usePaging<
    { summary: EventSummary; event: Event },
    HTMLDivElement
  >(
    events.map((summary) => ({ summary, event: toEvent(summary) })),
    params,
    onParams
  );
  return (
    <div ref={top} className="mx-auto max-w-2xl px-4 pb-10 sm:px-0">
      <h1 className="text-4xl font-bold mt-5">{site.title}</h1>
      <div className="mt-3">
        <Markdown>{site.description}</Markdown>
      </div>
      <div className="flex flex-col gap-10 sm:gap-8 sm:pl-5 mt-10">
        {visible.map(({ summary: event, event: domain }) => (
          <div key={event.id}>
            <h2 className="flex items-center gap-2 sm:text-2xl text-xl font-bold">
              <EventIcon name={event.icon} className="h-6 w-6 shrink-0" />
              {event.name}
            </h2>
            <div className="flex flex-wrap text-fg-subtle text-xs mt-2 sm:mt-1 gap-x-5 gap-y-1.5 font-medium">
              {formatEventDates(domain) && (
                <span className="flex gap-1 items-center">
                  <CalendarIcon className="h-3 w-3 shrink-0 stroke-2" />
                  <span>{formatEventDates(domain)}</span>
                </span>
              )}
              {event.website && (
                <a
                  className="flex min-w-0 gap-1 items-center hover:underline"
                  href={event.website}
                >
                  <LinkIcon className="h-3 w-3 shrink-0 stroke-2" />
                  <span className="min-w-0 wrap-anywhere">{event.website}</span>
                </a>
              )}
            </div>
            <div className="text-fg mt-2">
              <Markdown>{event.description}</Markdown>
            </div>
            <a
              href={`/${event.slug}`}
              className="font-semibold text-brand-fg hover:text-brand-fg-hover flex gap-1 items-center text-sm justify-end mt-2"
            >
              {t`View event`}
              <ChevronRightIcon className="h-4 w-4" />
            </a>
          </div>
        ))}
      </div>
      {pager && <div className="mt-8">{pager}</div>}
    </div>
  );
}
