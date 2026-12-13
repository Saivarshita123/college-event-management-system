import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteHeader() {
  return <header className="relative z-10 border-b border-slate-200/80 bg-white/90 backdrop-blur">
    <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
      <Link href="/" className="flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900"><span className="grid h-8 w-8 place-items-center rounded-lg bg-blue text-xs font-bold text-white">C</span>CampusFlow</Link>
      <nav aria-label="Main navigation" className="flex shrink-0 items-center gap-3 text-xs sm:gap-7 sm:text-sm">
        <Link href="/events" className="whitespace-nowrap text-slate-600 transition hover:text-blue">Events</Link>
        <Link href="/announcements" className="hidden whitespace-nowrap text-slate-600 transition hover:text-blue sm:inline">Announcements</Link>
        <Link href="/registration" className="hidden whitespace-nowrap text-slate-600 transition hover:text-blue sm:inline">Registration lookup</Link>
        <Link href="/admin" className="flex shrink-0 items-center gap-1.5 rounded-lg bg-navy px-2.5 py-2.5 font-medium text-white transition hover:bg-blue sm:px-3.5"><span className="sm:hidden">Admin</span><span className="hidden sm:inline">Admin portal</span><ArrowUpRight size={15}/></Link>
      </nav>
    </div>
  </header>;
}

export function SiteFooter() {
  return <footer className="border-t border-slate-200 bg-white">
    <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div><Link href="/" className="font-semibold text-slate-800">CampusFlow</Link><p className="mt-1">Discover. Participate. Innovate.</p></div>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2"><Link href="/events" className="hover:text-blue">Explore events</Link><Link href="/announcements" className="hover:text-blue">Announcements</Link><Link href="/registration" className="hover:text-blue">Find a registration</Link></nav>
    </div>
  </footer>;
}