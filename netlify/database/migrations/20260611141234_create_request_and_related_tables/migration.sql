CREATE TYPE "request_status" AS ENUM('open', 'matching', 'fulfilled', 'cancelled');--> statement-breakpoint
CREATE TYPE "urgency_level" AS ENUM('normal', 'urgent', 'critical');--> statement-breakpoint
CREATE TYPE "user_role" AS ENUM('donor', 'patient', 'hospital', 'admin');--> statement-breakpoint
CREATE TYPE "verification_status" AS ENUM('pending', 'approved', 'rejected');--> statement-breakpoint
CREATE TABLE "blood_requests" (
	"id" serial PRIMARY KEY,
	"patient_id" integer,
	"hospital_id" integer,
	"blood_group" text NOT NULL,
	"units_needed" integer NOT NULL,
	"location" text NOT NULL,
	"urgency" "urgency_level" DEFAULT 'normal'::"urgency_level" NOT NULL,
	"status" "request_status" DEFAULT 'open'::"request_status" NOT NULL,
	"notes" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "donations" (
	"id" serial PRIMARY KEY,
	"donor_id" integer NOT NULL,
	"request_id" integer,
	"points_awarded" integer DEFAULT 100 NOT NULL,
	"verified_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "donor_profiles" (
	"id" serial PRIMARY KEY,
	"user_id" integer NOT NULL,
	"age" integer,
	"gender" text,
	"blood_group" text NOT NULL,
	"weight" integer,
	"last_donation_date" timestamp,
	"emergency_available" boolean DEFAULT false NOT NULL,
	"verification_status" "verification_status" DEFAULT 'pending'::"verification_status" NOT NULL,
	"points" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "hospitals" (
	"id" serial PRIMARY KEY,
	"user_id" integer NOT NULL,
	"display_name" text NOT NULL,
	"city" text NOT NULL,
	"verification_status" "verification_status" DEFAULT 'pending'::"verification_status" NOT NULL,
	"emergency_desk_online" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "notifications" (
	"id" serial PRIMARY KEY,
	"user_id" integer,
	"channel" text NOT NULL,
	"title" text NOT NULL,
	"body" text NOT NULL,
	"metadata" jsonb,
	"read_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY,
	"role" "user_role" NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL UNIQUE,
	"phone" text NOT NULL,
	"password_hash" text NOT NULL,
	"location" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "blood_requests" ADD CONSTRAINT "blood_requests_patient_id_users_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "users"("id");--> statement-breakpoint
ALTER TABLE "blood_requests" ADD CONSTRAINT "blood_requests_hospital_id_hospitals_id_fkey" FOREIGN KEY ("hospital_id") REFERENCES "hospitals"("id");--> statement-breakpoint
ALTER TABLE "donations" ADD CONSTRAINT "donations_donor_id_donor_profiles_id_fkey" FOREIGN KEY ("donor_id") REFERENCES "donor_profiles"("id");--> statement-breakpoint
ALTER TABLE "donations" ADD CONSTRAINT "donations_request_id_blood_requests_id_fkey" FOREIGN KEY ("request_id") REFERENCES "blood_requests"("id");--> statement-breakpoint
ALTER TABLE "donor_profiles" ADD CONSTRAINT "donor_profiles_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id");--> statement-breakpoint
ALTER TABLE "hospitals" ADD CONSTRAINT "hospitals_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id");--> statement-breakpoint
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id");