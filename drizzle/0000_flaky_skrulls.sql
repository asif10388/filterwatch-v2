CREATE TABLE IF NOT EXISTS "channels" (
	"url" varchar(255) NOT NULL,
	"name" varchar(255) NOT NULL,
	"forHandle" varchar(255) NOT NULL,
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "channels_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	CONSTRAINT "channels_forHandle_unique" UNIQUE("forHandle")
);
