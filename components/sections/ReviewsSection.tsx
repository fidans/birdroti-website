import yorumlar from "@/data/yorumlar.json";

export default function ReviewsSection() {
  const puan = yorumlar.puan.toLocaleString("tr-TR");
  return (
    <section id="reviews" className="scroll-mt-20 py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1380px] gap-10 px-6 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-20 lg:px-10">
        <div>
          <p className="baslik text-8xl text-primary sm:text-9xl">{puan}</p>
          <p className="mt-3 text-lg font-bold">Google puanı, {yorumlar.sayi} yorum</p>
          <p className="mt-1 text-sm text-komur/75">{yorumlar.tarih} tarihinde</p>
        </div>
        <div>
          <h2 className="text-2xl">Misafirlerimiz ne diyor?</h2>
          {yorumlar.alintilar.map((y) => (
            <figure key={y.metin} className="mt-5">
              <blockquote className="baslik text-4xl sm:text-5xl">“{y.metin}”</blockquote>
              <figcaption className="mt-4 text-lg">{y.ad}, Google yorumu</figcaption>
            </figure>
          ))}
          <div className="mt-8 flex flex-wrap gap-3 font-bold">
            <a href={yorumlar.oku} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-primary px-7 text-krem transition hover:bg-secondary">Bütün yorumları oku</a>
            <a href={yorumlar.yaz} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-komur/25 px-7 transition hover:bg-white">Siz de yazın</a>
          </div>
        </div>
      </div>
    </section>
  );
}
