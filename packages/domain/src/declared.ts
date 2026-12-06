export type DeclaredKind = "event" | "day" | "location" | "person";

export type DeclaredItem = { kind: DeclaredKind; key: string; itemId: string };
