"use client";
import Link from "next/link";
import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { AdminShell } from "@/components/admin-shell";

export default function EventsAdmin(){
	const events=useQuery(api.admin.listEvents);
	const setStatus=useMutation(api.admin.setEventStatus);
	const remove=useMutation(api.admin.deleteEvent);
	const [message,setMessage]=useState("");
	const [search,setSearch]=useState("");
	const [status,setStatusFilter]=useState("");
	const filtered=events?.filter(event=>{
		const matchesText=`${event.title} ${event.slug} ${event.type} ${event.venue}`.toLowerCase().includes(search.trim().toLowerCase());
		return matchesText&&(!status||event.status===status);
	});
	async function action(id:any,nextStatus:any){try{await setStatus({id,status:nextStatus});setMessage(`Event ${nextStatus}.`)}catch(error){setMessage(error instanceof Error?error.message:"Action failed")}}
	async function deleteEvent(id:any){if(!window.confirm("Delete this event? This cannot be undone."))return;try{await remove({id});setMessage("Event deleted.")}catch(error){setMessage(error instanceof Error?error.message:"Delete failed")}}
	return <AdminShell>
		<header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-7"><div><p className="text-sm text-slate-400">Content management</p><h1 className="mt-1 text-2xl font-bold">Events</h1><p className="mt-1 text-sm text-slate-500">Create, publish and maintain the campus event catalogue.</p></div><Link href="/admin/events/new" className="rounded-lg bg-cyan px-4 py-2.5 text-sm font-semibold text-ink">Create event</Link></header>
		<section className="p-5 sm:p-7">
			{message&&<p role="status" className="mb-4 rounded-lg bg-blue/5 px-4 py-3 text-sm text-blue">{message}</p>}
			<div className="mb-5 grid gap-3 sm:grid-cols-[minmax(220px,1fr)_180px]"><label className="block"><span className="sr-only">Search events</span><input value={search} onChange={event=>setSearch(event.target.value)} placeholder="Search title, venue, type or slug" className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm"/></label><select aria-label="Filter by event status" value={status} onChange={event=>setStatusFilter(event.target.value)} className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm"><option value="">All statuses</option><option value="draft">Draft</option><option value="published">Published</option><option value="cancelled">Cancelled</option><option value="archived">Archived</option></select></div>
			{events===undefined?<div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">Loading events…</div>:filtered?.length===0?<div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center"><p className="font-medium text-navy">{events.length===0?"No events created yet":"No events match these filters"}</p><p className="mt-2 text-sm text-slate-500">{events.length===0?"Create a draft to start building the campus calendar.":"Try another search or status."}</p></div>:<>
				<div className="space-y-3 md:hidden">{filtered?.map(event=><article key={event._id} className="rounded-xl border border-slate-200 bg-white p-4"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><h2 className="break-words font-semibold text-navy">{event.title}</h2><p className="mt-1 text-xs text-slate-500">/{event.slug}</p></div><Status value={event.status}/></div><div className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><p className="text-xs text-slate-500">Type</p><p className="mt-1">{event.type}</p></div><div><p className="text-xs text-slate-500">Date</p><p className="mt-1">{new Date(event.date).toLocaleDateString()}</p></div><div><p className="text-xs text-slate-500">Registered</p><p className="mt-1">{event.registered} / {event.seats}</p></div><div><p className="text-xs text-slate-500">Venue</p><p className="mt-1 truncate">{event.venue}</p></div></div><div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-3"><EventActions event={event} onStatus={action} onDelete={deleteEvent}/></div></article>)}</div>
				<div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block"><table className="w-full min-w-[760px] text-left text-sm"><thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500"><tr><th className="p-4">Event</th><th>Type</th><th>Date</th><th>Capacity</th><th>Status</th><th className="p-4">Actions</th></tr></thead><tbody>{filtered?.map(event=><tr key={event._id} className="border-b border-slate-100 last:border-0"><td className="p-4 font-medium text-navy">{event.title}<div className="text-xs font-normal text-slate-500">/{event.slug}</div></td><td className="text-slate-600">{event.type}</td><td className="text-slate-600">{new Date(event.date).toLocaleDateString()}</td><td className="text-slate-600">{event.registered} / {event.seats}</td><td><Status value={event.status}/></td><td className="space-x-3 p-4 whitespace-nowrap"><EventActions event={event} onStatus={action} onDelete={deleteEvent}/></td></tr>)}</tbody></table></div>
			</>}
		</section>
	</AdminShell>;
}

function Status({value}:{value:string}){return <span className="rounded-full bg-blue/10 px-2.5 py-1 text-xs font-medium capitalize text-blue">{value}</span>}
function EventActions({event,onStatus,onDelete}:{event:any;onStatus:(id:any,status:any)=>void;onDelete:(id:any)=>void}){return <><Link href={`/admin/events/${event._id}`} className="text-xs font-medium text-blue">Edit</Link>{event.status==="draft"&&<button onClick={()=>onStatus(event._id,"published")} className="text-xs font-medium text-emerald-700">Publish</button>}{event.status==="published"&&<button onClick={()=>onStatus(event._id,"draft")} className="text-xs font-medium text-amber-700">Unpublish</button>}{event.status!=="cancelled"&&event.status!=="archived"&&<button onClick={()=>onStatus(event._id,"cancelled")} className="text-xs font-medium text-rose-700">Cancel</button>}{event.registered===0&&<button onClick={()=>onDelete(event._id)} className="text-xs font-medium text-rose-700">Delete</button>}</>}
