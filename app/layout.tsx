import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { company } from "../data/site";

export const metadata: Metadata = {
  title: `${company.name} | Aircon Servicing in Singapore`,
  description: company.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-SG"><body>{children}</body></html>;
}
