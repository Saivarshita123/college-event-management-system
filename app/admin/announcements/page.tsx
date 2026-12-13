"use client";
import { FormEvent, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { AdminShell } from "@/components/admin-shell";
export default function AnnouncementsAdmin(){
	const rows=useQuery(api.announcements.listAll);
	const create=useMutation(api.announcements.create);
	const remove=useMutation(api.announcements.remove);
	const update=useMutation(api.announcements.update);
	const [title,setTitle]=useState("");
	const [body,setBody]=useState("");
	const [editing,setEditing]=useState<any>(null);
	const [message,setMessage]=useState("");
	function reset(){setTitle("");setBody("");setEditing(null);}
	async function submit(event:FormEvent){
		event.preventDefault();
		try{
			if(editing){await update({id:editing._id,title,body,published:editing.published});setMessage("Announcement updated.");}
			else {await create({title,body,published:true});setMessage("Announcement published.");}
			reset();
		}catch(error){setMessage(error instanceof Error?error.message:"Could not save announcement");}
	}
	async function toggle(row:any){try{await update({id:row._id,title:row.title,body:row.body,published:!row.published});setMessage(row.published?"Announcement unpublished.":"Announcement published.");}catch(error){setMessage(error instanceof Error?error.message:"Could not update announcement");}}
	async function deleteAnnouncement(id:any){if(!window.confirm("Delete this announcement? This cannot be undone."))return;try{await remove({id});setMessage("Announcement deleted.");}catch(error){setMessage(error instanceof Error?error.message:"Could not delete announcement");}}
	return <AdminShell>
		<header className="border-b border-white/10 px-5 py-5 sm:px-7"><p className="text-sm text-slate-400">Campus communications</p><h1 className="mt-1 text-2xl font-bold">Announcements</h1><p className="mt-1 text-sm text-slate-500">Publish clear, timely information for students.</p></header>
		<section className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[minmax(280px,.8fr)_1.2fr]">
			<form onSubmit={submit} className="h-fit rounded-xl border border-white/10 bg-white/[.03] p-5">
				<h2 className="text-lg font-semibold">{editing?"Edit announcement":"New announcement"}</h2>
				<label className="mt-4 block text-sm text-slate-600">Title<input value={title} onChange={event=>setTitle(event.target.value)} required className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900"/></label>
				<label className="mt-3 block text-sm text-slate-600">Message<textarea value={body} onChange={event=>setBody(event.target.value)} required rows={7} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-6 text-slate-900"/></label>
				<div className="mt-4 flex flex-wrap gap-2"><button className="rounded-lg bg-blue px-4 py-2.5 text-sm font-semibold text-white">{editing?"Save changes":"Publish announcement"}</button>{editing&&<button type="button" onClick={reset} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm">Cancel</button>}</div>
				{message&&<p role="status" className="mt-4 text-sm text-blue">{message}</p>}
			</form>
			<div className="space-y-3">{rows===undefined?<p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Loading announcements…</p>:rows.length===0?<p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">No announcements yet. Published updates will appear in the public feed.</p>:rows.map(row=><article key={row._id} className="rounded-xl border border-white/10 bg-white/[.03] p-5"><div className="flex flex-wrap items-start justify-between gap-4"><div><time className="text-xs text-slate-500">{new Date(row.createdAt).toLocaleDateString()}</time><h2 className="mt-2 font-semibold text-navy">{row.title}</h2><span className={`mt-2 inline-flex rounded-full px-2 py-1 text-xs ${row.published?"bg-emerald-50 text-emerald-800":"bg-slate-100 text-slate-600"}`}>{row.published?"Published":"Draft"}</span></div><div className="flex flex-wrap gap-3 text-xs"><button onClick={()=>{setEditing(row);setTitle(row.title);setBody(row.body);setMessage("");}} className="font-medium text-blue">Edit</button><button onClick={()=>toggle(row)} className="font-medium text-amber-700">{row.published?"Unpublish":"Publish"}</button><button onClick={()=>deleteAnnouncement(row._id)} className="font-medium text-rose-700">Delete</button></div></div><p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-600">{row.body}</p></article>)}</div>
		</section>
	</AdminShell>;
}
