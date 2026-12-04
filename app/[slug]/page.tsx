import type { Metadata } from "next";
import { leer, slugs } from "@/lib/entregas";
import { Experiencia } from "@/components/Experiencia";

export const dynamicParams = false;
export const generateStaticParams = () => slugs().map((slug) => ({ slug }));

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return { title: `La entrega de ${leer((await params).slug).negocio} | Allitron` };
}

export default async function Pagina({ params }: P) {
  const { slug } = await params;
  return <Experiencia e={leer(slug)} slug={slug} />;
}
