import type { Metadata, Viewport } from "next";
import { Documento } from "@/components/Documento";
import { metadatos } from "@/lib/meta";
import { IDIOMAS, type Idioma } from "@/lib/sitio";

/** Inglés vive en "/": acá van los demás. */
export const dynamicParams = false;
export const generateStaticParams = () => IDIOMAS.filter((l) => l !== "en").map((lang) => ({ lang }));
export const viewport: Viewport = { themeColor: "#ab9ce9", colorScheme: "light" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  return metadatos((await params).lang as Idioma);
}

export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  return <Documento lang={(await params).lang as Idioma}>{children}</Documento>;
}
