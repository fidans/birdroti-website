"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { GRUPLAR, T, alerjenDurumu, menu, whatsapp, yol, type Bolum, type Dil, type Urun } from "@/lib/menu";
import Icindekiler from "./Icindekiler";
import Oneri from "./Oneri";

const sade = (s: string, dil: Dil) =>
  s.toLocaleLowerCase(dil).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");

const DAVET: Record<"en" | "ru", string> = { en: "View this menu in English", ru: "Открыть меню на русском" };
const bosAbone = () => () => {};

/** Türkçe sayfayı yabancı dildeki telefonla açana kendi dilini önerir */
function onerilenDil(): "en" | "ru" | null {
  const d = navigator.language.slice(0, 2).toLowerCase();
  if (d === "tr") return null;
  return ["ru", "uk", "be", "kk", "ky"].includes(d) ? "ru" : "en";
}

export default function Menu({ dil }: { dil: Dil }) {
  const [ara, setAra] = useState("");
  const [suzgec, setSuzgec] = useState<"acili" | "sevilen" | null>(null);
  const [secili, setSecili] = useState<string[]>([]);
  const [detay, setDetay] = useState<{ urun: Urun; bolum: Bolum } | null>(null);
  const [aktif, setAktif] = useState(menu.bolumler[0].id);
  const alerjiRef = useRef<HTMLDialogElement>(null);
  const detayRef = useRef<HTMLDialogElement>(null);
  const oneriRef = useRef<HTMLDialogElement>(null);
  const seritRef = useRef<HTMLElement>(null);
  const davet = useSyncExternalStore(bosAbone, () => (dil === "tr" ? onerilenDil() : null), () => null);

  const bolumler = useMemo(() => {
    const q = sade(ara.trim(), dil);
    if (!q && !suzgec) return menu.bolumler;
    return menu.bolumler
      .map((b) => ({ ...b, urunler: b.urunler.filter((u) => (!suzgec || u[suzgec]) && sade(`${u.ad[dil]} ${u.metin[dil]} ${b.ad[dil]}`, dil).includes(q)) }))
      .filter((b) => b.urunler.length);
  }, [ara, dil, suzgec]);

  const durum = (u: Urun) => {
    const d = alerjenDurumu(u, secili);
    return { icerir: d.icerir.map((x) => x.ad[dil]), iz: d.iz.map((x) => x.ad[dil]), sor: d.sor };
  };

  // Görünen bölümü üst şeritte işaretle
  useEffect(() => {
    const hesapla = () => {
      let id = bolumler[0]?.id;
      for (const b of bolumler) {
        const el = document.getElementById(b.id);
        if (el && el.getBoundingClientRect().top < 190) id = b.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) id = bolumler.at(-1)?.id ?? id;
      if (id) setAktif(id);
    };
    hesapla();
    window.addEventListener("scroll", hesapla, { passive: true });
    return () => window.removeEventListener("scroll", hesapla);
  }, [bolumler]);

  useEffect(() => {
    const serit = seritRef.current;
    const a = serit?.querySelector<HTMLElement>(`[data-id="${aktif}"]`);
    if (serit && a) serit.scrollTo({ left: a.offsetLeft - serit.clientWidth / 2 + a.clientWidth / 2, behavior: "smooth" });
  }, [aktif]);

  const ac = (urun: Urun, bolum: Bolum) => {
    setDetay({ urun, bolum });
    detayRef.current?.showModal();
  };
  const disariTikla = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };

  return (
    <>
      {davet && (
        <Link href={yol("menu", davet)} lang={davet} className="block bg-hardal px-4 py-3 text-center font-bold text-komur">
          {DAVET[davet]} →
        </Link>
      )}

      <div className="sticky top-0 z-30 border-b border-komur/10 bg-krem">
        <div className="mx-auto max-w-6xl">
          <div className="flex gap-2 px-4 pt-3 sm:px-6">
            <input
              type="search"
              value={ara}
              onChange={(e) => setAra(e.target.value)}
              placeholder={T.ara[dil]}
              aria-label={T.ara[dil]}
              className="h-11 min-w-0 flex-1 rounded-full border border-komur/20 bg-white px-4 text-base outline-offset-2"
            />
            <button
              type="button"
              onClick={() => alerjiRef.current?.showModal()}
              className={`h-11 shrink-0 rounded-full px-4 text-sm font-bold ${secili.length ? "bg-primary text-krem" : "border border-komur/20 bg-white"}`}
            >
              {T.alerjim[dil]}
              {secili.length > 0 && ` (${secili.length})`}
            </button>
          </div>
          <nav ref={seritRef} aria-label={T.bolumler[dil]} className="scrollbar-hide relative flex gap-1 overflow-x-auto px-4 py-2 sm:px-6">
            {bolumler.map((b) => (
              <a
                key={b.id}
                href={`#${b.id}`}
                data-id={b.id}
                aria-current={aktif === b.id ? "true" : undefined}
                className={`flex h-11 shrink-0 items-center rounded-full px-4 font-bold ${aktif === b.id ? "bg-komur text-krem" : "text-komur"}`}
              >
                {b.ad[dil]}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={() => oneriRef.current?.showModal()} className="min-h-11 rounded-full bg-hardal px-3.5 text-sm font-bold sm:text-base">
            {T.kisi[dil]}
          </button>
          {(["sevilen", "acili"] as const).map((x) => (
            <button
              key={x}
              type="button"
              aria-pressed={suzgec === x}
              onClick={() => setSuzgec((o) => (o === x ? null : x))}
              className={`flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 text-sm font-bold sm:text-base ${suzgec === x ? "border-primary bg-primary text-krem" : "border-komur/20 bg-white"}`}
            >
              {x === "acili" && <Biber />}
              {T[x][dil]}
            </button>
          ))}
        </div>
        {secili.length > 0 && <p className="mt-5 rounded-2xl bg-white p-4 font-bold">{T.soyleyin[dil]}</p>}
        {!bolumler.length && <p className="py-20 text-center text-lg">{T.sonucYok[dil]}</p>}

        {bolumler.map((b) => (
          <section key={b.id} id={b.id} className="scroll-mt-32 pt-10">
            <h2 className="text-3xl sm:text-4xl">{b.ad[dil]}</h2>
            <p className="mt-2 max-w-2xl text-komur/80">{b.aciklama[dil]}</p>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {b.urunler.map((u) => {
                const d = durum(u);
                return (
                  <li key={u.id}>
                    <button
                      type="button"
                      onClick={() => ac(u, b)}
                      className="flex h-full w-full items-center gap-4 rounded-3xl bg-white p-3 text-left transition-shadow hover:shadow-md"
                    >
                      <span className="flex h-26 w-30 shrink-0 items-center justify-center sm:h-30 sm:w-38">
                        <Image
                          src={`/images/menu/${u.gorsel}.webp`}
                          alt=""
                          width={300}
                          height={240}
                          className={`max-h-full w-auto object-contain ${d.icerir.length ? "opacity-40" : ""}`}
                        />
                      </span>
                      <span className="min-w-0 flex-1 py-1">
                        {u.sevilen && <span className="mb-1.5 inline-block rounded-md bg-hardal px-2 py-0.5 text-xs font-bold">{T.sevilen[dil]}</span>}
                        <span className="baslik block text-lg leading-tight text-primary">
                          {u.ad[dil]}
                          {u.acili && <Biber etiket={T.acili[dil]} />}
                        </span>
                        {u.metin[dil] && <span className="mt-1 line-clamp-2 text-sm leading-snug text-komur/80">{u.metin[dil]}</span>}
                        <Fiyat urun={u} dil={dil} />
                        {d.icerir.length > 0 && (
                          <span className="mt-2 block text-sm font-bold text-primary">
                            {T.icerir[dil]}: {d.icerir.join(", ")}
                          </span>
                        )}
                        {d.iz.length > 0 && (
                          <span className="mt-1 block text-sm font-bold">
                            {T.iz[dil]}: {d.iz.join(", ")}
                          </span>
                        )}
                        {d.sor && <span className="mt-1 block text-sm font-bold">{T.sor[dil]}</span>}
                        {secili.length > 0 && b.sosEkle && !d.icerir.length && <span className="mt-1 block text-sm">{T.sosDikkat[dil]}</span>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {b.dipnot && <p className="mt-3 text-sm text-komur/80">{b.dipnot[dil]}</p>}
          </section>
        ))}

        <div className="mt-14 rounded-3xl bg-primary p-6 text-krem sm:p-8">
          <h2 className="text-2xl">{T.listeBaslik[dil]}</h2>
          <p className="mt-2">{T.soyleyin[dil]}</p>
          <Link href={yol("alerjen", dil)} className="mt-5 inline-flex min-h-12 items-center rounded-full bg-krem px-6 py-3 font-bold text-komur">
            {T.tumListe[dil]}
          </Link>
        </div>
      </main>

      <dialog ref={alerjiRef} onClick={disariTikla} aria-labelledby="alerji-baslik" className="pencere">
        <div className="p-6">
          <h2 id="alerji-baslik" className="text-2xl">{T.alerjiSec[dil]}</h2>
          <p className="mt-2 text-komur/80">{T.alerjiAciklama[dil]}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {GRUPLAR.map((g) => {
              const s = secili.includes(g.id);
              return (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={s}
                  onClick={() => setSecili((o) => (o.includes(g.id) ? o.filter((x) => x !== g.id) : [...o, g.id]))}
                  className={`min-h-11 rounded-full border px-4 font-bold ${s ? "border-primary bg-primary text-krem" : "border-komur/20 bg-white"}`}
                >
                  {g.ad[dil]}
                </button>
              );
            })}
          </div>
          <p className="mt-5 font-bold">{T.soyleyin[dil]}</p>
          <div className="mt-6 flex gap-2">
            <button type="button" onClick={() => alerjiRef.current?.close()} className="min-h-12 flex-1 rounded-full bg-komur px-5 font-bold text-krem">
              {T.goster[dil]}
            </button>
            <button type="button" onClick={() => setSecili([])} className="min-h-12 rounded-full border border-komur/20 px-5 font-bold">
              {T.temizle[dil]}
            </button>
          </div>
        </div>
      </dialog>

      <dialog ref={oneriRef} onClick={disariTikla} aria-labelledby="oneri-baslik" className="pencere">
        <Oneri dil={dil} secili={secili} kapat={() => oneriRef.current?.close()} />
      </dialog>

      <dialog ref={detayRef} onClick={disariTikla} aria-labelledby="urun-baslik" className="pencere">
        {detay && (
          <div className="p-6">
            <Image
              key={detay.urun.gorsel}
              src={`/images/menu/${detay.urun.gorsel}.webp`}
              alt={detay.urun.ad[dil]}
              width={900}
              height={700}
              sizes="(max-width: 640px) 90vw, 500px"
              className="mx-auto h-auto max-h-64 w-auto max-w-full object-contain"
            />
            <h2 id="urun-baslik" className="mt-5 text-2xl text-primary">{detay.urun.ad[dil]}</h2>
            <Fiyat urun={detay.urun} dil={dil} buyuk />
            <p className="mt-2">{detay.urun.metin[dil]}</p>

            {detay.urun.paketli ? (
              <p className="mt-5">{T.paketli[dil]}</p>
            ) : (
              <>
                {detay.urun.icindekiler && (
                  <>
                    <h3 className="mt-6 text-lg">{T.icindekiler[dil]}</h3>
                    <p className="mt-1 leading-relaxed"><Icindekiler metin={detay.urun.icindekiler[dil]} /></p>
                  </>
                )}
                {detay.bolum.icerikNot && !detay.urun.secmeli && <p className="mt-2 leading-relaxed">{detay.bolum.icerikNot[dil]}</p>}
                <h3 className="mt-6 text-lg">{T.alerjenler[dil]}</h3>
                <p className="mt-1 font-bold text-primary">
                  {detay.urun.alerjen.length ? detay.urun.alerjen.map((a) => menu.alerjenler[a][dil]).join(", ") : T.yok[dil]}
                </p>
                {detay.urun.iz.length > 0 && (
                  <p className="mt-2">
                    {T.iz[dil]}: {detay.urun.iz.map((a) => menu.alerjenler[a][dil]).join(", ")}
                  </p>
                )}
                {detay.urun.uyari.map((x) => <p key={x.tr} className="mt-2 font-bold">{x[dil]}</p>)}
                {detay.urun.secmeli && <p className="mt-2">{T.secmeli[dil]}</p>}
                {detay.bolum.sosEkle && (detay.urun.secmeli || detay.bolum.id === "rotisserie") && <p className="mt-2">{T.sosEkle[dil]}</p>}
              </>
            )}
            {detay.bolum.id !== "soslar" && (
              <>
                <a href={whatsapp(dil, [`1 × ${detay.urun.ad[dil]}`])} target="_blank" rel="noopener noreferrer" className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-primary px-5 py-3 text-center font-bold text-krem">
                  {T.whatsapp[dil]}
                </a>
                <Link href="/#order" className="mt-1 flex min-h-11 items-center justify-center font-bold underline underline-offset-4">{T.digerSiparis[dil]}</Link>
              </>
            )}
            <button type="button" onClick={() => detayRef.current?.close()} className="mt-3 min-h-12 w-full rounded-full bg-komur px-5 font-bold text-krem">
              {T.kapat[dil]}
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}

function Fiyat({ urun, dil, buyuk }: { urun: Urun; dil: Dil; buyuk?: boolean }) {
  const sinif = `baslik ${buyuk ? "text-2xl" : "text-lg"}`;
  if (urun.secenek)
    return (
      <span className="mt-2 flex flex-wrap gap-x-4">
        {urun.secenek.map((s) => (
          <span key={s.fiyat}>{s.ad[dil]} <span className={sinif}>{s.fiyat} ₺</span></span>
        ))}
      </span>
    );
  return urun.fiyat ? <span className={`mt-2 block ${sinif}`}>{urun.fiyat} ₺</span> : null;
}

function Biber({ etiket }: { etiket?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" role={etiket ? "img" : undefined} aria-label={etiket} aria-hidden={etiket ? undefined : true} className={`inline-block h-5 w-5 ${etiket ? "ml-1.5 align-[-3px]" : ""}`}>
      <path d="M14 13c-6 3-8 14-2 24 3 5 8 8 14 9-3-4-4-8-4-13 0-8 0-15-3-18-1-2-3-3-5-2zM16 13c0-4 2-7 6-8" />
    </svg>
  );
}
