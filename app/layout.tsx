import "./globals.css";
import { ConvexClientProvider } from "@/components/convex-client-provider";

export const metadata = { title: "CampusFlow | Discover. Participate. Innovate.", description: "Discover campus events, register for workshops and hackathons, and stay connected with your college calendar." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ConvexClientProvider>{children}</ConvexClientProvider></body></html>;
}
