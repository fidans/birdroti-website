import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BranchesSection from "@/components/sections/BranchesSection";
import FranchiseSection from "@/components/sections/FranchiseSection";
import OrderSection from "@/components/sections/OrderSection";
import PaymentSection from "@/components/sections/PaymentSection";
import QualitySection from "@/components/sections/QualitySection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import TrioVideo from "@/components/sections/TrioVideo";
import { menu } from "@/lib/menu";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// "Çok sevilen" işareti ve fiyatlar menü verisinden gelir
const sevilenler = menu.bolumler.flatMap((b) => b.urunler.filter((u) => u.sevilen).map((u) => ({ ...u, bolum: b.id })));

const urunler = [
  { ad: "Menüler", bolum: "menuler", gorsel: "burger-mix" },
  { ad: "Sandviç", bolum: "sandvic", gorsel: "sezar-sandvic" },
  { ad: "Yan ürünler", bolum: "yan-urunler", gorsel: "patates" },
  { ad: "Soslar", bolum: "soslar", gorsel: "sos-balli-hardal" },
];

const isletme = {
  "@context": "https://schema.org",
  "@type": "FastFoodRestaurant",
  name: "Bird Roti",
  url: "https://www.birdroti.com",
  image: "https://www.birdroti.com/images/paylasim.jpg",
  telephone: "+905559772120",
  servesCuisine: "Tavuk",
  hasMenu: "https://www.birdroti.com/menu",
  address: { "@type": "PostalAddress", streetAddress: "Saray, Yunus Emre Cd. 32 D", postalCode: "07400", addressLocality: "Alanya", addressRegion: "Antalya", addressCountry: "TR" },
  openingHours: "Mo-Su 10:00-23:00",
};

const baglantilar = [
  ["/menu", "Menü"],
  ["#restaurant", "Restoran"],
  ["#branches", "Şubeler"],
  ["#franchise", "Franchise"],
  ["#contact", "İletişim"],
];

