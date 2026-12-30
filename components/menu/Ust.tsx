import Image from "next/image";
import Link from "next/link";
import { DILLER, T, yol, type Dil } from "@/lib/menu";

const AD: Record<Dil, string> = { tr: "Türkçe", en: "English", ru: "Русский" };

export default function Ust({ dil, sayfa }: { dil: Dil; sayfa: "menu" | "alerjen" }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
      <Link href={sayfa === "menu" ? "/" : yol("menu", dil)} aria-label={sayfa === "menu" ? `Bird Roti, ${T.siteye[dil]}` : T.menuyeDon[dil]}>
        <Image src="/logos/bird-roti-yatay-koyu-zemin.svg" alt="Bird Roti" width={150} height={30} priority unoptimized className="h-7 w-auto sm:h-8" />
      </Link>
      <nav aria-label={T.dil[dil]} className="flex rounded-full bg-black/20 p-1">
        {DILLER.map((d) => (
          <Link
            key={d}
            href={yol(sayfa, d)}
            hrefLang={d}
            lang={d}
            aria-label={AD[d]}
            aria-current={d === dil ? "page" : undefined}
            className={`flex h-10 min-w-11 items-center justify-center rounded-full px-3 text-sm font-bold uppercase ${d === dil ? "bg-krem text-komur" : "text-krem"}`}
          >
            {d}
          </Link>
        ))}
      </nav>
    </div>
  );
}
