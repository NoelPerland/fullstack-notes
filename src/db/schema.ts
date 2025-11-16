import {
  mysqlTable,
  int,
  varchar,
  text,
  timestamp,
  boolean,
} from "drizzle-orm/mysql-core";

export const notes = mysqlTable("notes", {
  id: int().primaryKey().autoincrement(),
  title: varchar({ length: 255 }).notNull(),
  content: text(),
  favorite: boolean().default(false),
  createdAt: timestamp().defaultNow(),
  updatedAt: timestamp().onUpdateNow(),
});
