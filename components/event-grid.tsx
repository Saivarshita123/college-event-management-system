"use client";
import Link from "next/link";
import { Component, type ReactNode, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { ArrowLeft, ArrowRight, CalendarDays, Search } from "lucide-react";
import { formatEventDateTime } from "@/lib/format";
import { EventVisual } from "@/components/event-visual";

export function EventGrid() {
  return <QueryErrorBoundary><EventGridContent/></QueryErrorBoundary>;
}

class QueryErrorBoundary extends Component<{children:ReactNode},{hasError:boolean}> {
  state={hasError:false};

  static getDerivedStateFromError() {
    return {hasError:true};
  }

  render() {
    if(this.state.hasError) return <div role="alert" className="glass rounded-2xl p-8 text-center text-sm text-slate-400"><p>Campus events and categories could not be loaded.</p><button onClick={()=>this.setState({hasError:false})} className="mt-4 rounded-lg border border-slate-300 px-4 py-2 text-slate-700">Try again</button></div>;
    return this.props.children;
  }
}

function EventGridContent() {
  const categories=useQuery(api.categories.list,{activeOnly:true});
  const categoryStats=useQuery(api.events.publishedCategoryCounts,{});
  const [search,setSearch]=useState(""),[categoryId,setCategoryId]=useState<any>(undefined),[type,setType]=useState(""),[timeframe,setTimeframe]=useState<""|"upcoming"|"past">(""),[sort,setSort]=useState<"date"|"title"|"availability">("date"),[page,setPage]=useState(1);
  const result=useQuery(api.events.listPublished,{search:search||undefined,categoryId,type:type||undefined,timeframe:timeframe||undefined,sort,page,pageSize:6});
  const updateSearch=(value:string)=>{setSearch(value);setPage(1)};
  const clearFilters=()=>{setSearch("");setCategoryId(undefined);setType("");setTimeframe("");setSort("date");setPage(1)};
  const hasFilters=Boolean(search||categoryId||type||timeframe);
  return <div>
    {categoryStats&&categoryStats.categories.length>0&&<nav aria-label="Browse events by category" className="mb-5 flex gap-2 overflow-x-auto pb-2">{[{id:"",name:"All events",count:categoryStats.total},...categoryStats.categories].map(category=><button key={category.id||"all"} onClick={()=>{setCategoryId(category.id||undefined);setPage(1)}} aria-pressed={(categoryId??"")===category.id} className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${((categoryId??"")===category.id)?"border-blue bg-blue text-white":"border-slate-200 bg-white text-slate-700 hover:border-blue/50"}`}><span>{category.name}</span><span className={`rounded px-1.5 py-0.5 text-xs ${((categoryId??"")===category.id)?"font-semibold text-white":"bg-slate-100 text-slate-600"}`}>{category.count}</span></button>)}</nav>}
    <div className="mb-7 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-2 lg:grid-cols-[minmax(220px,1fr)_repeat(4,minmax(120px,auto))]">
      <label className="flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3"><Search size={17} className="shrink-0 text-slate-500"/><span className="sr-only">Search events</span><input value={search} onChange={e=>updateSearch(e.target.value)} placeholder="Search events, venues, topics" className="w-full bg-transparent py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"/></label>
      <label className="sr-only" htmlFor="event-category">Filter by category</label><select id="event-category" value={categoryId??""} onChange={e=>{setCategoryId(e.target.value||undefined);setPage(1)}} className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700"><option value="">{categories===undefined?"Loading categories…":categories.length===0?"No active categories":"All categories"}</option>{categories?.map(c=><option key={c._id} value={c._id}>{c.name}</option>)}</select>
      <label className="sr-only" htmlFor="event-type">Filter by event type</label><select id="event-type" value={type} onChange={e=>{setType(e.target.value);setPage(1)}} className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700"><option value="">All event types</option>{categoryStats?.types.map(eventType=><option key={eventType} value={eventType}>{eventType}</option>)}</select>
      <label className="sr-only" htmlFor="event-timeframe">Filter by date</label><select id="event-timeframe" value={timeframe} onChange={e=>{setTimeframe(e.target.value as typeof timeframe);setPage(1)}} className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700"><option value="">Any date</option><option value="upcoming">Upcoming</option><option value="past">Past events</option></select>
      <label className="sr-only" htmlFor="event-sort">Sort events</label><select id="event-sort" value={sort} onChange={e=>{setSort(e.target.value as typeof sort);setPage(1)}} className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700"><option value="date">Soonest</option><option value="title">Title</option><option value="availability">Availability</option></select>
    </div>
    {result===undefined?<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading events">{[1,2,3].map(item=><div key={item} className="overflow-hidden rounded-xl border border-slate-200 bg-white"><div className="aspect-[16/10] animate-pulse bg-slate-100"/><div className="space-y-3 p-5"><div className="h-3 w-24 animate-pulse rounded bg-slate-100"/><div className="h-5 w-3/4 animate-pulse rounded bg-slate-100"/><div className="h-3 w-1/2 animate-pulse rounded bg-slate-100"/></div></div>)}</div>:result.items.length===0?<div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center"><CalendarDays className="mx-auto text-blue" size={28}/><h3 className="mt-4 text-lg font-semibold text-navy">{hasFilters?"No events match those filters":"No events published yet"}</h3><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{hasFilters?"Try a different search, date range or category.":"When organizers publish campus events, they’ll appear here with dates, locations and registration details."}</p>{hasFilters&&<button onClick={clearFilters} className="mt-5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-blue">Clear filters</button>}</div>:<>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{result.items.map((event,index)=><Link href={`/events/${event._id}`} key={event._id} className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-blue/40 hover:shadow-lg"><div className="relative"><EventVisual imageUrl={event.imageUrl} title={event.title} type={event.type} className="aspect-[16/10]" priority={index===0}/><div className="absolute left-3 top-3 flex flex-wrap gap-2"><span className="rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-blue shadow-sm">{event.type}</span>{event.slug.startsWith("demo-")&&<span className="rounded-md bg-slate-900/90 px-2.5 py-1 text-[11px] font-semibold text-white">Development demo</span>}</div></div><div className="p-5"><p className="text-xs font-medium text-slate-500">{categories?.find(category=>category._id===event.categoryId)?.name??"Campus event"}</p><h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug text-navy group-hover:text-blue">{event.title}</h3><p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-600">{event.description.split("\n")[0]}</p><p className="mt-3 flex items-center gap-2 text-sm text-slate-600"><CalendarDays size={15}/>{formatEventDateTime(event.date)}</p><p className="mt-1 truncate text-sm text-slate-500">{event.venue}</p><div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-xs font-medium text-slate-600">{registrationLabel(event)}</span><span className="text-sm font-semibold text-blue">View details <span aria-hidden="true">→</span></span></div></div></Link>)}</div>
      {result.total>result.pageSize&&<div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 text-sm"><span className="text-slate-600">Showing {(result.page-1)*result.pageSize+1}–{Math.min(result.total,result.page*result.pageSize)} of {result.total} events</span><div className="flex gap-2"><button aria-label="Previous page" disabled={page===1} onClick={()=>setPage(p=>p-1)} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 disabled:opacity-40"><ArrowLeft size={17}/></button><button aria-label="Next page" disabled={!result.hasMore} onClick={()=>setPage(p=>p+1)} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 disabled:opacity-40"><ArrowRight size={17}/></button></div></div>}
    </>}
  </div>;
}

function registrationLabel(event:{date:string;registrationDeadline?:string;registered:number;seats:number}){
  if(event.registered>=event.seats)return "Registration full";
  if(Date.now()>=new Date(event.date).getTime()||(event.registrationDeadline&&Date.now()>new Date(event.registrationDeadline).getTime()))return "Registration closed";
  return `${Math.max(0,event.seats-event.registered)} spots available`;
}
