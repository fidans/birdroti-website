const HARITA = "https://maps.app.goo.gl/9UY4PAoMbxwncSxS9";

export default function BranchesSection() {
  return (
    <section id="branches" className="scroll-mt-20 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        <h2 className="text-4xl sm:text-6xl">Bird Roti nerede?</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <article className="rounded-[28px] bg-primary p-8 text-krem sm:p-10">
            <h3 className="text-4xl sm:text-5xl">Alanya</h3>
            <p className="mt-4 text-lg">Saray, Yunus Emre Cd. 32 D, 07400 Alanya/Antalya</p>
            <p className="mt-1 text-lg font-bold">Her gün 10:00-23:00</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={HARITA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-krem px-7 font-bold text-komur transition hover:bg-white">
                Yol tarifi al
              </a>
              <a href="tel:+905559772120" className="inline-flex min-h-12 items-center rounded-full border border-krem px-7 font-bold transition hover:bg-secondary">
                +90 555 977 21 20
              </a>
            </div>
          </article>
          <article className="rounded-[28px] bg-krem p-8 sm:p-10">
            <h3 className="text-4xl sm:text-5xl">Pendik</h3>
            <p className="mt-4 text-lg">İstanbul&apos;daki ilk restoranımızı hazırlıyoruz. Çok yakında.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
