import { QueryCtx, MutationCtx } from "./_generated/server";

export async function requireAdmin(ctx: QueryCtx | MutationCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity?.email) throw new Error("Authentication required");
  const admin = await ctx.db.query("admins").withIndex("by_email", q => q.eq("email", identity.email!)).first();
  if (!admin) throw new Error("Admin authorization required");
  return admin;
}
