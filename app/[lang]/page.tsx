import { Pagina } from "@/components/Pagina";
import type { Idioma } from "@/lib/sitio";

export default async function Page({ params }: PageProps<"/[lang]">) {
  return <Pagina lang={(await params).lang as Idioma} />;
}
