import type { Snapshot } from "@schellingboard/contracts/snapshot";
import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

import {
  type DirectoryEntry,
  type DirectoryQuery,
  withLabels,
} from "../../queries/directory";

type PersonCards = { query: DirectoryQuery; labels: Snapshot["labels"] };

const PersonCardsContext = createContext<PersonCards | null>(null);

export function PersonCardsProvider({
  query,
  labels = NO_LABELS,
  children,
}: {
  query: DirectoryQuery;
  labels?: Snapshot["labels"];
  children: ReactNode;
}) {
  const value = useMemo(() => ({ query, labels }), [query, labels]);
  return (
    <PersonCardsContext.Provider value={value}>
      {children}
    </PersonCardsContext.Provider>
  );
}

const NO_LABELS: Snapshot["labels"] = [];
const NEVER = { subscribe: () => () => {}, get: () => null };
const RETRY_AFTER_MS = 30_000;

// One index per loaded list, shared by every link on the page.
const indexes = new WeakMap<DirectoryEntry[], Map<string, DirectoryEntry>>();
function indexOf(entries: DirectoryEntry[]) {
  let index = indexes.get(entries);
  if (!index) {
    index = new Map(entries.map((e) => [e.id, e]));
    indexes.set(entries, index);
  }
  return index;
}
const lastTried = new WeakMap<DirectoryQuery, number>();

/** The guest's directory entry once loaded, and a way to start the load. */
export function usePersonEntry(guestId: string): {
  entry: DirectoryEntry | undefined;
  load: (() => void) | null;
} {
  const cards = useContext(PersonCardsContext);
  const query = cards?.query;
  const source = query ?? NEVER;
  const state = useSyncExternalStore(source.subscribe, source.get);
  if (!cards || !query || !state) return { entry: undefined, load: null };
  const found = indexOf(state.entries).get(guestId);
  return {
    entry: found && withLabels([found], cards.labels)[0],
    load: () => {
      const retry =
        state.status === "error" &&
        Date.now() - (lastTried.get(query) ?? 0) > RETRY_AFTER_MS;
      if (state.status === "idle" || retry) {
        lastTried.set(query, Date.now());
        void query.refresh();
      }
    },
  };
}
