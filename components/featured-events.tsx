"use client";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { EventVisual } from "@/components/event-visual";
import { formatEventDateTime } from "@/lib/format";

export function FeaturedEvents() {
  const result = useQuery(api.events.listPublished, { timeframe: "upcoming", sort: "date", page: 1, pageSize: 3 });
  const categories = useQuery(api.categories.list, { activeOnly: true });

  return <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-bold uppercase tracking-[.16em] text-blue">Coming up</p><h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">Upcoming campus events</h2><p className="mt-2 text-sm text-slate-600">A few opportunities happening soon.</p></div>
        <Link href="/events" className="text-sm font-semibold text-blue hover:text-navy">Browse all events <span aria-hidden="true">→</span></Link>
      </div>
      {result===undefined?<div className="grid gap-4 md:grid-cols-3" aria-label="Loading featured events">{[1,2,3].map(item=><div key={item} className="h-64 animate-pulse rounded-xl bg-slate-100"/>)}</div>:result.items.length===0?<div className="rounded-xl border border-dashed border-slate-300 bg-page p-6 text-sm text-slate-600">No upcoming events are published yet. Published listings will appear here.</div>:<div className="grid gap-4 md:grid-cols-3">{result.items.map(event=><Link key={event._id} href={`/events/${event._id}`} className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-blue/40 hover:shadow-lg"><div className="relative"><EventVisual imageUrl={event.imageUrl} title={event.title} type={event.type} className="aspect-[16/10]" priority/><div className="absolute left-3 top-3 flex flex-wrap gap-2"><span className="rounded bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-blue">{categories?.find(category=>category._id===event.categoryId)?.name??event.type}</span>{event.slug.startsWith("demo-")&&<span className="rounded bg-slate-900/90 px-2.5 py-1 text-[11px] font-semibold text-white">Development demo</span>}</div></div><div className="p-4"><h3 className="line-clamp-2 min-h-12 font-semibold leading-6 text-navy group-hover:text-blue">{event.title}</h3><p className="mt-3 flex items-center gap-2 text-xs text-slate-600"><CalendarDays size={14}/>{formatEventDateTime(event.date)}</p><p className="mt-1 truncate text-xs text-slate-500">{event.venue}</p><p className="mt-3 line-clamp-2 text-sm leading-5 text-slate-600">{event.description.split("\n")[0]}</p></div></Link>)}</div>}
    </div>
  </section>;
}