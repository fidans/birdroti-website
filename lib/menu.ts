import veri from "@/data/menu.json";

export const DILLER = ["tr", "en", "ru"] as const;
export type Dil = (typeof DILLER)[number];
export type Metin = Record<Dil, string>;

export type Bilgi = {
  ad: Metin;
  icindekiler?: Metin;
  alerjen: string[];
  iz: string[];
  uyari: Metin[];
};

export type Urun = Bilgi & {
  id: string;
  metin: Metin;
  fiyat: number | null;
  gorsel: string;
  secenek?: { ad: Metin; fiyat: number }[];
  /** Müşteri içinden ürün seçer; alerjenler bütün seçenekleri kapsar */
  secmeli?: boolean;
  acili?: boolean;
  sevilen?: boolean;
  /** Bilgisi kendi ambalajında olan içecek */
  paketli?: boolean;
};

export type Bolum = {
  id: string;
  ad: Metin;
  aciklama: Metin;
  dipnot?: Metin;
  /** Yanında gelenler ve sos seçimi: içerik listesinde gösterilir */
  icerikNot?: Metin;
  /** Seçilen sosların alerjenleri ayrıca eklenir */
  sosEkle: boolean;
  urunler: Urun[];
};

export const menu = veri as unknown as {
  guncelleme: string;
  alerjenler: Record<string, Metin>;
  bolumler: Bolum[];
  malzemeler: { ad: Metin; urunler: Bilgi[] }[];
};

/** Müşterinin seçebildiği alerjen grupları */
export const GRUPLAR: { id: string; ad: Metin; icerir: string[] }[] = [
  { id: "gluten", ad: { tr: "Gluten", en: "Gluten", ru: "Глютен" }, icerir: ["bugday", "gluten"] },
  ...["sut", "yumurta", "hardal", "kereviz", "susam", "soya", "sulfit", "balik", "yerfistigi"].map((id) => ({
    id,
    ad: menu.alerjenler[id],
    icerir: [id],
  })),
  {
    id: "kabuklu",
    ad: { tr: "Sert kabuklu yemişler", en: "Nuts", ru: "Орехи" },
    icerir: ["findik", "ceviz", "antepfistigi", "badem", "camfistigi"],
  },
];

