"use client";
import Link from "next/link";
import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { ArrowUpRight, Search } from "lucide-react";
import { formatEventDate } from "@/lib/format";

export function EventGrid() {
  const categories=useQuery(api.categories.list,{activeOnly:true});
  const [search,setSearch]=useState(""),[categoryId,setCategoryId]=useState<any>(undefined),[type,setType]=useState(""),[sort,setSort]=useState<"date"|"title"|"availability">("date"),[page,setPage]=useState(1);
  const result=useQuery(api.events.listPublished,{search:search||undefined,categoryId,type:type||undefined,sort,page,pageSize:6});
  const updateSearch=(value:string)=>{setSearch(value);setPage(1)};
  return <div>
    <div className="mb-6 grid gap-3 rounded-2xl border border-white/10 bg-white/[.03] p-4 md:grid-cols-[1fr_auto_auto_auto]">
      <label className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3"><Search size={16} className="text-slate-500"/><input value={search} onChange={e=>updateSearch(e.target.value)} placeholder="Search events, venues, topics…" className="w-full bg-transparent py-3 text-sm outline-none"/></label>
      <select value={categoryId??""} onChange={e=>{setCategoryId(e.target.value||undefined);setPage(1)}} className="rounded-lg border border-white/10 bg-slate-900 px-3 py-3 text-sm"><option value="">All categories</option>{categories?.map(c=><option key={c._id} value={c._id}>{c.name}</option>)}</select>
      <select value={type} onChange={e=>{setType(e.target.value);setPage(1)}} className="rounded-lg border border-white/10 bg-slate-900 px-3 py-3 text-sm"><option value="">All types</option><option>Workshop</option><option>Hackathon</option><option>Technical event</option><option>Coding competition</option></select>
      <select value={sort} onChange={e=>{setSort(e.target.value as typeof sort);setPage(1)}} className="rounded-lg border border-white/10 bg-slate-900 px-3 py-3 text-sm"><option value="date">Soonest</option><option value="title">Title</option><option value="availability">Availability</option></select>
    </div>
    {result===undefined?<div className="glass rounded-2xl p-8 text-center text-sm text-slate-400">Loading live events…</div>:result.items.length===0?<div className="glass rounded-2xl p-8 text-center text-sm text-slate-400">No events match those filters.</div>:<>
      <div className="grid gap-5 md:grid-cols-3">{result.items.map(event=><Link href={`/events/${event._id}`} key={event._id} className="glass group rounded-2xl p-5 transition hover:-translate-y-1 hover:border-cyan/50"><div className="flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-widest text-cyan">{event.type}</span><ArrowUpRight size={18} className="text-slate-500 transition group-hover:text-cyan"/></div><h3 className="mt-12 text-2xl font-bold">{event.title}</h3><p className="mt-2 text-sm text-slate-400">{event.venue} · {formatEventDate(event.date)}</p><div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-cyan" style={{width:`${Math.min(100,((event.registered||0)/(event.seats||1))*100)}%`}}/></div><p className="mt-2 text-xs text-slate-500">{event.seats-event.registered} spots remaining</p></Link>)}</div>
      <div className="mt-6 flex items-center justify-between text-sm"><span className="text-slate-500">Showing {(result.page-1)*result.pageSize+1}–{Math.min(result.total,result.page*result.pageSize)} of {result.total}</span><div className="flex gap-2"><button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="rounded-lg border border-white/10 px-3 py-2 disabled:opacity-30">Previous</button><button disabled={!result.hasMore} onClick={()=>setPage(p=>p+1)} className="rounded-lg border border-white/10 px-3 py-2 disabled:opacity-30">Next</button></div></div>
    </>}
  </div>;
}
