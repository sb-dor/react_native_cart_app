import { DataSource } from "typeorm";
import * as SQLite from "expo-sqlite";
import { CartItemTable } from "./tables/cart_item_table";
import { CartTable } from "./tables/cart_table";

// The database connection: file name, tables (entities) and dev-only auto table creation.
export const dataSource = new DataSource({
  type: "expo",
  driver: SQLite,
  database: "cart.db",
  entities: [CartTable, CartItemTable],
  synchronize: __DEV__,
  logging: __DEV__,
});

// Opens the database once; everyone who calls it shares the same opening.
let opening: Promise<DataSource> | null = null;

// Returns the open database; the first call opens it, later calls reuse it.
export function openDatabase(): Promise<DataSource> {
  if (dataSource.isInitialized) return Promise.resolve(dataSource); // already open: just use it
  opening ??= dataSource.initialize();
  return opening;
}
