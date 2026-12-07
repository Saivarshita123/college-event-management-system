import { query } from "./_generated/server";
import { v } from "convex/values";
import { requireAdmin } from "./auth";

const reportKinds=v.union(v.literal("event"),v.literal("monthly"),v.literal("category"),v.literal("attendance"),v.literal("participants"),v.literal("capacity"));

export const generate = query({
  args:{kind:reportKinds,eventId:v.optional(v.id("events")),categoryId:v.optional(v.id("categories")),month:v.optional(v.string()),status:v.optional(v.string())},
  handler:async(ctx,args)=>{
    await requireAdmin(ctx);
    const events=await ctx.db.query("events").collect();
    let registrations=await ctx.db.query("registrations").collect();
    if(args.eventId) registrations=registrations.filter(row=>row.eventId===args.eventId);
    if(args.status) registrations=registrations.filter(row=>row.status===args.status);
    const eventById=new Map(events.map(event=>[event._id,event]));
    const filteredEvents=events.filter(event=>(!args.eventId||event._id===args.eventId)&&(!args.categoryId||event.categoryId===args.categoryId));
    if(args.categoryId) registrations=registrations.filter(row=>eventById.get(row.eventId)?.categoryId===args.categoryId);
    const categoryIds=Array.from(new Set(events.map(event=>event.categoryId).filter(Boolean))) as typeof events[number]["categoryId"][];
    const categories=await Promise.all(categoryIds.map(async id=>id?ctx.db.get(id):null));
    const categoryName=(id:typeof events[number]["categoryId"])=>categories.find(category=>category?._id===id)?.name??"Uncategorized";
    if(args.kind==="participants") return {kind:args.kind,rows:await Promise.all(registrations.map(async row=>{const event=eventById.get(row.eventId);return {name:row.name,email:row.email,studentId:row.studentId,status:row.status,event:event?.title??"",eventDate:event?.date??"",category:event?categoryName(event.categoryId):"Uncategorized",createdAt:row.createdAt};}))};
    if(args.kind==="attendance") return {kind:args.kind,rows:["registered","pending","approved","rejected","attended","cancelled"].map(status=>({status,count:registrations.filter(row=>row.status===status).length}))};
    if(args.kind==="event") return {kind:args.kind,rows:filteredEvents.map(event=>({event:event.title,status:event.status,date:event.date,category:categoryName(event.categoryId),capacity:event.seats,registrations:registrations.filter(row=>row.eventId===event._id).length,attendance:registrations.filter(row=>row.eventId===event._id&&row.status==="attended").length,utilization:Math.round((event.registered/Math.max(1,event.seats))*100)}))};
    if(args.kind==="category") return {kind:args.kind,rows:Array.from(new Set(filteredEvents.map(event=>event.categoryId))).map(categoryId=>{const categoryEvents=filteredEvents.filter(event=>event.categoryId===categoryId);const eventIds=new Set(categoryEvents.map(event=>event._id));const categoryRegistrations=registrations.filter(row=>eventIds.has(row.eventId));return {category:categoryName(categoryId),events:categoryEvents.length,registrations:categoryRegistrations.length,attendance:categoryRegistrations.filter(row=>row.status==="attended").length,capacity:categoryEvents.reduce((sum,event)=>sum+event.seats,0),utilization:Math.round((categoryRegistrations.length/Math.max(1,categoryEvents.reduce((sum,event)=>sum+event.seats,0)))*100)};})};
    if(args.kind==="capacity") return {kind:args.kind,rows:filteredEvents.map(event=>({event:event.title,capacity:event.seats,registered:event.registered,available:Math.max(0,event.seats-event.registered),utilization:Math.round((event.registered/Math.max(1,event.seats))*100)}))};
    const months=Array.from(new Set(registrations.map(row=>new Date(row.createdAt).toISOString().slice(0,7)).filter(value=>!args.month||value===args.month))).sort();
    return {kind:args.kind,rows:months.map(month=>{const monthRows=registrations.filter(row=>new Date(row.createdAt).toISOString().slice(0,7)===month);return {month,registrations:monthRows.length,approved:monthRows.filter(row=>row.status==="approved"||row.status==="registered").length,attended:monthRows.filter(row=>row.status==="attended").length,cancelled:monthRows.filter(row=>row.status==="cancelled").length};})};
  }
});
