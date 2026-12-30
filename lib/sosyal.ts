import veri from "@/data/sosyal.json";

/** Adresi boş olan hesaplar gösterilmez; data/sosyal.json dosyasına yazılınca kendiliğinden çıkar */
export const sosyal = veri.filter((x) => x.href);
