import { QueryCtx, MutationCtx } from "./_generated/server";

export async function requireAdmin(ctx: QueryCtx | MutationCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity?.email) throw new Error("Authentication required");
  const admin = await ctx.db.query("admins").withIndex("by_email", q => q.eq("email", identity.email!.toLowerCase())).first();
  if (!admin) throw new Error("Admin authorization required");
  return admin;
}

export async function requireOwner(ctx: QueryCtx | MutationCtx) {
  const admin = await requireAdmin(ctx);
  if (admin.role !== "admin") throw new Error("Owner authorization required");
  return admin;
}
