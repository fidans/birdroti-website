/** Verideki **koyu** işaretlerini kalın yazıya çevirir */
export default function Icindekiler({ metin }: { metin: string }) {
  return metin.split("**").map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : p));
}
