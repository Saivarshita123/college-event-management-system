import { QueryCtx, MutationCtx } from "./_generated/server";

function isUsableAdmin(admin: { email: string; name: string; role: "admin" | "editor"; createdAt: number }) {
  return Boolean(admin.email.trim() && admin.name.trim() && admin.createdAt > 0 && (admin.role === "admin" || admin.role === "editor"));
}

export async function requireAdmin(ctx: QueryCtx | MutationCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Authentication required");
  const adminByClerkId = identity.subject
    ? await ctx.db.query("admins").withIndex("by_clerk_user", q => q.eq("clerkUserId", identity.subject)).first()
    : null;
  const admin = adminByClerkId ?? (identity.email
    ? await ctx.db.query("admins").withIndex("by_email", q => q.eq("email", identity.email!.trim().toLowerCase())).first()
    : null);
  if (!admin || !isUsableAdmin(admin) || (admin.clerkUserId && admin.clerkUserId !== identity.subject)) throw new Error("Admin authorization required");
  return admin;
}

export async function requireOwner(ctx: QueryCtx | MutationCtx) {
  const admin = await requireAdmin(ctx);
  if (admin.role !== "admin") throw new Error("Owner authorization required");
  return admin;
}