const altBaglanti = "inline-block py-1.5 text-krem/80 transition hover:text-krem";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(isletme) }} />
      <header className="sticky top-0 z-50 border-b border-komur/10 bg-krem">
        <div className="mx-auto flex h-18 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <a href="#top" aria-label="Bird Roti, sayfa başı">
            <Image src="/logos/bird-roti-yatay-acik-zemin.svg" alt="Bird Roti" width={180} height={36} priority unoptimized className="h-6 w-auto sm:h-9" />
          </a>
          <nav className="hidden items-center gap-8 font-bold lg:flex">
            {baglantilar.map(([href, ad]) => (
              <Link key={ad} href={href} className="transition hover:text-primary">{ad}</Link>
            ))}
          </nav>
          <div className="flex gap-2 text-sm font-bold sm:text-base">
            <Link href="/menu" className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-komur/25 px-4 lg:hidden">Menü</Link>
            <a href="#order" className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-primary px-4 text-krem transition hover:bg-secondary sm:px-6">Sipariş ver</a>
          </div>
        </div>
      </header>

      <main className="overflow-x-clip">
        <section id="top" className="scroll-mt-20 bg-primary text-krem">
          <div className="mx-auto grid max-w-[1380px] items-center gap-8 px-6 py-12 sm:py-16 lg:grid-cols-[1fr_1.25fr] lg:px-10 lg:py-20">
            <div>
              <h1 lang="en" className="text-5xl sm:text-7xl xl:text-[5.5rem]">Taste it.<br />Love it.<br />Bird it.</h1>
              <p className="mt-6 text-xl font-bold">Çevirmesi de çıtırı da burada.</p>
              <p className="mt-2 max-w-md text-lg leading-8">Yavaş yavaş çevrilen yarım tavuk, çıtır burger, wrap ve bowl. Alanya&apos;da.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/menu" className="inline-flex min-h-13 items-center rounded-full bg-krem px-7 font-bold text-komur transition hover:bg-white">Menüyü ve fiyatları gör</Link>
                <a href="#branches" className="inline-flex min-h-13 items-center rounded-full border border-krem px-7 font-bold transition hover:bg-secondary">Yol tarifi</a>
              </div>
            </div>
            <Image
              src="/images/otlu-roti-buyuk.webp"
              alt="Otlu Roti: yarım çevirme tavuk, patates kızartması, lavaş, salatalık salatası ve iki sos"
              width={1394}
              height={818}
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="h-auto w-full drop-shadow-[0_24px_24px_rgba(28,23,22,0.35)]"
            />
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <h2 className="text-4xl sm:text-6xl">En çok sevilenler</h2>
              <Link href="/menu" className="font-bold text-primary underline underline-offset-4">Bütün menü ve fiyatlar</Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sevilenler.map((u) => (
                <Link key={u.id} href={`/menu#${u.bolum}`} className="group rounded-[28px] bg-white p-6">
                  <span className="flex h-52 items-center justify-center">
                    <Image
                      src={`/images/menu/${u.gorsel}.webp`}
                      alt=""
                      width={900}
                      height={700}
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 400px"
                      className="h-auto max-h-full w-auto max-w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                    />
                  </span>
                  <h3 className="mt-5 text-2xl text-primary">{u.ad.tr}</h3>
                  <p className="mt-2 leading-7 text-komur/80">{u.metin.tr}</p>
                  <p className="baslik mt-3 text-lg">{u.fiyat} ₺</p>
                </Link>
              ))}
            </div>
            <h3 className="mt-12 text-2xl">Menüde ayrıca</h3>
            <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {urunler.map((u) => (
                <Link key={u.ad} href={`/menu#${u.bolum}`} className="group rounded-[24px] bg-white p-4">
                  <span className="flex h-28 items-center justify-center sm:h-36">
                    <Image src={`/images/menu/${u.gorsel}.webp`} alt="" width={450} height={350} sizes="(max-width: 1024px) 45vw, 300px" className="h-auto max-h-full w-auto max-w-full object-contain transition duration-300 group-hover:scale-[1.03]" />
                  </span>
                  <h4 className="baslik mt-3 text-center text-lg text-primary">{u.ad}</h4>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ReviewsSection />

        <section id="menu" className="scroll-mt-20 bg-komur py-16 text-krem lg:py-20">
          <div className="mx-auto flex max-w-[1380px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <div>
              <h2 className="text-4xl sm:text-5xl">Menü üç dilde</h2>
              <p className="mt-4 max-w-xl text-lg leading-8 text-krem/85">Her ürünün içindekilerini görün. Alerjiniz varsa seçin, o alerjeni içeren ürünleri işaretleyelim.</p>
            </div>
            <div className="flex flex-wrap gap-3 font-bold">
              <Link href="/menu" className="inline-flex min-h-13 items-center rounded-full bg-hardal px-7 text-komur">Türkçe</Link>
              <Link href="/menu/en" lang="en" className="inline-flex min-h-13 items-center rounded-full bg-krem px-7 text-komur">English</Link>
              <Link href="/menu/ru" lang="ru" className="inline-flex min-h-13 items-center rounded-full bg-krem px-7 text-komur">Русский</Link>
            </div>
          </div>
        </section>

        <TrioVideo />

        <section id="restaurant" className="scroll-mt-20 py-16 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
            <h2 className="text-4xl sm:text-6xl">Mutfağımız açık, tavuk gözünüzün önünde</h2>
            <div className="mt-10 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
              <Image src="/images/restaurant/restaurant-03.jpeg" alt="Bird Roti Alanya: açık mutfak, tavuk çevirme fırını ve kasa" width={1600} height={1200} sizes="(max-width: 1024px) 100vw, 60vw" className="h-72 w-full rounded-[28px] object-cover sm:h-[480px] lg:h-full" />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <Image src="/images/restaurant/restaurant-02.jpeg" alt="Deri oturma grubu ve ışıklı horoz" width={1200} height={900} sizes="(max-width: 1024px) 100vw, 40vw" className="h-64 w-full rounded-[28px] object-cover lg:h-72" />
                <Image src="/images/restaurant/restaurant-04.jpeg" alt="Pencere önünde uzun tezgâh ve yüksek sandalyeler" width={1200} height={900} sizes="(max-width: 1024px) 100vw, 40vw" className="h-64 w-full rounded-[28px] object-cover lg:h-72" />
              </div>
            </div>
          </div>
        </section>

        <OrderSection />
        <BranchesSection />
        <PaymentSection />
        <QualitySection />
        <FranchiseSection />
      </main>

      <footer id="contact" className="scroll-mt-20 bg-komur py-14 text-krem lg:py-20">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <Image src="/logos/bird-roti-yatay-koyu-zemin.svg" alt="Bird Roti" width={200} height={40} unoptimized className="h-9 w-auto" />
              <p className="mt-5 leading-7">Saray, Yunus Emre Cd. 32 D<br />07400 Alanya/Antalya<br />Her gün 10:00-23:00</p>
              <a href="tel:+905559772120" className="baslik mt-4 block text-2xl">+90 555 977 21 20</a>
              <a href="mailto:kurumsal@birdroti.com" className={`mt-2 block ${altBaglanti}`}>kurumsal@birdroti.com</a>
              <a href="mailto:muhasebe@birdroti.com" className={`block ${altBaglanti}`}>muhasebe@birdroti.com</a>
            </div>
            <nav aria-label="Menü">
              <h3 className="text-lg">Menü</h3>
              <ul className="mt-3">
                <li><Link href="/menu" className={altBaglanti}>Türkçe menü</Link></li>
                <li><Link href="/menu/en" lang="en" className={altBaglanti}>English menu</Link></li>
                <li><Link href="/menu/ru" lang="ru" className={altBaglanti}>Меню на русском</Link></li>
                <li><Link href="/alerjen" className={altBaglanti}>İçerik ve alerjenler</Link></li>
              </ul>
            </nav>
            <nav aria-label="Bird Roti">
              <h3 className="text-lg">Bird Roti</h3>
              <ul className="mt-3">
                {[["#order", "Sipariş"], ["#branches", "Şubeler"], ["#payment", "Ödeme"], ["#quality", "Markalar"], ["#franchise", "Franchise"]].map(([href, ad]) => (
                  <li key={ad}><a href={href} className={altBaglanti}>{ad}</a></li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Sosyal medya">
              <h3 className="text-lg">Bizi takip edin</h3>
              <ul className="mt-3">
                <li><a href="https://www.instagram.com/birdrotialanya/" target="_blank" rel="noopener noreferrer" className={altBaglanti}>Instagram</a></li>
                <li><a href="https://www.facebook.com/birdroti.alanya" target="_blank" rel="noopener noreferrer" className={altBaglanti}>Facebook</a></li>
              </ul>
            </nav>
          </div>
          <div className="mt-12 border-t border-krem/20 pt-6 text-sm text-krem/75">
            <p>Bird Roti, Unity Partners Gıda Turizm Ticaret A.Ş. iştirakidir.</p>
            <p className="mt-2">© 2026 Bird Roti. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
