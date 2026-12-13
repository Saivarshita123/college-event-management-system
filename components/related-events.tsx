"use client";
import Link from "next/link";
import type { Id } from "@/convex/_generated/dataModel";
import { CalendarDays } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { EventVisual } from "@/components/event-visual";
import { formatEventDateTime } from "@/lib/format";

export function RelatedEvents({ categoryId, currentEventId }: { categoryId?: Id<"categories">; currentEventId: Id<"events"> }) {
  const result = useQuery(api.events.listPublished, categoryId ? { categoryId, timeframe: "upcoming", sort: "date", page: 1, pageSize: 6 } : "skip");
  const events = result?.items.filter(event => event._id !== currentEventId).slice(0, 3);
  if (!categoryId || result === undefined || !events?.length) return null;

  return <section className="mt-10 border-t border-slate-200 pt-8">
    <p className="text-xs font-bold uppercase tracking-[.16em] text-blue">Same category</p>
    <h2 className="mt-2 text-2xl font-bold text-navy">More upcoming events</h2>
    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{events.map(event=><Link key={event._id} href={`/events/${event._id}`} className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue/40 hover:shadow-md"><EventVisual imageUrl={event.imageUrl} title={event.title} type={event.type} className="aspect-[16/10]"/><div className="p-4"><h3 className="font-semibold leading-5 text-navy group-hover:text-blue">{event.title}</h3><p className="mt-3 flex items-center gap-2 text-xs text-slate-600"><CalendarDays size={14}/>{formatEventDateTime(event.date)}</p></div></Link>)}</div>
  </section>;
}