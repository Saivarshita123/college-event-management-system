"use client";
import { FormEvent, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { AdminShell } from "@/components/admin-shell";

export default function EditEvent(){
	const {id}=useParams<{id:string}>();
	const router=useRouter();
	const events=useQuery(api.admin.listEvents);
	const categories=useQuery(api.categories.list,{activeOnly:true});
	const update=useMutation(api.admin.updateEvent);
	const event=events?.find(row=>row._id===id);
	const [message,setMessage]=useState("");
	async function submit(e:FormEvent<HTMLFormElement>){
		e.preventDefault();if(!event)return;
		const data=new FormData(e.currentTarget);
		try{
			await update({id:event._id,title:String(data.get("title")),slug:String(data.get("slug")),description:String(data.get("description")),imageUrl:String(data.get("imageUrl"))||undefined,type:String(data.get("type")),categoryId:(String(data.get("categoryId"))||undefined) as any,date:String(data.get("date")),registrationDeadline:String(data.get("registrationDeadline"))||undefined,venue:String(data.get("venue")),seats:Number(data.get("seats")),status:String(data.get("status")) as any});
			setMessage("Event saved.");
		}catch(error){setMessage(error instanceof Error?error.message:"Could not save event");}
	}
	if(events===undefined)return <AdminShell><p className="p-6 text-slate-400">Loading event…</p></AdminShell>;
	if(!event)return <AdminShell><p className="p-6 text-rose-300">Event not found.</p></AdminShell>;
	return <AdminShell>
		<header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-7"><div><p className="text-sm text-slate-400">Content management</p><h1 className="mt-1 text-2xl font-bold">Edit event</h1><p className="mt-1 text-sm text-slate-500">Update event details and publishing status.</p></div><Link href="/admin/events" className="text-sm font-medium text-cyan">Back to events</Link></header>
		<section className="max-w-4xl p-5 sm:p-7"><form onSubmit={submit} className="rounded-xl border border-white/10 bg-white/[.03] p-5 sm:p-6"><h2 className="text-lg font-semibold">Event details</h2><div className="mt-5 grid gap-4 sm:grid-cols-2"><EditField name="title" label="Event title" value={event.title}/><EditField name="slug" label="URL slug" value={event.slug}/><EditField name="type" label="Event type" value={event.type}/><EditField name="venue" label="Venue" value={event.venue}/><EditField name="date" label="Date and time" type="datetime-local" value={event.date.slice(0,16)}/><EditField name="registrationDeadline" label="Registration deadline" type="datetime-local" value={event.registrationDeadline?.slice(0,16)??""}/><EditField name="seats" label="Capacity" type="number" value={event.seats}/><EditField name="imageUrl" label="Event image URL (optional, HTTPS)" type="url" value={event.imageUrl??""}/><label className="block text-sm text-slate-400">Category<select name="categoryId" defaultValue={event.categoryId??""} className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 p-3 text-slate-100"><option value="">Uncategorized</option>{categories?.map(category=><option key={category._id} value={category._id}>{category.name}</option>)}</select></label><label className="block text-sm text-slate-400">Status<select name="status" defaultValue={event.status} className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 p-3 text-slate-100"><option value="draft">Draft</option><option value="published">Published</option><option value="cancelled">Cancelled</option><option value="archived">Archived</option></select></label></div><label className="mt-4 block text-sm text-slate-400">Description<textarea name="description" defaultValue={event.description} required rows={7} className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 p-3 text-slate-100"/></label><div className="mt-5 flex flex-wrap gap-3"><button className="rounded-lg bg-cyan px-5 py-3 font-semibold text-ink">Save changes</button><button type="button" onClick={()=>router.push("/admin/events")} className="rounded-lg border border-white/10 px-5 py-3">Cancel</button></div>{message&&<p role="status" className="mt-4 text-sm text-cyan">{message}</p>}</form></section>
	</AdminShell>;
}
function EditField({name,label,type="text",value}:{name:string;label:string;type?:string;value:string|number}){return <label className="block text-sm text-slate-400">{label}<input name={name} type={type} defaultValue={value} required={name!=="registrationDeadline"&&name!=="imageUrl"} min={type==="number"?1:undefined} className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 p-3 text-slate-100"/></label>}
