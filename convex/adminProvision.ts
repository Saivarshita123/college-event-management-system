import { mutation, query } from "./_generated/server";

const configuredFirstAdminId = () => process.env.CAMPUSFLOW_FIRST_SUPER_ADMIN_CLERK_USER_ID?.trim();
const configuredFirstAdminEmail = () => process.env.CAMPUSFLOW_FIRST_SUPER_ADMIN_EMAIL?.trim().toLowerCase();

function isConfiguredFirstAdmin(identity: { subject?: string; email?: string }) {
  const configuredId = configuredFirstAdminId();
  const configuredEmail = configuredFirstAdminEmail();
  return Boolean(
    (configuredId && identity.subject === configuredId) ||
    (configuredEmail && identity.email?.trim().toLowerCase() === configuredEmail),
  );
}

function isMalformedAdmin(admin: { email: string; name: string; createdAt: number; role: "admin" | "editor" }) {
  return !admin.email.trim() || !admin.name.trim() || admin.createdAt <= 0 || (admin.role !== "admin" && admin.role !== "editor");
}

export const status = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    const configured = Boolean(configuredFirstAdminId() || configuredFirstAdminEmail());
    if (!identity) return { isAdmin: false, canProvision: false, configured, adminsExist: false, reason: "unauthenticated" as const, identityClaims: { subject: false, email: false, emailVerified: false, name: false } };

    const adminByClerkId = identity.subject
      ? await ctx.db.query("admins").withIndex("by_clerk_user", (q) => q.eq("clerkUserId", identity.subject)).first()
      : null;
    const adminByEmail = identity.email
      ? await ctx.db.query("admins").withIndex("by_email", (q) => q.eq("email", identity.email!.trim().toLowerCase())).first()
      : null;
    const admin = adminByClerkId ?? adminByEmail;
    const isAdmin = Boolean(admin && !isMalformedAdmin(admin) && (!admin.clerkUserId || admin.clerkUserId === identity.subject));
    const admins = await ctx.db.query("admins").collect();
    const firstAdmin = admins[0];
    const repairable = admins.length === 1 && firstAdmin !== undefined && isMalformedAdmin(firstAdmin);
    const hasConfiguredIdentity = isConfiguredFirstAdmin(identity);
    const hasName = Boolean(identity.name?.trim() || identity.givenName?.trim() || identity.familyName?.trim());
    const reason = !configured ? "not-configured" as const
      : !hasConfiguredIdentity ? "identity-mismatch" as const
      : !identity.email?.trim() ? "email-missing" as const
      : identity.emailVerified !== true ? "email-unverified" as const
      : !hasName ? "name-missing" as const
      : firstAdmin && !repairable ? "admins-exist" as const
      : "ready" as const;
    return {
      isAdmin,
      canProvision: (!firstAdmin || repairable) && hasConfiguredIdentity && Boolean(identity.subject && identity.email?.trim() && identity.emailVerified === true && hasName),
      configured,
      adminsExist: admins.length > 0,
      reason,
      identityClaims: {
        subject: Boolean(identity.subject),
        email: Boolean(identity.email?.trim()),
        emailVerified: identity.emailVerified === true,
        name: hasName,
      },
    };
  },
});

export const provisionFirstSuperAdmin = mutation({
  args: {},
  handler: async (ctx) => {
    if (!configuredFirstAdminId() && !configuredFirstAdminEmail()) throw new Error("First Super Admin provisioning is not configured on this Convex deployment.");

    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Authentication required. Sign in to Clerk through the CampusFlow application, then start provisioning from /admin; convex run does not carry your browser session.");
    if (!identity.subject) throw new Error("The Clerk JWT has no subject claim. Check the Convex Clerk JWT template and issuer configuration.");
    if (!isConfiguredFirstAdmin(identity)) throw new Error("The signed-in Clerk user does not match the configured first-admin identity. Verify CAMPUSFLOW_FIRST_SUPER_ADMIN_CLERK_USER_ID on this Convex deployment.");
    const email = identity.email?.trim().toLowerCase();
    if (!email) throw new Error("The configured Clerk account has no email claim. Add email to the Clerk convex JWT template.");
    if (identity.emailVerified !== true) throw new Error("The Clerk email claim is not verified. Add email_verified to the convex JWT template and verify the account email in Clerk.");
    const name = identity.name?.trim() || [identity.givenName?.trim(), identity.familyName?.trim()].filter(Boolean).join(" ");
    if (!name) throw new Error("The Clerk JWT has no name claim. Add name, given_name, or family_name to the convex JWT template.");

    const existingByClerkId = await ctx.db.query("admins").withIndex("by_clerk_user", (q) => q.eq("clerkUserId", identity.subject)).first();
    if (existingByClerkId) {
      if (isMalformedAdmin(existingByClerkId)) {
        const now = Date.now();
        await ctx.db.patch(existingByClerkId._id, { email, name, role: "admin", createdAt: now, updatedAt: now });
        return { status: "repaired" as const, id: existingByClerkId._id };
      }
      if (existingByClerkId.role !== "admin") throw new Error("The configured Clerk account is already registered without Super Admin role.");
      return { status: "already-provisioned" as const, id: existingByClerkId._id };
    }

    const admins = await ctx.db.query("admins").collect();
    const firstAdmin = admins[0];
    if (firstAdmin) {
      if (admins.length !== 1 || !isMalformedAdmin(firstAdmin)) throw new Error("An admin already exists; first-admin provisioning is closed.");
      const now = Date.now();
      await ctx.db.patch(firstAdmin._id, { email, name, clerkUserId: identity.subject, role: "admin", createdAt: now, updatedAt: now });
      await ctx.db.insert("activityLogs", { actorId: email, action: "repaired", entityType: "admin", entityId: firstAdmin._id, details: "Malformed initial admin record repaired from configured Clerk identity.", createdAt: now });
      return { status: "repaired" as const, id: firstAdmin._id };
    }

    const existingByEmail = await ctx.db.query("admins").withIndex("by_email", (q) => q.eq("email", email)).first();
    if (existingByEmail) throw new Error("An admin record already uses this email; contact the system owner to reconcile it.");

    const id = await ctx.db.insert("admins", {
      email,
      name,
      clerkUserId: identity.subject,
      role: "admin",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    await ctx.db.insert("activityLogs", {
      actorId: email,
      action: "provisioned",
      entityType: "admin",
      entityId: id,
      details: "Initial Super Admin provisioned from configured Clerk user ID.",
      createdAt: Date.now(),
    });
    return { status: "provisioned" as const, id };
  },
});
