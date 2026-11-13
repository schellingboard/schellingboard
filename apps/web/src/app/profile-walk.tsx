import type { Snapshot } from "@schellingboard/contracts/snapshot";
import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from "react";

import type { DirectoryCard } from "../features/people/directory-model";

type Walk = {
  /** The order the directory behind the panel shows; null with no directory behind. */
  rows: DirectoryCard[] | null;
  setRows: (rows: DirectoryCard[] | null) => void;
  /** The labels of the event page behind the panel, which that page's replica keeps live. */
  labels: { slug: string; labels: Snapshot["labels"] } | null;
  setLabels: (labels: Walk["labels"]) => void;
};

const WalkContext = createContext<Walk>({
  rows: null,
  setRows: () => {},
  labels: null,
  setLabels: () => {},
});

export function ProfileWalkProvider({ children }: { children: ReactNode }) {
  const [rows, setRows] = useState<DirectoryCard[] | null>(null);
  const [labels, setLabels] = useState<Walk["labels"]>(null);
  const value = useMemo(
    () => ({ rows, setRows, labels, setLabels }),
    [rows, labels]
  );
  return <WalkContext.Provider value={value}>{children}</WalkContext.Provider>;
}

export const useProfileWalk = () => useContext(WalkContext);
