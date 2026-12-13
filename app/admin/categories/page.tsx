"use client";
import { FormEvent, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { AdminShell } from "@/components/admin-shell";
export default function CategoriesAdmin(){
	const rows=useQuery(api.categories.list,{activeOnly:false});
	const create=useMutation(api.categories.create);
	const update=useMutation(api.categories.update);
	const remove=useMutation(api.categories.remove);
	const [editing,setEditing]=useState<any>(null);
	const [draft,setDraft]=useState({name:"",slug:"",description:"",color:""});
	const [message,setMessage]=useState("");
	function reset(){setEditing(null);setDraft({name:"",slug:"",description:"",color:""});}
	async function submit(e:FormEvent<HTMLFormElement>){
		e.preventDefault();
		try{
			const values={name:draft.name,slug:draft.slug,description:draft.description||undefined,color:draft.color||undefined};
			if(editing){await update({id:editing._id,...values,active:editing.active});setMessage("Category updated.");}
			else {await create(values);setMessage("Category created.");}
			reset();
		}catch(error){setMessage(error instanceof Error?error.message:"Could not save category");}
	}
	function startEdit(row:any){setEditing(row);setDraft({name:row.name,slug:row.slug,description:row.description??"",color:row.color??""});setMessage("");}
	return <AdminShell>
		<header className="border-b border-white/10 px-5 py-5 sm:px-7"><p className="text-sm text-slate-400">Taxonomy</p><h1 className="mt-1 text-2xl font-bold">Categories</h1><p className="mt-1 text-sm text-slate-500">Keep event discovery organized with reusable labels.</p></header>
		<section className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[minmax(280px,.8fr)_1.2fr]">
			<form onSubmit={submit} className="h-fit rounded-xl border border-white/10 bg-white/[.03] p-5">
				<h2 className="text-lg font-semibold">{editing?"Edit category":"New category"}</h2>
				<label className="mt-4 block text-sm text-slate-600">Name<input required value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900"/></label>
				<label className="mt-3 block text-sm text-slate-600">URL slug<input required value={draft.slug} onChange={e=>setDraft({...draft,slug:e.target.value})} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900"/></label>
				<label className="mt-3 block text-sm text-slate-600">Accent color<input value={draft.color} onChange={e=>setDraft({...draft,color:e.target.value})} placeholder="Optional color value" className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900"/></label>
				<label className="mt-3 block text-sm text-slate-600">Description<textarea value={draft.description} onChange={e=>setDraft({...draft,description:e.target.value})} rows={4} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900"/></label>
				<div className="mt-4 flex flex-wrap gap-2"><button className="rounded-lg bg-blue px-4 py-2.5 text-sm font-semibold text-white">{editing?"Save changes":"Create category"}</button>{editing&&<button type="button" onClick={reset} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium">Cancel</button>}</div>
				{message&&<p role="status" className="mt-4 text-sm text-blue">{message}</p>}
			</form>
			<div className="space-y-3">{rows===undefined?<p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Loading categories…</p>:rows.length===0?<p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">No categories yet. Create one to make event discovery easier.</p>:rows.map(row=><article key={row._id} className="rounded-xl border border-white/10 bg-white/[.03] p-5"><div className="flex flex-wrap items-start justify-between gap-4"><div><div className="flex items-center gap-2"><h2 className="font-semibold">{row.name}</h2><span className={`rounded-full px-2 py-1 text-xs ${row.active?"bg-emerald-50 text-emerald-800":"bg-slate-100 text-slate-600"}`}>{row.active?"Active":"Inactive"}</span></div><p className="mt-1 text-xs text-slate-500">/{row.slug}</p></div><div className="flex gap-3 text-sm"><button onClick={()=>startEdit(row)} className="font-medium text-blue">Edit</button>{row.active?<button onClick={async()=>{try{await remove({id:row._id});setMessage("Category deactivated.")}catch(error){setMessage(error instanceof Error?error.message:"Action failed")}}} className="text-rose-700">Deactivate</button>:<button onClick={async()=>{try{await update({id:row._id,name:row.name,slug:row.slug,description:row.description,color:row.color,active:true});setMessage("Category activated.")}catch(error){setMessage(error instanceof Error?error.message:"Action failed")}}} className="text-emerald-700">Activate</button>}</div></div>{row.description&&<p className="mt-3 text-sm text-slate-600">{row.description}</p>}</article>)}</div>
		</section>
	</AdminShell>;
}