export const T = {
  menu: { tr: "Menü", en: "Menu", ru: "Меню" },
  slogan: { tr: "Çevirmesi de çıtırı da burada", en: "Rotisserie or crispy, it's all here", ru: "И на вертеле, и хрустящая: всё здесь" },
  acili: { tr: "Acılı", en: "Spicy", ru: "Острое" },
  sevilen: { tr: "Çok sevilen", en: "Favourite", ru: "Любимое" },
  kisi: { tr: "Ne söylesek?", en: "Help me choose", ru: "Помочь выбрать" },
  kacKisi: { tr: "Kaç kişisiniz?", en: "How many of you?", ru: "Сколько вас?" },
  neTarz: { tr: "Canınız ne çekiyor?", en: "What are you in the mood for?", ru: "Чего вам хочется?" },
  azalt: { tr: "Azalt", en: "Fewer", ru: "Меньше" },
  artir: { tr: "Artır", en: "More", ru: "Больше" },
  toplam: { tr: "Toplam", en: "Total", ru: "Итого" },
  oneriNot: {
    tr: "Kişi başı bir ana ürün hesapladık. Kova Menü 8'li, 2 kişiliktir. Sosları ve çeşitleri siz seçersiniz.",
    en: "We counted one main per person. The 8-piece Bucket Meal is for 2. You choose the sauces and varieties.",
    ru: "Мы считали по одному основному блюду на человека. Комбо-ведро на 8 шт. рассчитано на двоих. Соусы и варианты выбираете вы.",
  },
  oneriAlerji: {
    tr: "Seçtiğiniz alerjeni içeren veya izini taşıyabilen ürünler öneriye alınmadı.",
    en: "Items that contain your allergens, or may contain traces, are left out.",
    ru: "Блюда с выбранными аллергенами или их возможными следами не предлагаются.",
  },
  oneriYok: {
    tr: "Bu seçimle önerebileceğimiz ürün kalmadı. Lütfen ekibimize sorun.",
    en: "Nothing left to suggest with this choice. Please ask our team.",
    ru: "С таким выбором нам нечего предложить. Пожалуйста, спросите нас.",
  },
  whatsapp: { tr: "WhatsApp'tan paket sipariş ver", en: "Order takeaway on WhatsApp", ru: "Заказать навынос в WhatsApp" },
  digerSiparis: { tr: "Diğer sipariş yolları", en: "Other ways to order", ru: "Другие способы заказа" },
  siparisMesaj: { tr: "Merhaba Bird Roti, sipariş vermek istiyorum:", en: "Hello Bird Roti, I would like to order:", ru: "Здравствуйте, Bird Roti! Хочу заказать:" },
  ara: { tr: "Menüde ara", en: "Search the menu", ru: "Поиск" },
  alerjim: { tr: "Alerjim var", en: "I have an allergy", ru: "У меня аллергия" },
  alerjiSec: { tr: "Neye alerjiniz var?", en: "What are you allergic to?", ru: "На что у вас аллергия?" },
  alerjiAciklama: {
    tr: "Seçtiğiniz alerjeni içeren ürünleri menüde işaretleriz.",
    en: "We will mark the items that contain the allergens you choose.",
    ru: "Мы отметим блюда, содержащие выбранные аллергены.",
  },
  soyleyin: {
    tr: "Alerjiniz varsa sipariş vermeden önce lütfen ekibimize söyleyin.",
    en: "If you have an allergy, please tell our team before you order.",
    ru: "Если у вас аллергия, пожалуйста, сообщите нам до заказа.",
  },
  temizle: { tr: "Temizle", en: "Clear", ru: "Сбросить" },
  goster: { tr: "Menüyü göster", en: "Show the menu", ru: "Показать меню" },
  kapat: { tr: "Kapat", en: "Close", ru: "Закрыть" },
  icerir: { tr: "İçerir", en: "Contains", ru: "Содержит" },
  iz: { tr: "İz içerebilir", en: "May contain traces", ru: "Возможны следы" },
  sor: { tr: "Ekibimize sorun", en: "Please ask our team", ru: "Спросите нас" },
  sosDikkat: { tr: "Sos ve yan ürün seçiminize dikkat edin", en: "Check your sauces and sides too", ru: "Проверьте соусы и гарниры" },
  icindekiler: { tr: "İçindekiler", en: "Ingredients", ru: "Состав" },
  alerjenler: { tr: "Alerjenler", en: "Allergens", ru: "Аллергены" },
  yok: {
    tr: "Etiket ve tariflerde bildirilen alerjen yok.",
    en: "No allergens declared in our recipes or on the labels.",
    ru: "В рецептах и на этикетках аллергены не указаны.",
  },
  sosEkle: {
    tr: "Seçtiğiniz sosların ve yan ürünlerin alerjenleri buna eklenir.",
    en: "The allergens of the sauces and sides you choose are in addition.",
    ru: "Аллергены выбранных соусов и гарниров добавляются.",
  },
  secmeli: {
    tr: "Bu liste, seçebileceğiniz bütün ürünlerin alerjenlerini kapsar. Ayrıntı için ürünün kendisine bakın.",
    en: "This covers the allergens of every item you can choose. See the item itself for details.",
    ru: "Здесь указаны аллергены всех блюд на выбор. Подробности смотрите у самого блюда.",
  },
  paketli: {
    tr: "Paketli üründür, ayrıntılı bilgi ambalajındadır.",
    en: "Packaged product. Full details are on the packaging.",
    ru: "Продукт в упаковке. Подробности указаны на упаковке.",
  },
  tumListe: { tr: "Bütün içerik ve alerjen listesi", en: "Full list of ingredients and allergens", ru: "Полный список состава и аллергенов" },
  listeBaslik: { tr: "İçerik ve alerjen bilgileri", en: "Ingredients and allergens", ru: "Состав и аллергены" },
  pdf: { tr: "PDF olarak aç", en: "Open as PDF", ru: "Открыть PDF" },
  guncelleme: { tr: "Güncelleme", en: "Updated", ru: "Обновлено" },
  koyu: { tr: "Alerjenler koyu yazılmıştır.", en: "Allergens are in bold.", ru: "Аллергены выделены жирным шрифтом." },
  sonucYok: { tr: "Bu aramada ürün bulunamadı.", en: "Nothing matched your search.", ru: "Ничего не найдено." },
  siteye: { tr: "Ana sayfa", en: "Home page", ru: "Главная" },
  menuyeDon: { tr: "Menüye dön", en: "Back to the menu", ru: "Назад к меню" },
  dil: { tr: "Dil", en: "Language", ru: "Язык" },
  bolumler: { tr: "Menü bölümleri", en: "Menu sections", ru: "Разделы меню" },
} satisfies Record<string, Metin>;

