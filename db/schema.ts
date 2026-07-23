import { pgTable, serial, text, timestamp, integer, boolean } from "drizzle-orm/pg-core";

export const levels = pgTable("levels", {
  id: serial("id").primaryKey(),
  rank: integer("rank").notNull(),
  title: text("title").notNull(),
  creators: text("creators").notNull(),
  wrHolder: text("wr_holder"),
  wrPercentage: text("wr_percentage"),
  fpsTpsText: text("fps_tps_text").notNull(),
  fpsTpsVal: integer("fps_tps_val").default(0),
  duration: text("duration").notNull(),
  points: text("points").notNull(),
  tags: text("tags").notNull(), // stored as JSON array string
  thumbnailUrl: text("thumbnail_url").notNull(),
  videoUrl: text("video_url"),
  levelIdStr: text("level_id_str").notNull(),
  version: text("version").default("2.1"),
  isTwoPlayer: boolean("is_two_player").default(false),
  hasRedEye: boolean("has_red_eye").default(false),
  description: text("description").default(""),
  createdAt: timestamp("created_at").defaultNow(),
});

export const records = pgTable("records", {
  id: serial("id").primaryKey(),
  levelId: integer("level_id").references(() => levels.id),
  player: text("player").notNull(),
  percentage: text("percentage").notNull(),
  videoUrl: text("video_url").notNull(),
  fpsTps: text("fps_tps"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const contestEntries = pgTable("contest_entries", {
  id: serial("id").primaryKey(),
  creatorName: text("creator_name").notNull(),
  levelName: text("level_name").notNull(),
  levelIdStr: text("level_id_str").notNull(),
  videoUrl: text("video_url").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});
