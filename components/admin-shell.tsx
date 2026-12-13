"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Activity, ArrowUpRight, BarChart3, CalendarDays, Menu, Megaphone, Settings, Tags, Users, X } from "lucide-react";

const links = [
	["Overview", "/admin", BarChart3],
	["Events", "/admin/events", CalendarDays],
	["Participants", "/admin/participants", Users],
	["Categories", "/admin/categories", Tags],
	["Announcements", "/admin/announcements", Megaphone],
	["Reports", "/admin/reports", BarChart3],
	["Activity", "/admin/activity", Activity],
	["Settings", "/admin/settings", Settings],
] as const;

export function AdminConvexGate({ children }: { children: React.ReactNode }) {
	const { isLoading, isAuthenticated } = useConvexAuth();
	const status = useQuery(api.adminProvision.status, isAuthenticated ? {} : "skip");
	const provisionFirstAdmin = useMutation(api.adminProvision.provisionFirstSuperAdmin);
	const [busy, setBusy] = useState(false);
	const [message, setMessage] = useState("");
	async function provision() {
		setBusy(true);
		setMessage("");
		try { await provisionFirstAdmin({}); setMessage("Super Admin created. Loading the organizer workspace…"); }
		catch (error) { setMessage(error instanceof Error ? error.message : "Could not provision the Super Admin."); }
		finally { setBusy(false); }
	}
	if (isLoading || (isAuthenticated && status === undefined)) return <main role="status" className="grid min-h-screen place-items-center bg-page px-6 text-sm text-slate-600">Verifying your organizer session…</main>;
	if (!isAuthenticated) return <main role="alert" className="grid min-h-screen place-items-center bg-page px-6"><div className="max-w-lg rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm"><h1 className="text-xl font-semibold text-navy">Organizer session unavailable</h1><p className="mt-3 text-sm leading-6 text-slate-600">Convex could not verify your Clerk session. Sign in again, then check that the Clerk JWT template named <code className="rounded bg-slate-100 px-1">convex</code> is configured for this deployment.</p><button onClick={() => window.location.reload()} className="mt-5 rounded-lg bg-blue px-4 py-2.5 text-sm font-semibold text-white">Retry</button></div></main>;
	if (status?.isAdmin) return children;
	if (status?.canProvision) return <main className="grid min-h-screen place-items-center bg-page px-6"><section className="max-w-xl rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm"><p className="text-xs font-semibold uppercase tracking-[.14em] text-blue">Initial setup</p><h1 className="mt-3 text-2xl font-semibold text-navy">Create the first Super Admin</h1><p className="mt-3 text-sm leading-6 text-slate-600">Your verified Clerk identity is authorized for one-time setup. The server uses your Clerk claims and does not accept admin details from this page.</p><button disabled={busy} onClick={provision} className="mt-5 rounded-lg bg-blue px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{busy ? "Creating…" : "Create First Super Admin"}</button>{message&&<p role="status" className="mt-4 text-sm text-slate-700">{message}</p>}</section></main>;
	const reasonMessage = status?.reason === "identity-mismatch" ? "This account does not match the configured first-admin Clerk account. The owner must sign in with the configured Clerk account to create the first Super Admin." : status?.reason === "email-unverified" ? "Your Clerk email is not verified. Verify it in Clerk, then sign in again." : status?.reason === "email-missing" ? "The Convex Clerk JWT has no email claim. Add email to the convex JWT template, then sign in again." : status?.reason === "name-missing" ? "The Convex Clerk JWT has no name claim. Add name or given_name/family_name to the convex JWT template, then sign in again." : status?.reason === "admins-exist" ? "Initial provisioning is closed because an administrator already exists." : "No first-admin identity is configured for this deployment.";
	return <main role="alert" className="grid min-h-screen place-items-center bg-page px-6"><div className="max-w-lg rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm"><h1 className="text-xl font-semibold text-navy">Admin access is not available</h1><p className="mt-3 text-sm leading-6 text-slate-600">{reasonMessage}</p><p className="mt-3 text-xs text-slate-500">The server will not grant admin access based only on an empty admins table.</p></div></main>;
}

export function AdminShell({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const [mobileOpen, setMobileOpen] = useState(false);
	const navigation = (mobile = false) => links.map(([label, href, Icon]) => {
		const active = pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`));
		return <Link key={label} href={href} onClick={() => mobile && setMobileOpen(false)} aria-current={active ? "page" : undefined} className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${active ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}><Icon size={17}/>{label}{active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan"/>}</Link>;
	});

	return <main className="admin-workspace min-h-screen">
		<aside className="fixed inset-y-0 z-30 hidden w-64 flex-col border-r border-white/10 bg-slate-950 px-5 py-6 md:flex">
			<Link href="/" className="flex items-center gap-3 px-2 text-lg font-bold tracking-tight text-white"><span className="grid h-9 w-9 place-items-center rounded-lg bg-cyan text-sm text-ink">C</span>CampusFlow</Link>
			<p className="mb-3 mt-10 px-3 text-[11px] font-semibold uppercase tracking-[.16em] text-slate-500">Workspace</p>
			<nav aria-label="Admin navigation">{navigation()}</nav>
			<Link href="/" className="mt-auto flex items-center gap-2 rounded-lg border border-white/10 px-3 py-3 text-sm text-slate-400 transition hover:text-white">View public site <ArrowUpRight size={15}/></Link>
		</aside>
		<div className="md:ml-64">
			<div className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-white/10 bg-slate-950 px-4 md:hidden">
				<Link href="/" className="flex items-center gap-2 font-semibold text-white"><span className="grid h-8 w-8 place-items-center rounded-md bg-cyan text-xs text-ink">C</span>CampusFlow</Link>
				<button type="button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(open => !open)} className="grid h-10 w-10 place-items-center rounded-lg text-white hover:bg-white/10">{mobileOpen ? <X size={20}/> : <Menu size={20}/>}</button>
			</div>
			{mobileOpen && <nav aria-label="Admin navigation" className="absolute inset-x-0 top-14 z-30 border-b border-white/10 bg-slate-950 px-4 py-3 shadow-xl md:hidden">{navigation(true)}<Link href="/" onClick={() => setMobileOpen(false)} className="mt-2 flex items-center gap-2 border-t border-white/10 px-3 py-3 text-sm text-slate-400">View public site <ArrowUpRight size={15}/></Link></nav>}
			{children}
		</div>
	</main>;
}