export const yol = (sayfa: "menu" | "alerjen", dil: Dil) => `/${sayfa}${dil === "tr" ? "" : `/${dil}`}`;

export function dilBul(parca?: string[]): Dil | null {
  if (!parca?.length) return "tr";
  if (parca.length === 1 && (parca[0] === "en" || parca[0] === "ru")) return parca[0];
  return null;
}

/** Google için dil eşleri */
export const diller = (sayfa: "menu" | "alerjen") => ({
  tr: yol(sayfa, "tr"),
  en: yol(sayfa, "en"),
  ru: yol(sayfa, "ru"),
});

export const SLOGAN = "Taste it. Love it. Bird it.";

export const whatsapp = (dil: Dil, satirlar: string[]) =>
  `https://wa.me/905559772120?text=${encodeURIComponent([T.siparisMesaj[dil], ...satirlar].join("\n"))}`;

/** Seçilen alerjen gruplarına göre ürünün durumu */
export function alerjenDurumu(u: Urun, secili: string[]) {
  const g = GRUPLAR.filter((x) => secili.includes(x.id));
  const icerir = g.filter((x) => x.icerir.some((a) => u.alerjen.includes(a)));
  const iz = g.filter((x) => !icerir.includes(x) && x.icerir.some((a) => u.iz.includes(a)));
  // Köri baharatının etiketi görülmedi: hardal ve kereviz için ekibe yönlendirilir
  const sor = u.uyari.length > 0 && g.some((x) => ["hardal", "kereviz"].includes(x.id) && !icerir.includes(x));
  return { icerir, iz, sor };
}

export type Tarz = "karisik" | "cevirme" | "citir";

export const TARZLAR: { id: Tarz; ad: Metin; urunler: string[] }[] = [
  {
    id: "karisik",
    ad: { tr: "Karışık", en: "A bit of both", ru: "Всего понемногу" },
    urunler: ["otlu-roti", "roti-wrap", "tenders-4lu", "citir-burger", "asian-bowl", "korili-trio", "vegan-bowl"],
  },
  {
    id: "cevirme",
    ad: { tr: "Çevirme", en: "Rotisserie", ru: "Курица гриль" },
    urunler: ["otlu-roti", "roti-wrap", "klasik-roti", "roti-burger", "balli-hardalli-roti", "roti-bowl"],
  },
  {
    id: "citir",
    ad: { tr: "Çıtır", en: "Crispy", ru: "Хрустящая" },
    urunler: ["kova-menu", "citir-wrap", "tenders-4lu", "burger-mix", "asian-bowl", "sezar-bowl"],
  },
];

const tumUrunler = menu.bolumler.flatMap((b) => b.urunler);

/** Kişi başı bir ana ürün. Kova Menü 8'li iki kişi sayılır. */
export function oner(kisi: number, tarz: Tarz, secili: string[]) {
  const adaylar = TARZLAR.find((t) => t.id === tarz)!
    .urunler.map((id) => tumUrunler.find((u) => u.id === id)!)
    .filter((u) => {
      const d = alerjenDurumu(u, secili);
      return !d.icerir.length && !d.iz.length && !d.sor;
    });
  const sonuc = new Map<string, { urun: Urun; adet: number; fiyat: number; not?: Metin }>();
  if (!adaylar.some((u) => !u.secenek) && !(adaylar.length && kisi % 2 === 0)) return [];
  let kalan = kisi;
  for (let i = 0; kalan > 0; i++) {
    const u = adaylar[i % adaylar.length];
    const s = u.secenek?.at(-1);
    if (s && kalan < 2) continue;
    kalan -= s ? 2 : 1;
    const o = sonuc.get(u.id);
    if (o) o.adet++;
    else sonuc.set(u.id, { urun: u, adet: 1, fiyat: s?.fiyat ?? u.fiyat ?? 0, not: s?.ad });
  }
  return [...sonuc.values()];
}
