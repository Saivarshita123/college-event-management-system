"use client";
import { FormEvent, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { formatEventDateTime } from "@/lib/format";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export default function RegistrationLookup(){
	const [submitted,setSubmitted]=useState(false);
	const [email,setEmail]=useState("");
	const [lookupToken,setLookupToken]=useState("");
	const result=useQuery(api.registrations.lookup,submitted?{email,lookupToken}:"skip");
	function submit(event:FormEvent){event.preventDefault();setSubmitted(true);}

	return <main className="min-h-screen bg-page text-slate-900">
		<SiteHeader/>
		<section className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
			<p className="text-xs font-bold uppercase tracking-[.16em] text-blue">Private registration lookup</p>
			<h1 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">Find your registration</h1>
			<p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Use the email address and private lookup token shown after you registered. Both values are required, and neither is exposed publicly.</p>
			<form onSubmit={submit} className="mt-8 max-w-xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
				<label htmlFor="lookup-email" className="block text-sm font-medium text-slate-700">Email address</label>
				<input id="lookup-email" required type="email" autoComplete="email" value={email} onChange={event=>{setEmail(event.target.value);setSubmitted(false);}} className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"/>
				<label htmlFor="lookup-token" className="mt-4 block text-sm font-medium text-slate-700">Private lookup token</label>
				<input id="lookup-token" required autoComplete="off" value={lookupToken} onChange={event=>{setLookupToken(event.target.value);setSubmitted(false);}} className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"/>
				<button disabled={submitted&&result===undefined} className="mt-5 min-h-11 w-full rounded-lg bg-blue px-4 py-3 font-semibold text-white transition hover:bg-navy disabled:cursor-wait disabled:opacity-60">{submitted&&result===undefined?"Checking registration…":"Look up registration"}</button>
				{submitted&&result===null&&<p role="alert" className="mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-800">No matching registration was found. Check both values and try again.</p>}
				{result&&<div role="status" className="mt-5 rounded-lg border border-blue/20 bg-blue/5 p-4"><p className="text-sm font-semibold text-blue">Registration {result.registration.status}</p><h2 className="mt-2 text-lg font-semibold text-navy">{result.event?.title}</h2><p className="mt-2 text-sm leading-6 text-slate-700">{result.event&&formatEventDateTime(result.event.date)} · {result.event?.venue}</p><p className="mt-3 text-xs text-slate-600">Registered as {result.registration.name}</p></div>}
			</form>
		</section>
		<SiteFooter/>
	</main>;
}
