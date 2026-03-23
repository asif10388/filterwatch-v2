import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const channels = pgTable("channels", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  forHandle: varchar({ length: 255 }).notNull().unique(),
  url: varchar({ length: 255 }).notNull(),
});
