import type { Viewport } from "next";
import { Documento } from "@/components/Documento";
import { metadatos } from "@/lib/meta";

export const metadata = metadatos("en");
export const viewport: Viewport = { themeColor: "#ab9ce9", colorScheme: "light" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Documento lang="en">{children}</Documento>;
}
