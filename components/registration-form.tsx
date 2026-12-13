"use client";
import { FormEvent, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

export function RegistrationForm({eventId}:{eventId:any}) {
	const register=useMutation(api.registrations.register);
	const [message,setMessage]=useState("");
	const [token,setToken]=useState("");
	const [busy,setBusy]=useState(false);
	async function submit(e:FormEvent<HTMLFormElement>){
		e.preventDefault();setBusy(true);setMessage("");setToken("");
		const form=e.currentTarget;
		const data=new FormData(form);
		try{
			const result=await register({eventId,name:String(data.get("name")),email:String(data.get("email")),studentId:String(data.get("studentId"))});
			setToken(result.lookupToken);
			setMessage(result.status==="pending"?"Registration submitted for organizer approval.":"You’re registered.");
			form.reset();
		}catch(error){
			const details=error instanceof Error?error.message:"";
			const messages=[
				["Already registered","You’re already registered for this event."],
				["Event is full","This event has reached its registration capacity."],
				["Registration is closed","Registration for this event has closed."],
				["Event unavailable","This event is no longer accepting registrations."],
			];
			setMessage(messages.find(([match])=>details.includes(match))?.[1]??"Could not complete registration. Please try again.");
		}
		finally{setBusy(false);}
	}
	return <form onSubmit={submit} className="space-y-4">
		<h2 className="text-xl font-semibold text-navy">Reserve your spot</h2>
		<p className="text-sm leading-6 text-slate-600">Enter your student details. You’ll receive a private lookup token after submitting.</p>
		<label className="block text-sm font-medium text-slate-700">Full name<input name="name" required autoComplete="name" className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"/></label>
		<label className="block text-sm font-medium text-slate-700">College email<input name="email" required type="email" autoComplete="email" className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"/></label>
		<label className="block text-sm font-medium text-slate-700">Student ID<input name="studentId" required autoComplete="off" className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"/></label>
		<button disabled={busy} className="min-h-11 w-full rounded-lg bg-blue px-4 py-3 font-semibold text-white transition hover:bg-navy disabled:cursor-wait disabled:opacity-60">{busy?"Submitting registration…":"Register for this event"}</button>
		{message&&<p role={token?"status":"alert"} className={`rounded-lg p-3 text-sm leading-6 ${token?"bg-emerald-50 text-emerald-800":"bg-rose-50 text-rose-800"}`}>{message}</p>}
		{token&&<div className="rounded-lg border border-blue/20 bg-blue/5 p-4 text-sm text-slate-700"><p className="font-semibold text-navy">Save your private lookup token</p><code className="mt-2 block break-all rounded bg-white p-2 text-xs text-blue">{token}</code><p className="mt-2 leading-6">Use this token with your email on the <a href="/registration" className="font-semibold text-blue underline">registration lookup page</a>.</p></div>}
	</form>;
}
