import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { requireAdmin } from "./auth";

function validateEvent(args: { date:string; registrationDeadline?:string; seats:number }) {
  if (!args.date || Number.isNaN(new Date(args.date).getTime())) throw new Error("A valid event date is required");
  if (args.seats < 1 || !Number.isInteger(args.seats)) throw new Error("Capacity must be a whole number of at least 1");
  if (args.registrationDeadline && new Date(args.registrationDeadline).getTime() >= new Date(args.date).getTime()) throw new Error("Registration deadline must be before the event");
}

export const listPublished = query({
  args:{ search:v.optional(v.string()), categoryId:v.optional(v.id("categories")), type:v.optional(v.string()), sort:v.optional(v.union(v.literal("date"),v.literal("title"),v.literal("availability"))), page:v.optional(v.number()), pageSize:v.optional(v.number()) },
  handler:async (ctx,args)=>{
    let rows=await ctx.db.query("events").withIndex("by_status",q=>q.eq("status","published")).collect();
    const search=args.search?.trim().toLowerCase();
    if(search) rows=rows.filter(e=>`${e.title} ${e.description} ${e.venue} ${e.type}`.toLowerCase().includes(search));
    if(args.categoryId) rows=rows.filter(e=>e.categoryId===args.categoryId);
    if(args.type) rows=rows.filter(e=>e.type===args.type);
    const sort=args.sort??"date";
    rows.sort((a,b)=>sort==="title"?a.title.localeCompare(b.title):sort==="availability"?((a.seats-a.registered)-(b.seats-b.registered)):a.date.localeCompare(b.date));
    const page=Math.max(1,args.page??1), pageSize=Math.min(50,Math.max(1,args.pageSize??9));
    return { items:rows.slice((page-1)*pageSize,page*pageSize), total:rows.length, page, pageSize, hasMore:page*pageSize<rows.length };
  }
});
export const getById = query({ args:{ id:v.id("events") }, handler:async (ctx,args)=>{const event=await ctx.db.get(args.id);return event?.status==="published"?event:null;} });
export const getBySlug = query({ args:{ slug:v.string() }, handler:async (ctx,args)=>ctx.db.query("events").withIndex("by_slug",q=>q.eq("slug",args.slug)).first() });
export const create = mutation({ args:{ title:v.string(),slug:v.string(),description:v.string(),type:v.string(),categoryId:v.optional(v.id("categories")),date:v.string(),registrationDeadline:v.optional(v.string()),venue:v.string(),seats:v.number() }, handler:async (ctx,args)=>{ const admin=await requireAdmin(ctx); validateEvent(args); const id=await ctx.db.insert("events",{...args,organizerId:admin.email.toLowerCase(),registered:0,status:"draft",createdAt:Date.now()}); await ctx.db.insert("activityLogs",{actorId:admin.email,action:"created",entityType:"event",entityId:id,details:args.title,createdAt:Date.now()}); return id; } });
export const publish = mutation({ args:{ id:v.id("events") }, handler:async (ctx,args)=>{ const admin=await requireAdmin(ctx); const event=await ctx.db.get(args.id); if(!event) throw new Error("Event not found"); if(event.status==="archived") throw new Error("Archived events cannot be published"); await ctx.db.patch(args.id,{status:"published",updatedAt:Date.now()}); await ctx.db.insert("activityLogs",{actorId:admin.email,action:"published",entityType:"event",entityId:args.id,createdAt:Date.now()}); return args.id;} });
