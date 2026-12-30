import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icindekiler from "@/components/menu/Icindekiler";
import Ust from "@/components/menu/Ust";
import { T, dilBul, diller, menu, yol, type Bilgi, type Dil, type Urun } from "@/lib/menu";

type Props = { params: Promise<{ dil?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => [{ dil: [] }, { dil: ["en"] }, { dil: ["ru"] }];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dil = dilBul((await params).dil) ?? "tr";
  return {
    title: T.listeBaslik[dil],
    description: T.soyleyin[dil],
    alternates: { canonical: yol("alerjen", dil), languages: diller("alerjen") },
  };
}

function Satir({ u, dil }: { u: Bilgi & Partial<Urun>; dil: Dil }) {
  const ad = (k: string[]) => k.map((a) => menu.alerjenler[a][dil]).join(", ");
  return (
    <li className="border-t border-komur/15 py-4">
      <h3 className="text-lg leading-tight">{u.ad[dil]}</h3>
      {u.paketli ? (
        <p className="mt-1">{T.paketli[dil]}</p>
      ) : (
        <>
          {u.icindekiler && <p className="mt-1 leading-relaxed"><Icindekiler metin={u.icindekiler[dil]} /></p>}
          <p className="mt-2 font-bold text-primary">{T.alerjenler[dil]}: {u.alerjen.length ? ad(u.alerjen) : T.yok[dil]}</p>
          {u.iz.length > 0 && <p className="mt-1">{T.iz[dil]}: {ad(u.iz)}</p>}
          {u.uyari.map((x) => <p key={x.tr} className="mt-1 font-bold">{x[dil]}</p>)}
          {u.secmeli && <p className="mt-1">{T.secmeli[dil]}</p>}
        </>
      )}
    </li>
  );
}

export default async function Sayfa({ params }: Props) {
  const dil = dilBul((await params).dil);
  if (!dil) notFound();
  // Soslar aşağıda tam listesiyle verildiği için menüdeki sos bölümü tekrarlanmaz
  const bolumler = menu.bolumler.filter((b) => b.id !== "soslar");
  return (
    <div lang={dil} className="min-h-screen bg-krem text-komur">
      <header className="bg-primary text-krem">
        <div className="mx-auto max-w-3xl">
          <Ust dil={dil} sayfa="alerjen" />
          <div className="px-4 pb-7 pt-2 sm:px-6">
            <h1 className="text-3xl sm:text-5xl">{T.listeBaslik[dil]}</h1>
            <p className="mt-3 text-lg font-bold">{T.soyleyin[dil]}</p>
            <p className="mt-1">{T.koyu[dil]} {T.guncelleme[dil]}: {menu.guncelleme}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={yol("menu", dil)} className="inline-flex min-h-12 items-center rounded-full bg-krem px-6 font-bold text-komur">{T.menuyeDon[dil]}</Link>
              <a href={`/alerjen/bird-roti-alerjen-${dil}.pdf`} target="_blank" className="inline-flex min-h-12 items-center rounded-full border border-krem px-6 font-bold">{T.pdf[dil]}</a>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
        {bolumler.map((b) => (
          <section key={b.id} className="pt-10">
            <h2 className="text-3xl text-primary">{b.ad[dil]}</h2>
            {b.icerikNot && <p className="mt-2">{b.icerikNot[dil]}</p>}
            {b.id === "rotisserie" && <p className="mt-1">{T.sosEkle[dil]}</p>}
            <ul className="mt-4">{b.urunler.map((u) => <Satir key={u.id} u={u} dil={dil} />)}</ul>
          </section>
        ))}
        {menu.malzemeler.map((g) => (
          <section key={g.ad.tr} className="pt-10">
            <h2 className="text-3xl text-primary">{g.ad[dil]}</h2>
            <ul className="mt-4">{g.urunler.map((u) => <Satir key={u.ad.tr} u={u} dil={dil} />)}</ul>
          </section>
        ))}
      </main>
    </div>
  );
}
