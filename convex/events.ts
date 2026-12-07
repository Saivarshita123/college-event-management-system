import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { requireAdmin } from "./auth";

export const listPublished = query({ args:{}, handler:async (ctx)=>ctx.db.query("events").withIndex("by_status",q=>q.eq("status","published")).order("asc").collect() });
export const getById = query({ args:{ id:v.id("events") }, handler:async (ctx,args)=>ctx.db.get(args.id) });
export const getBySlug = query({ args:{ slug:v.string() }, handler:async (ctx,args)=>ctx.db.query("events").withIndex("by_slug",q=>q.eq("slug",args.slug)).first() });
export const create = mutation({ args:{ title:v.string(),slug:v.string(),description:v.string(),type:v.string(),date:v.string(),registrationDeadline:v.optional(v.string()),venue:v.string(),seats:v.number() }, handler:async (ctx,args)=>{ const admin=await requireAdmin(ctx); if(args.seats<1) throw new Error("Capacity must be at least 1"); if(args.registrationDeadline && new Date(args.registrationDeadline).getTime()>=new Date(args.date).getTime()) throw new Error("Registration deadline must be before the event"); return ctx.db.insert("events",{...args,organizerId:admin.email,registered:0,status:"draft",createdAt:Date.now()}); } });
export const publish = mutation({ args:{ id:v.id("events") }, handler:async (ctx,args)=>{ await requireAdmin(ctx); const event=await ctx.db.get(args.id); if(!event) throw new Error("Event not found"); await ctx.db.patch(args.id,{status:"published"}); return args.id;} });
