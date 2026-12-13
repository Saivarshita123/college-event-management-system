"use client";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { EventGrid } from "@/components/event-grid";

export default function EventsPage(){
  return <main className="min-h-screen bg-page text-slate-900">
    <SiteHeader/>
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-blue">Campus calendar</p>
        <h1 className="mt-3 text-3xl font-bold text-navy sm:text-5xl">Explore campus events</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">Find academic sessions, workshops, technical challenges and student activities. Search the published listings, compare dates and check registration availability.</p>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      <EventGrid/>
    </section>
    <SiteFooter/>
  </main>;
}