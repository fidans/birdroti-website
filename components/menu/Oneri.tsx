"use client";

import Image from "next/image";
import { useState } from "react";
import { T, TARZLAR, oner, whatsapp, type Dil, type Tarz } from "@/lib/menu";

/** Kişi sayısına ve isteğe göre menü önerir */
export default function Oneri({ dil, secili, kapat }: { dil: Dil; secili: string[]; kapat: () => void }) {
  const [kisi, setKisi] = useState(2);
  const [tarz, setTarz] = useState<Tarz>("karisik");
  const liste = oner(kisi, tarz, secili);
  const toplam = liste.reduce((t, x) => t + x.adet * x.fiyat, 0);
  const ad = (x: (typeof liste)[number]) => x.urun.ad[dil] + (x.not ? ` (${x.not[dil]})` : "");
  const dugme = "flex h-12 w-12 items-center justify-center rounded-full border border-komur/20 bg-white text-2xl font-bold disabled:opacity-40";

  return (
    <div className="p-6">
      <h2 id="oneri-baslik" className="text-2xl">{T.kacKisi[dil]}</h2>
      <div className="mt-4 flex items-center gap-5">
        <button type="button" aria-label={T.azalt[dil]} disabled={kisi === 1} onClick={() => setKisi((k) => Math.max(1, k - 1))} className={dugme}>−</button>
        <output className="baslik w-10 text-center text-4xl" aria-live="polite">{kisi}</output>
        <button type="button" aria-label={T.artir[dil]} disabled={kisi === 10} onClick={() => setKisi((k) => Math.min(10, k + 1))} className={dugme}>+</button>
      </div>
      <h3 className="mt-6 text-lg">{T.neTarz[dil]}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {TARZLAR.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tarz === t.id}
            onClick={() => setTarz(t.id)}
            className={`min-h-11 rounded-full border px-4 font-bold ${tarz === t.id ? "border-primary bg-primary text-krem" : "border-komur/20 bg-white"}`}
          >
            {t.ad[dil]}
          </button>
        ))}
      </div>

      {liste.length ? (
        <>
          <ul className="mt-6 divide-y divide-komur/10 rounded-3xl bg-white px-4">
            {liste.map((x) => (
              <li key={x.urun.id} className="flex items-center gap-3 py-3">
                <Image src={`/images/menu/${x.urun.gorsel}.webp`} alt="" width={160} height={120} className="h-14 w-20 shrink-0 object-contain" />
                <span className="min-w-0 flex-1 font-bold">{x.adet} × {ad(x)}</span>
                <span className="baslik whitespace-nowrap">{x.adet * x.fiyat} ₺</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-baseline justify-between px-4 text-lg font-bold">
            {T.toplam[dil]} <span className="baslik text-2xl text-primary">{toplam} ₺</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-komur/80">{T.oneriNot[dil]}</p>
          {secili.length > 0 && <p className="mt-2 text-sm font-bold">{T.oneriAlerji[dil]} {T.sosDikkat[dil]}. {T.soyleyin[dil]}</p>}
          <a href={whatsapp(dil, liste.map((x) => `${x.adet} × ${ad(x)}`))} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-primary px-5 py-3 text-center font-bold text-krem">
            {T.whatsapp[dil]}
          </a>
        </>
      ) : (
        <p className="mt-6 font-bold">{T.oneriYok[dil]}</p>
      )}
      <button type="button" onClick={kapat} className="mt-3 min-h-12 w-full rounded-full border border-komur/20 px-5 font-bold">{T.kapat[dil]}</button>
    </div>
  );
}
