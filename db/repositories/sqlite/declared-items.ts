import type { DeclaredItem } from "@schellingboard/domain/declared";
import type { BetterSQLite3Database } from "drizzle-orm/better-sqlite3";

import * as schema from "../../schema";
import type { DeclaredItemsRepository } from "../interfaces";

type DB = BetterSQLite3Database<typeof schema>;

export class SqliteDeclaredItemsRepository implements DeclaredItemsRepository {
  constructor(private readonly db: DB) {}

  async list(): Promise<DeclaredItem[]> {
    return this.db.select().from(schema.declaredItems).all();
  }

  async save(item: DeclaredItem): Promise<void> {
    this.db
      .insert(schema.declaredItems)
      .values(item)
      .onConflictDoUpdate({
        target: [schema.declaredItems.kind, schema.declaredItems.key],
        set: { itemId: item.itemId },
      })
      .run();
  }
}
