import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { requireAdmin } from "./auth";
import { validateEventBasics, validateEventImageUrl } from "./rules";

export const listPublished = query({
  args:{ search:v.optional(v.string()), categoryId:v.optional(v.id("categories")), type:v.optional(v.string()), timeframe:v.optional(v.union(v.literal("upcoming"),v.literal("past"))), sort:v.optional(v.union(v.literal("date"),v.literal("title"),v.literal("availability"))), page:v.optional(v.number()), pageSize:v.optional(v.number()) },
  handler:async (ctx,args)=>{
    let rows=await ctx.db.query("events").withIndex("by_status",q=>q.eq("status","published")).collect();
    const search=args.search?.trim().toLowerCase();
    if(search) rows=rows.filter(e=>`${e.title} ${e.description} ${e.venue} ${e.type}`.toLowerCase().includes(search));
    if(args.categoryId) rows=rows.filter(e=>e.categoryId===args.categoryId);
    if(args.type) rows=rows.filter(e=>e.type===args.type);
    if(args.timeframe){const now=Date.now();rows=rows.filter(event=>args.timeframe==="upcoming"?new Date(event.date).getTime()>=now:new Date(event.date).getTime()<now);}
    const sort=args.sort??"date";
    rows.sort((a,b)=>sort==="title"?a.title.localeCompare(b.title):sort==="availability"?((a.seats-a.registered)-(b.seats-b.registered)):a.date.localeCompare(b.date));
    const page=Math.max(1,args.page??1), pageSize=Math.min(50,Math.max(1,args.pageSize??9));
    return { items:rows.slice((page-1)*pageSize,page*pageSize), total:rows.length, page, pageSize, hasMore:page*pageSize<rows.length };
  }
});
export const publishedCategoryCounts = query({
  args: {},
  handler: async (ctx) => {
    const [events, categories] = await Promise.all([
      ctx.db.query("events").withIndex("by_status", (q) => q.eq("status", "published")).collect(),
      ctx.db.query("categories").withIndex("by_active", (q) => q.eq("active", true)).collect(),
    ]);
    return { total: events.length, types: Array.from(new Set(events.map((event) => event.type))).sort(), categories: categories.map((category) => ({
      id: category._id,
      name: category.name,
      count: events.filter((event) => event.categoryId === category._id).length,
    })) };
  },
});
export const getById = query({ args:{ id:v.id("events") }, handler:async (ctx,args)=>{const event=await ctx.db.get(args.id);return event?.status==="published"?event:null;} });
export const getBySlug = query({ args:{ slug:v.string() }, handler:async (ctx,args)=>ctx.db.query("events").withIndex("by_slug",q=>q.eq("slug",args.slug)).first() });
export const create = mutation({ args:{ title:v.string(),slug:v.string(),description:v.string(),imageUrl:v.optional(v.string()),type:v.string(),categoryId:v.optional(v.id("categories")),date:v.string(),registrationDeadline:v.optional(v.string()),venue:v.string(),seats:v.number() }, handler:async (ctx,args)=>{ const admin=await requireAdmin(ctx); validateEventBasics(args.date,args.registrationDeadline,args.seats); validateEventImageUrl(args.imageUrl); const id=await ctx.db.insert("events",{...args,organizerId:admin.email.toLowerCase(),registered:0,status:"draft",createdAt:Date.now()}); await ctx.db.insert("activityLogs",{actorId:admin.email,action:"created",entityType:"event",entityId:id,details:args.title,createdAt:Date.now()}); return id; } });
export const publish = mutation({ args:{ id:v.id("events") }, handler:async (ctx,args)=>{ const admin=await requireAdmin(ctx); const event=await ctx.db.get(args.id); if(!event) throw new Error("Event not found"); if(event.status==="archived") throw new Error("Archived events cannot be published"); await ctx.db.patch(args.id,{status:"published",updatedAt:Date.now()}); await ctx.db.insert("activityLogs",{actorId:admin.email,action:"published",entityType:"event",entityId:args.id,createdAt:Date.now()}); return args.id;} });
