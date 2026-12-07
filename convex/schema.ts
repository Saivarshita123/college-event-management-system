import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  events: defineTable({ title:v.string(), slug:v.string(), description:v.string(), type:v.string(), date:v.string(), endDate:v.optional(v.string()), registrationDeadline:v.optional(v.string()), venue:v.string(), seats:v.number(), registered:v.number(), status:v.union(v.literal("draft"),v.literal("published"),v.literal("archived")), organizerId:v.string(), createdAt:v.number(), updatedAt:v.optional(v.number()) }).index("by_status",["status"]).index("by_slug",["slug"]),
  registrations: defineTable({ eventId:v.id("events"), name:v.string(), email:v.string(), studentId:v.string(), createdAt:v.number(), status:v.union(v.literal("registered"),v.literal("attended"),v.literal("cancelled")) }).index("by_event",["eventId"]).index("by_email",["email"]),
  announcements: defineTable({ title:v.string(), body:v.string(), eventId:v.optional(v.id("events")), published:v.boolean(), createdAt:v.number(), authorId:v.string() }).index("by_published",["published"]),
  admins: defineTable({ email:v.string(), name:v.string(), role:v.union(v.literal("admin"),v.literal("editor")), createdAt:v.number() }).index("by_email",["email"])
});
