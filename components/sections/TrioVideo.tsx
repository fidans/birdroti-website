"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function TrioVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const durdurdu = useRef(false);
  const [oynuyor, setOynuyor] = useState(false);

  // Yalnızca ekrandayken oynar; hareket istemeyenlerde kendiliğinden başlamaz
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const g = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
      else if (!durdurdu.current) v.play().catch(() => {});
    }, { threshold: 0.35 });
    g.observe(v);
    return () => g.disconnect();
  }, []);

  const degistir = () => {
    const v = ref.current;
    if (!v) return;
    durdurdu.current = !v.paused;
    if (v.paused) v.play();
    else v.pause();
  };

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1100px] items-center gap-10 px-6 lg:grid-cols-[380px_1fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-[380px]">
          <video ref={ref} src="/video/trio.mp4" poster="/video/trio.jpg" muted loop playsInline preload="none" onPlay={() => setOynuyor(true)} onPause={() => setOynuyor(false)} aria-label="Kremalı Mantarlı Trio tabağının hazırlanışı" className="aspect-[9/16] w-full rounded-[28px] object-cover" />
          <button type="button" onClick={degistir} className="absolute bottom-4 right-4 min-h-11 rounded-full bg-komur px-5 font-bold text-krem">
            {oynuyor ? "Durdur" : "Oynat"}
          </button>
        </div>
        <div>
          <h2 className="text-4xl sm:text-6xl">Tavuk, makarna, salata. Tek tabakta.</h2>
          <p className="mt-5 max-w-lg text-lg leading-8">230 g soslu tavuk, 200 g kremalı makarna ve 150 g mevsim salatası. Yedi sostan birini seçin.</p>
          <Link href="/menu#trio" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-primary px-7 font-bold text-krem transition hover:bg-secondary">Trio çeşitlerini gör</Link>
        </div>
      </div>
    </section>
  );
}
