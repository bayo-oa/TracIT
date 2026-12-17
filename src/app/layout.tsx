import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/Sidebar";
import { LocationProvider } from "@/components/location/LocationProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "SafeTrack",
  description: "Be Safe. Get Help.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LocationProvider>
        <div className="min-h-screen md:flex">
          <Sidebar />
          <main className="min-w-0 flex-1 p-4 pb-28 md:p-8">{children}</main>
        </div>
        </LocationProvider>
      </body>
    </html>
  );
}
