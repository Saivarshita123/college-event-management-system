import { AdminConvexGate } from "@/components/admin-shell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
	return <AdminConvexGate>{children}</AdminConvexGate>;
}