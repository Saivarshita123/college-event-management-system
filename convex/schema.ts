import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  events: defineTable({ title:v.string(), slug:v.string(), description:v.string(), imageUrl:v.optional(v.string()), type:v.string(), categoryId:v.optional(v.id("categories")), date:v.string(), endDate:v.optional(v.string()), registrationDeadline:v.optional(v.string()), venue:v.string(), seats:v.number(), registered:v.number(), status:v.union(v.literal("draft"),v.literal("published"),v.literal("cancelled"),v.literal("archived")), organizerId:v.string(), createdAt:v.number(), updatedAt:v.optional(v.number()) }).index("by_status",["status"]).index("by_slug",["slug"]).index("by_category",["categoryId"]),
  registrations: defineTable({ eventId:v.id("events"), name:v.string(), email:v.string(), studentId:v.string(), createdAt:v.number(), updatedAt:v.optional(v.number()), status:v.union(v.literal("registered"),v.literal("pending"),v.literal("approved"),v.literal("rejected"),v.literal("attended"),v.literal("cancelled")), lookupToken:v.optional(v.string()) }).index("by_event",["eventId"]).index("by_email",["email"]).index("by_token",["lookupToken"]),
  announcements: defineTable({ title:v.string(), body:v.string(), eventId:v.optional(v.id("events")), published:v.boolean(), createdAt:v.number(), updatedAt:v.optional(v.number()), authorId:v.string() }).index("by_published",["published"]),
  categories: defineTable({ name:v.string(), slug:v.string(), description:v.optional(v.string()), color:v.optional(v.string()), active:v.boolean(), createdAt:v.number(), updatedAt:v.optional(v.number()), createdBy:v.string() }).index("by_slug",["slug"]).index("by_active",["active"]),
  activityLogs: defineTable({ actorId:v.string(), action:v.string(), entityType:v.string(), entityId:v.optional(v.string()), details:v.optional(v.string()), createdAt:v.number() }).index("by_created",["createdAt"]),
  settings: defineTable({ key:v.string(), value:v.string(), updatedBy:v.string(), updatedAt:v.number() }).index("by_key",["key"]),
  admins: defineTable({ email:v.string(), name:v.string(), clerkUserId:v.optional(v.string()), role:v.union(v.literal("admin"),v.literal("editor")), createdAt:v.number(), updatedAt:v.optional(v.number()) }).index("by_email",["email"]).index("by_clerk_user",["clerkUserId"])
});
