CREATE TYPE "public"."categories" AS ENUM('furniture', 'toy', 'sport', 'food', 'clothing', 'electronics', 'beauty', 'cleaning', 'books', 'automotive', 'pet', 'office', 'garden', 'health');--> statement-breakpoint
CREATE TYPE "public"."situation" AS ENUM('sold', 'annunciated');--> statement-breakpoint
CREATE TYPE "public"."role" AS ENUM('deliver', 'admin');--> statement-breakpoint
CREATE TABLE "products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar(20) NOT NULL,
	"description" varchar(255) NOT NULL,
	"price" numeric NOT NULL,
	"situation" "situation" NOT NULL,
	"categories" "categories"[],
	"created_at" timestamp DEFAULT now() NOT NULL,
	"user_id" uuid
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(20) NOT NULL,
	"email" varchar(255) NOT NULL,
	"password" varchar(255) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"role" "role" DEFAULT 'deliver' NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;