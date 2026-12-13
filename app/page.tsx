import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Compass, Megaphone, MoveUpRight } from "lucide-react";
import { EventGrid } from "@/components/event-grid";
import { AnnouncementFeed } from "@/components/announcement-feed";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { FeaturedEvents } from "@/components/featured-events";

export default function Home() {
  return <main className="min-h-screen bg-page text-slate-900">
    <SiteHeader/>
    <section className="grid-bg border-b border-slate-200">
      <div className="mx-auto grid min-h-0 max-w-7xl items-center gap-6 px-5 py-6 sm:min-h-[570px] sm:gap-10 sm:px-8 sm:py-12 lg:grid-cols-[1fr_.92fr] lg:gap-16 lg:py-16">
        <div className="order-2 max-w-2xl lg:order-1">
          <p className="mb-6 inline-flex items-center gap-2 rounded-md border border-blue/15 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[.14em] text-blue"><CalendarDays size={15}/> Campus events, connected</p>
          <h1 className="text-3xl font-bold leading-[1.08] text-navy sm:text-5xl lg:text-6xl">Every Campus Moment. One Connected Platform.</h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">Discover campus events, explore new opportunities, register for workshops and hackathons, and stay connected with what’s happening across your college.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/events" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-blue px-5 font-semibold text-white transition hover:bg-navy">Explore Events <ArrowRight size={17}/></Link><Link href="#how-it-works" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 font-semibold text-slate-800 transition hover:border-blue hover:text-blue">Discover CampusFlow <MoveUpRight size={16}/></Link></div>
          <p className="mt-7 text-sm text-slate-600">A shared calendar for students and event organizers.</p>
        </div>
        <div className="relative order-1 min-h-[180px] overflow-hidden rounded-xl bg-navy sm:min-h-[280px] lg:order-2 lg:min-h-[420px] lg:rounded-2xl">
          <Image src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1400&q=85" alt="Students gathered for a campus event" fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" priority unoptimized/>
          <div className="absolute inset-0 bg-slate-950/25"/>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-slate-950/85 to-transparent p-6 pt-24 text-white sm:p-8 sm:pt-28"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-cyan">Discover what brings campus together</p><p className="mt-2 max-w-sm text-xl font-semibold leading-snug sm:text-2xl">Find your next room, team, idea or opportunity.</p></div><Compass className="mb-1 shrink-0 text-cyan" size={27}/></div>
        </div>
      </div>
    </section>
    <FeaturedEvents/>
    <section id="events" className="scroll-mt-8 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-blue">Explore</p><h2 className="mt-2 text-3xl font-bold text-navy sm:text-4xl">Find your next campus event</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Browse published events and narrow the list by category, format or search.</p></div><span className="hidden items-center gap-2 text-sm text-slate-500 sm:flex"><span className="h-2 w-2 rounded-full bg-emerald-500"/> Live event listings</span></div><EventGrid/></div>
    </section>
    <section id="how-it-works" className="scroll-mt-8 border-y border-slate-200 bg-page py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8"><p className="text-xs font-bold uppercase tracking-[.16em] text-blue">A clearer campus calendar</p><h2 className="mt-2 max-w-2xl text-3xl font-bold text-navy sm:text-4xl">From discovery to attendance, in one flow.</h2><div className="mt-9 grid gap-8 md:grid-cols-3"><Step number="01" icon={<Compass size={20}/>} title="Discover" copy="Search published events by category, format and date."/><Step number="02" icon={<CalendarDays size={20}/>} title="Take part" copy="Review the event details and register with your student information."/><Step number="03" icon={<Megaphone size={20}/>} title="Stay informed" copy="Check campus announcements and keep your registration reference private."/></div></div>
    </section>
    <AnnouncementFeed/>
    <section className="bg-navy py-12 text-white sm:py-14"><div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-cyan">For campus organizers</p><h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Bring your event operations into focus.</h2></div><Link href="/admin" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-white px-4 font-semibold text-navy transition hover:bg-slate-100">Open admin portal <ArrowRight size={16}/></Link></div></section>
    <SiteFooter/>
  </main>;
}

function Step({number,icon,title,copy}:{number:string;icon:React.ReactNode;title:string;copy:string}) { return <article className="border-t border-slate-300 pt-5"><div className="flex items-center justify-between"><span className="text-xs font-bold tracking-[.14em] text-blue">{number}</span><span className="text-blue">{icon}</span></div><h3 className="mt-5 text-lg font-semibold text-navy">{title}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">{copy}</p></article>; }
