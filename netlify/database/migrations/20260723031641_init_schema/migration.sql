CREATE TABLE "contest_entries" (
	"id" serial PRIMARY KEY,
	"creator_name" text NOT NULL,
	"level_name" text NOT NULL,
	"level_id_str" text NOT NULL,
	"video_url" text NOT NULL,
	"notes" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "levels" (
	"id" serial PRIMARY KEY,
	"rank" integer NOT NULL,
	"title" text NOT NULL,
	"creators" text NOT NULL,
	"wr_holder" text,
	"wr_percentage" text,
	"fps_tps_text" text NOT NULL,
	"fps_tps_val" integer DEFAULT 0,
	"duration" text NOT NULL,
	"points" text NOT NULL,
	"tags" text NOT NULL,
	"thumbnail_url" text NOT NULL,
	"video_url" text,
	"level_id_str" text NOT NULL,
	"version" text DEFAULT '2.1',
	"is_two_player" boolean DEFAULT false,
	"has_red_eye" boolean DEFAULT false,
	"description" text DEFAULT '',
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "records" (
	"id" serial PRIMARY KEY,
	"level_id" integer,
	"player" text NOT NULL,
	"percentage" text NOT NULL,
	"video_url" text NOT NULL,
	"fps_tps" text,
	"notes" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "records" ADD CONSTRAINT "records_level_id_levels_id_fkey" FOREIGN KEY ("level_id") REFERENCES "levels"("id");