"use client";
import { useQuery } from "convex/react";
import Link from "next/link";
import { api } from "@/convex/_generated/api";
import { useParams } from "next/navigation";
import { RegistrationForm } from "@/components/registration-form";
import { formatEventDateTime } from "@/lib/format";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { EventVisual } from "@/components/event-visual";
import { RelatedEvents } from "@/components/related-events";
import { CalendarDays, MapPin, Tag } from "lucide-react";

export default function EventPage() {
	const params=useParams<{id:string}>();
	const event=useQuery(api.events.getById,{id:params.id as any});
	const categories=useQuery(api.categories.list,{activeOnly:true});
	if(event===undefined)return <main className="min-h-screen bg-page"><SiteHeader/><div className="mx-auto max-w-5xl px-5 py-24 text-center text-slate-600">Loading event details…</div><SiteFooter/></main>;
	if(!event)return <main className="min-h-screen bg-page"><SiteHeader/><div className="mx-auto max-w-3xl px-5 py-24 text-center"><h1 className="text-2xl font-semibold text-navy">This event isn’t available</h1><p className="mt-2 text-slate-600">It may have been unpublished or the link may be incorrect.</p><Link href="/#events" className="mt-5 inline-flex rounded-lg bg-blue px-4 py-3 font-semibold text-white">Browse events</Link></div><SiteFooter/></main>;
	const category=categories?.find(row=>row._id===event.categoryId);
	const closed=Date.now()>=new Date(event.date).getTime()||(event.registrationDeadline?Date.now()>new Date(event.registrationDeadline).getTime():false)||event.registered>=event.seats;
	return <main className="min-h-screen bg-page text-slate-900"><SiteHeader/><div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12"><Link href="/events" className="text-sm font-medium text-blue hover:text-navy">← Back to events</Link><div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><EventVisual imageUrl={event.imageUrl} title={event.title} type={event.type} className="max-h-[440px] min-h-64" priority/><div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-12"><article><div className="flex flex-wrap items-center gap-2"><span className="rounded-md bg-blue/10 px-2.5 py-1 text-xs font-semibold text-blue">{event.type}</span>{category&&<span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{category.name}</span>}{event.slug.startsWith("demo-")&&<span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">Development demo</span>}</div><h1 className="mt-4 break-words text-3xl font-bold leading-tight text-navy sm:text-4xl">{event.title}</h1><div className="mt-6 grid gap-3 sm:grid-cols-2"><Detail icon={<CalendarDays size={17}/>} label="Date and time" value={formatEventDateTime(event.date)}/><Detail icon={<MapPin size={17}/>} label="Location" value={event.venue}/>{event.endDate&&<Detail icon={<CalendarDays size={17}/>} label="Ends" value={formatEventDateTime(event.endDate)}/>}<Detail icon={<Tag size={17}/>} label="Availability" value={`${Math.max(0,event.seats-event.registered)} of ${event.seats} seats remaining`}/></div><div className="mt-8 border-t border-slate-200 pt-7"><h2 className="text-lg font-semibold text-navy">About this event</h2><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">{event.description}</p></div>{event.registrationDeadline&&<p className="mt-6 text-sm text-slate-600">Registration closes {formatEventDateTime(event.registrationDeadline)}.</p>}</article><aside className="self-start rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6"><p className="text-xs font-semibold uppercase tracking-[.14em] text-blue">Registration</p>{closed?<div className="mt-4 rounded-lg border border-slate-200 bg-white p-4"><h2 className="font-semibold text-navy">Registration is closed</h2><p className="mt-2 text-sm leading-6 text-slate-600">{event.registered>=event.seats?"This event has reached its capacity.":"The registration period for this event has ended."}</p></div>:<RegistrationForm eventId={event._id}/>}</aside></div></div><RelatedEvents categoryId={event.categoryId} currentEventId={event._id}/></div><SiteFooter/></main>;
}

function Detail({icon,label,value}:{icon:React.ReactNode;label:string;value:string}){return <div className="flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4"><span className="mt-0.5 text-blue">{icon}</span><div className="min-w-0"><p className="text-xs text-slate-500">{label}</p><p className="mt-1 break-words text-sm font-medium text-slate-800">{value}</p></div></div>}
