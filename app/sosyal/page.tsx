import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SLOGAN } from "@/lib/menu";
import { sosyal } from "@/lib/sosyal";

export const metadata: Metadata = {
  title: "Sosyal medya",
  description: "Bird Roti'nin sosyal medya hesapları.",
  alternates: { canonical: "/sosyal" },
};

export default function Sosyal() {
  return (
    <main className="flex min-h-dvh flex-col items-center bg-primary px-6 py-12 text-krem">
      <Link href="/" aria-label="Bird Roti, ana sayfa">
        <Image src="/logos/bird-roti-ana-koyu-zemin.svg" alt="Bird Roti" width={240} height={120} priority unoptimized className="h-28 w-auto" />
      </Link>
      <h1 className="mt-10 text-center text-4xl">Bizi takip edin</h1>
      <p className="mt-3 text-center font-bold">
        <span lang="en">Follow us</span> · <span lang="ru">Подписывайтесь</span>
      </p>
      <ul className="mt-8 grid w-full max-w-md gap-3">
        {sosyal.map((x) => (
          <li key={x.ad}>
            <a href={x.href} target="_blank" rel="noopener noreferrer" className="flex min-h-18 items-center justify-between gap-4 rounded-3xl bg-krem px-6 py-3 text-komur transition hover:bg-white">
              <span className="baslik text-xl text-primary">{x.ad}</span>
              <span className="text-right">{x.hesap}</span>
            </a>
          </li>
        ))}
      </ul>
      <Link href="/menu" className="mt-6 inline-flex min-h-12 items-center rounded-full border border-krem px-7 font-bold">Menü · Menu · Меню</Link>
      <p lang="en" className="mt-auto pt-12 font-bold">{SLOGAN}</p>
    </main>
  );
}
