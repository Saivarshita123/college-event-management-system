import "./globals.css";
import { ConvexClientProvider } from "@/components/convex-client-provider";

export const metadata = { title: "CampusFlow | College events, reimagined", description: "Discover and manage college events, workshops and hackathons." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ConvexClientProvider>{children}</ConvexClientProvider></body></html>;
}
