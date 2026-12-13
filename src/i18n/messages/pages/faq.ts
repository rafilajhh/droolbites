import { defineMessages } from "../../config";

/** Store facts the answers quote, read from the store settings and the catalog. */
export type FaqFacts = {
  address: string;
  hours: string;
  opensAt: string;
  /** Switched on in the store settings. */
  delivery: boolean;
  pickup: boolean;
  /** Base delivery fee, e.g. "Rp10.000". */
  deliveryFee: string;
  /** How far the store delivers, in km. */
  deliveryMaxKm: number;
  email: string;
  payments: string;
  /** Every enabled payment method with its brands, e.g. "e-wallets (DANA, OVO or ShopeePay), QRIS or …". */
  paymentsDetail: string;
  counts: { cookies: number; brownieSizes: number; tiramisu: number };
  /** What's on the menu now, as a sentence would list it: "Classic Coffee and Matcha". */
  names: { cookies: string; brownieSizes: string; tiramisu: string };
};

const EN_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const ID_WORDS = ["tanpa", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh"];
const enWord = (n: number) => EN_WORDS[n] ?? String(n);
const idWord = (n: number) => ID_WORDS[n] ?? String(n);
/** "a, b, and c" from the kinds on the menu; an empty one (a category with everything hidden) is left out. */
const joinList = (items: string[], word: string) => {
  const on = items.filter(Boolean);
  return on.length > 2 ? `${on.slice(0, -1).join(", ")}, ${word} ${on.at(-1)}` : on.join(` ${word} `);
};

/** pen: FAQ (ouetk). Only the first answer is drawn; the rest follow how the shop works. */
export const faqMessages = defineMessages({
  en: {
    metaTitle: "FAQ",
    metaDescription:
      "Answers about Droolbites desserts, delivery and store pickup, payment, storage and allergens.",
    eyebrow: "FAQ",
    title: "Questions? We've got answers.",
    contactTitle: "Still hungry for answers?",
    whatsapp: "Chat on WhatsApp",
    picks: {
      title: "Not sure where to start?",
      sub: "Three cookies our regulars keep coming back for, in their own words.",
      link: "See the full menu",
      from: (price: string) => `From ${price}`,
      reviews: {
        "red-velvet": {
          quote: "I bought one to try on my way home and turned the car around for four more. Those little pockets of white chocolate get me every time.",
          name: "Dinda",
          area: "Citraland",
        },
        "double-chocolate": {
          quote: "Dark cocoa dough with big melty chunks. My son now asks for it instead of martabak on Saturday nights.",
          name: "Bu Ratna",
          area: "Darmo",
        },
        "white-chocolate-almond": {
          quote: "Roasted almonds on the edge, soft in the middle. Ten seconds in the microwave and it tastes fresh out of the tray.",
          name: "Kevin",
          area: "Pakuwon",
        },
      },
    },
    and: "and",
    payments: { va: "bank virtual account", qris: "QRIS", ewallet: "e-wallets", or: "or" },
    paymentsDetail: {
      ewallet: (brands: string) => `e-wallets (${brands})`,
      va: (banks: string, more: boolean) => `bank virtual accounts (${banks}${more ? " and more" : ""})`,
      retail: (stores: string) => `cash at ${stores}`,
    },
    groups: [
      {
        label: "BEFORE YOU ORDER",
        items: [
          {
            q: "What does Droolbites sell?",
            a: ({ counts: c, names }: FaqFacts) =>
              `We offer ${joinList(
                [
                  c.cookies ? `${enWord(c.cookies)} soft cookie ${c.cookies === 1 ? "flavor" : "flavors"} (${names.cookies})` : "",
                  c.brownieSizes ? `fudgy brownies in ${enWord(c.brownieSizes)} ${c.brownieSizes === 1 ? "size" : "sizes"}` : "",
                  c.tiramisu ? `${enWord(c.tiramisu)} ${c.tiramisu === 1 ? "type" : "types"} of tiramisu (${names.tiramisu})` : "",
                ],
                "and",
              )}.${c.cookies ? " Every cookie is thick, soft in the middle and sold by the piece, so you can mix flavors in one order." : ""}${c.tiramisu ? " Tiramisu comes as single portions of soaked sponge layered with mascarpone cream and chilled overnight." : ""}`,
          },
          {
            q: "What brownie sizes are available?",
            a: ({ counts: c, names }: FaqFacts) =>
              c.brownieSizes === 0
                ? "Brownies are off the menu right now."
                : `The same fudgy brownie comes in ${enWord(c.brownieSizes)} tray ${c.brownieSizes === 1 ? "size" : "sizes"}: ${names.brownieSizes}.`,
          },
        ],
      },
      {
        label: "ORDERING & PICKUP",
        items: [
          {
            q: "Where is the store?",
            a: (f: FaqFacts) => `You'll find us at ${f.address}.`,
          },
          {
            q: "Can I choose delivery or store pickup?",
            a: (f: FaqFacts) =>
              `${
                f.delivery && f.pickup
                  ? `Yes. Choose delivery (from ${f.deliveryFee} by distance, up to ${f.deliveryMaxKm} km from the store) or free store pickup at checkout.`
                  : f.delivery
                    ? `Orders are delivered for now (from ${f.deliveryFee} by distance, up to ${f.deliveryMaxKm} km from the store). Store pickup isn't available at the moment.`
                    : "Orders are for free store pickup for now. Delivery isn't available at the moment."
              } You can check out as a guest or sign in to follow your orders in your account. Pay by ${f.payments}.`,
          },
          {
            q: "How can I pay?",
            a: (f: FaqFacts) =>
              `Pay online at checkout with ${f.paymentsDetail}. The payment instructions appear right after you place your order.`,
          },
          {
            q: "When are you open?",
            a: (f: FaqFacts) =>
              `${f.hours} WIB. The first trays come out of the oven at 06:00, and orders are collected or delivered from ${f.opensAt}. Store pickup orders can be collected during opening hours.`,
          },
          {
            q: "How do I ask about an order?",
            a: (f: FaqFacts) =>
              `Message us on WhatsApp, call the shop or email ${f.email} with your order number. We answer within the hour while the shop is open.`,
          },
        ],
      },
      {
        label: "STORAGE & ALLERGENS",
        items: [
          {
            q: "How should I store my desserts?",
            a: () =>
              "Cookies keep for 3 days in an airtight jar at room temperature — warm one for 10 seconds to bring back the soft middle. Brownies keep for 4 days at room temperature or a week in the fridge. Tiramisu must stay refrigerated; enjoy it within 2 days.",
          },
          {
            q: "Where can I find ingredient and allergen details?",
            a: (f: FaqFacts) =>
              `Each product page lists its ingredients, allergens and storage notes. Our kitchen also handles wheat, egg, milk, soy and nuts, so if you have a severe allergy, email ${f.email} before you order.`,
          },
        ],
      },
    ],
  },
  id: {
    metaTitle: "FAQ",
    metaDescription:
      "Jawaban seputar dessert Droolbites, pengiriman dan ambil di toko, pembayaran, penyimpanan, dan alergen.",
    eyebrow: "FAQ",
    title: "Yang sering ditanyakan.",
    contactTitle: "Masih penasaran?",
    whatsapp: "Chat lewat WhatsApp",
    picks: {
      title: "Bingung mulai dari mana?",
      sub: "Tiga cookies yang bikin orang balik lagi, menurut mereka sendiri.",
      link: "Lihat semua menu",
      from: (price: string) => `Mulai ${price}`,
      reviews: {
        "red-velvet": {
          quote: "Beli satu buat dicoba di jalan pulang, eh putar balik lagi buat beli empat. Potongan cokelat putihnya juara.",
          name: "Dinda",
          area: "Citraland",
        },
        "double-chocolate": {
          quote: "Adonan cokelatnya pekat, potongan cokelatnya lumer. Anakku sekarang minta ini, bukan martabak lagi tiap malam Minggu.",
          name: "Bu Ratna",
          area: "Darmo",
        },
        "white-chocolate-almond": {
          quote: "Pinggirnya renyah kena almond panggang, tengahnya lembut. Hangatkan sepuluh detik, rasanya kayak baru keluar dari loyang.",
          name: "Kevin",
          area: "Pakuwon",
        },
      },
    },
    and: "dan",
    payments: { va: "virtual account bank", qris: "QRIS", ewallet: "e-wallet", or: "atau" },
    paymentsDetail: {
      ewallet: (brands: string) => `e-wallet (${brands})`,
      va: (banks: string, more: boolean) => `virtual account bank (${banks}${more ? " dan lainnya" : ""})`,
      retail: (stores: string) => `tunai di ${stores}`,
    },
    groups: [
      {
        label: "SEBELUM PESAN",
        items: [
          {
            q: "Droolbites jual apa saja?",
            a: ({ counts: c, names }: FaqFacts) =>
              `Kami punya ${joinList(
                [
                  c.cookies ? `${idWord(c.cookies)} rasa soft cookies (${names.cookies})` : "",
                  c.brownieSizes ? `brownies fudgy dalam ${idWord(c.brownieSizes)} ukuran` : "",
                  c.tiramisu ? `${idWord(c.tiramisu)} jenis tiramisu (${names.tiramisu})` : "",
                ],
                "dan",
              )}.${c.cookies ? " Cookies-nya tebal, lembut di tengah, dan dijual per buah, jadi bebas campur rasa dalam satu pesanan." : ""}${c.tiramisu ? " Tiramisu dijual per porsi: bolu yang direndam, dilapisi krim mascarpone, lalu didinginkan semalaman." : ""}`,
          },
          {
            q: "Brownies-nya ada ukuran apa saja?",
            a: ({ counts: c, names }: FaqFacts) =>
              c.brownieSizes === 0
                ? "Brownies lagi tidak ada di menu."
                : `Ada ${idWord(c.brownieSizes)} ukuran loyang: ${names.brownieSizes}. Resepnya sama semua.`,
          },
        ],
      },
      {
        label: "PEMESANAN & AMBIL DI TOKO",
        items: [
          {
            q: "Tokonya di mana?",
            a: (f: FaqFacts) => `Toko kami di ${f.address}.`,
          },
          {
            q: "Bisa diantar, atau harus ambil di toko?",
            a: (f: FaqFacts) =>
              `${
                f.delivery && f.pickup
                  ? `Bisa dua-duanya. Pilih diantar (ongkir mulai ${f.deliveryFee} sesuai jarak, maksimal ${f.deliveryMaxKm} km dari toko) atau ambil di toko gratis saat checkout.`
                  : f.delivery
                    ? `Sementara ini pesanan hanya diantar (ongkir mulai ${f.deliveryFee} sesuai jarak, maksimal ${f.deliveryMaxKm} km dari toko). Ambil di toko belum tersedia.`
                    : "Sementara ini pesanan hanya bisa diambil di toko, gratis. Pengantaran belum tersedia."
              } Kamu bisa checkout tanpa akun, atau masuk dulu biar gampang memantau pesanan. Bayarnya lewat ${f.payments}.`,
          },
          {
            q: "Bayarnya bisa pakai apa?",
            a: (f: FaqFacts) =>
              `Bayarnya online saat checkout, lewat ${f.paymentsDetail}. Cara bayarnya langsung muncul setelah kamu membuat pesanan.`,
          },
          {
            q: "Jam berapa tokonya buka?",
            a: (f: FaqFacts) =>
              `${f.hours} WIB. Loyang pertama keluar dari oven jam 06:00, lalu pesanan bisa diambil atau diantar mulai ${f.opensAt}. Pesanan yang sudah siap bisa diambil selama jam buka.`,
          },
          {
            q: "Kalau mau tanya soal pesanan, ke mana?",
            a: (f: FaqFacts) =>
              `Chat WhatsApp, telepon toko, atau email ${f.email}. Jangan lupa sebutkan nomor pesananmu. Selama toko buka, kami balas dalam satu jam.`,
          },
        ],
      },
      {
        label: "PENYIMPANAN & ALERGEN",
        items: [
          {
            q: "Gimana cara menyimpan dessert-nya?",
            a: () =>
              "Cookies tahan 3 hari di toples kedap udara pada suhu ruang. Hangatkan 10 detik biar tengahnya lembut lagi. Brownies tahan 4 hari di suhu ruang atau seminggu di kulkas. Tiramisu harus disimpan di kulkas dan dihabiskan dalam 2 hari.",
          },
          {
            q: "Info bahan dan alergennya ada di mana?",
            a: (f: FaqFacts) =>
              `Bahan, alergen, dan cara simpannya ada di setiap halaman produk. Dapur kami juga mengolah gandum, telur, susu, kedelai, dan kacang. Kalau alergimu berat, email ${f.email} dulu sebelum pesan.`,
          },
        ],
      },
    ],
  },
});
