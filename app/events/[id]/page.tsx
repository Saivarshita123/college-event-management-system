"use client";
import { useQuery } from "convex/react";
import Link from "next/link";
import { api } from "@/convex/_generated/api";
import { useParams } from "next/navigation";
import { RegistrationForm } from "@/components/registration-form";
import { formatEventDateTime } from "@/lib/format";

export default function EventPage() { const params=useParams<{id:string}>(); const event=useQuery(api.events.getById,{id:params.id as any}); if(event===undefined) return <main className="grid min-h-screen place-items-center bg-ink text-slate-400">Loading event…</main>; if(!event) return <main className="grid min-h-screen place-items-center bg-ink text-slate-400">Event not found.</main>; return <main className="min-h-screen bg-ink px-6 py-16"><div className="mx-auto max-w-5xl"><Link href="/" className="text-sm text-cyan">← Back to events</Link><div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_.8fr]"><div><p className="text-sm uppercase tracking-[.2em] text-cyan">{event.type}</p><h1 className="mt-4 text-5xl font-black">{event.title}</h1><p className="mt-6 leading-8 text-slate-400">{event.description}</p><div className="mt-8 grid grid-cols-2 gap-4 text-sm"><div className="glass rounded-xl p-4"><p className="text-slate-500">When</p><p className="mt-2">{formatEventDateTime(event.date)}</p></div><div className="glass rounded-xl p-4"><p className="text-slate-500">Where</p><p className="mt-2">{event.venue}</p></div></div></div><RegistrationForm eventId={event._id} /></div></div></main>; }
