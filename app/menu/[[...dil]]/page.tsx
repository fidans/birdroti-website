import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Menu from "@/components/menu/Menu";
import Ust from "@/components/menu/Ust";
import { SLOGAN, T, dilBul, diller, yol } from "@/lib/menu";

type Props = { params: Promise<{ dil?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => [{ dil: [] }, { dil: ["en"] }, { dil: ["ru"] }];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dil = dilBul((await params).dil) ?? "tr";
  return {
    title: T.menu[dil],
    description: T.slogan[dil],
    openGraph: { title: `${T.menu[dil]} | Bird Roti`, description: T.slogan[dil], url: yol("menu", dil), images: ["/images/paylasim.jpg"] },
    alternates: { canonical: yol("menu", dil), languages: diller("menu") },
  };
}

export default async function Sayfa({ params }: Props) {
  const dil = dilBul((await params).dil);
  if (!dil) notFound();
  return (
    <div lang={dil} className="min-h-screen bg-krem text-komur">
      <header className="bg-primary text-krem">
        <div className="mx-auto max-w-6xl">
          <Ust dil={dil} sayfa="menu" />
          <div className="px-4 pb-6 pt-2 sm:px-6">
            <h1 lang="en" className="text-[1.6rem] sm:text-5xl">{SLOGAN.replace(/ it/g, "\u00a0it")}</h1>
            <p className="mt-2 text-lg font-bold">{T.slogan[dil]}</p>
          </div>
        </div>
      </header>
      <Menu dil={dil} />
    </div>
  );
}
