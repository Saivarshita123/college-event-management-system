import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { requireAdmin } from "./auth";

export const listPublished = query({ args:{}, handler:async ctx=>ctx.db.query("announcements").withIndex("by_published",q=>q.eq("published",true)).order("desc").collect() });
export const listAll = query({ args:{}, handler:async ctx=>{ await requireAdmin(ctx); return ctx.db.query("announcements").order("desc").collect(); } });
export const create = mutation({ args:{ title:v.string(), body:v.string(), eventId:v.optional(v.id("events")), published:v.boolean() }, handler:async(ctx,args)=>{ const admin=await requireAdmin(ctx); return ctx.db.insert("announcements",{...args,authorId:admin.email,createdAt:Date.now()}); } });
export const remove = mutation({ args:{ id:v.id("announcements") }, handler:async(ctx,args)=>{ await requireAdmin(ctx); await ctx.db.delete(args.id); return args.id; } });
