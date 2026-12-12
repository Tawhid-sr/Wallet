import { pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const user_table = pgTable("user", {
	id: uuid("id").primaryKey().defaultRandom(),
	first_name: varchar("first_name", { length: 40 }).notNull(),
	last_name: varchar("last_name", { length: 40 }).notNull(),
	email: text("email").unique().notNull(),
	password: text("password").notNull(),
	created_at: timestamp("created_at").defaultNow(),
});
