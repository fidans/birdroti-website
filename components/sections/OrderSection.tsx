import Link from "next/link";

const kanallar = [
  {
    ad: "WhatsApp",
    metin: "Yazın, siparişinizi birlikte oluşturalım.",
    href: "https://wa.me/905559772120?text=Merhaba%20Bird%20Roti%2C%20sipari%C5%9F%20vermek%20istiyorum.",
  },
  { ad: "Yemeksepeti", metin: "Yemeksepeti'nde Bird Roti", href: "https://www.yemeksepeti.com/restaurant/nxv9/bird-roti" },
  { ad: "Migros Yemek", metin: "Migros Yemek'te Bird Roti", href: "https://www.migros.com.tr/yemek/bird-roti-alanya-saray-mah-st-361ac" },
  { ad: "Trendyol Go", metin: "Trendyol Go'da Bird Roti", href: "https://tgoyemek.com/restoranlar/463851" },
];

export default function OrderSection() {
  return (
    <section id="order" className="scroll-mt-20 bg-primary py-16 text-krem lg:py-24">
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        <h2 className="text-4xl sm:text-6xl">Siparişinizi nasıl vermek istersiniz?</h2>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {kanallar.map((k) => (
            <a
              key={k.ad}
              href={k.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[24px] bg-krem p-6 text-komur transition hover:bg-white"
            >
              <h3 className="text-2xl text-primary">{k.ad}</h3>
              <p className="mt-2">{k.metin}</p>
              <p className="mt-5 font-bold">Sipariş ver →</p>
            </a>
          ))}
        </div>
        <p className="mt-8 leading-7">
          Alerjiniz varsa sipariş vermeden önce{" "}
          <Link href="/alerjen" className="font-bold underline underline-offset-4">
            içerik ve alerjen bilgilerine
          </Link>{" "}
          bakın ve bize yazın.
        </p>
      </div>
    </section>
  );
}
