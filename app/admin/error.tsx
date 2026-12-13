"use client";

export default function AdminError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
	return <main role="alert" className="grid min-h-screen place-items-center bg-page px-6">
		<div className="max-w-lg rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
			<p className="text-xs font-semibold uppercase tracking-[.14em] text-blue">Organizer workspace</p>
			<h1 className="mt-3 text-xl font-semibold text-navy">Admin data could not be loaded</h1>
			<p className="mt-3 text-sm leading-6 text-slate-600">Check that your signed-in Clerk email is present in the Convex admins table and that the Clerk <code className="rounded bg-slate-100 px-1">convex</code> JWT template includes an <code className="rounded bg-slate-100 px-1">email</code> claim.</p>
			<button onClick={reset} className="mt-5 rounded-lg bg-blue px-4 py-2.5 text-sm font-semibold text-white">Retry</button>
		</div>
	</main>;
}