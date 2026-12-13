"use client";
import { ConvexProvider, ConvexProviderWithAuth, ConvexReactClient } from "convex/react";
import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ReactNode, useCallback, useMemo } from "react";

function useClerkConvexAuth() {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const fetchAccessToken = useCallback(async ({ forceRefreshToken }: { forceRefreshToken: boolean }) => {
    try {
      return await getToken({ template: "convex", skipCache: forceRefreshToken });
    } catch {
      return null;
    }
  }, [getToken]);

  return useMemo(() => ({
    isLoading: !isLoaded,
    isAuthenticated: isSignedIn ?? false,
    fetchAccessToken,
  }), [isLoaded, isSignedIn, fetchAccessToken]);
}

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  const client = useMemo(() => new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL || "https://placeholder.convex.cloud"), []);
  const clerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  if (!clerkKey) return <ConvexProvider client={client}>{children}</ConvexProvider>;
  return <ClerkProvider publishableKey={clerkKey}><ConvexProviderWithAuth client={client} useAuth={useClerkConvexAuth}>{children}</ConvexProviderWithAuth></ClerkProvider>;
}
