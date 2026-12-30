import Image from "next/image";

const paymentCards = [
  {
    name: "Multinet",
    image: "/images/payment/multinet.png",
  },
  {
    name: "Pluxee",
    image: "/images/payment/pluxee.png",
  },
  {
    name: "Setcard",
    image: "/images/payment/setcard.png",
  },
  {
    name: "Metropol",
    image: "/images/payment/metropol.png",
  },
  {
    name: "Edenred",
    image: "/images/payment/edenred.png",
  },
];

const otherPayments = ["Kredi kartı", "Nakit"];

export default function PaymentSection() {
  return (
    <section id="payment" className="bg-krem py-16 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">

        <div className="mb-10">

          <h2 className="text-4xl sm:text-6xl">
            Dilediğiniz gibi ödeyin
          </h2>

          <p className="mt-4 max-w-2xl text-lg text-komur/80">
            Bird Roti Alanya&apos;da yemek kartları, kredi kartı ve nakit ödeme
            seçeneklerini kullanabilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {paymentCards.map((payment) => (
            <div
              key={payment.name}
              className="flex h-[120px] items-center justify-center rounded-[24px] bg-white p-6"
            >
              <Image
                src={payment.image}
                alt={`${payment.name} ödeme yöntemi`}
                width={220}
                height={100}
                className="max-h-[80px] w-auto object-contain"
              />
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4">
          {otherPayments.map((ad) => (
            <div key={ad} className="baslik flex min-h-20 items-center justify-center rounded-[24px] bg-white px-6 text-lg">
              {ad}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
