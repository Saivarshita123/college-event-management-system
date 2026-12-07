"use client";
import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { ArrowUpRight } from "lucide-react";
import { formatEventDate } from "@/lib/format";

export function EventGrid() { const events = useQuery(api.events.listPublished); if (events === undefined) return <div className="glass rounded-2xl p-8 text-center text-sm text-slate-400">Loading live events…</div>; if (events.length === 0) return <div className="glass rounded-2xl p-8 text-center text-sm text-slate-400">No published events are available yet.</div>; return <div className="grid gap-5 md:grid-cols-3">{events.map((event:any)=><Link href={`/events/${event._id}`} key={event._id} className="glass group rounded-2xl p-5 transition hover:-translate-y-1 hover:border-cyan/50"><div className="flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-widest text-cyan">{event.type}</span><ArrowUpRight size={18} className="text-slate-500 transition group-hover:text-cyan"/></div><h3 className="mt-12 text-2xl font-bold">{event.title}</h3><p className="mt-2 text-sm text-slate-400">{event.venue} · {formatEventDate(event.date)}</p><div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-cyan" style={{width:`${Math.min(100,((event.registered||0)/(event.seats||1))*100)}%`}}/></div><p className="mt-2 text-xs text-slate-500">{event.registered||0} of {event.seats} spots reserved</p></Link>)}</div>; }
