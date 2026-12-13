import { defineMessages } from "../config";

const EN_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const ID_WORDS = ["Nol", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh"];

/** Landing page (syGdV). */
export const homeMessages = defineMessages({
  en: {
    hero: {
      chip: "Baked fresh daily in Surabaya",
      sticker: (name: string) => `New: ${name}!`,
      title: "One bite, endless drool.",
      sub: "Thick, soft-centered cookies, fudgy brownies and creamy tiramisu — made in small batches for delivery or pickup.",
      order: "ORDER NOW",
      visit: "VISIT THE SHOP",
      proof: (n: number, price: string) => `${n} ${n === 1 ? "dessert" : "desserts"} · cookies from ${price}`,
    },
    usp: {
      label: "Why Droolbites",
      pause: "Pause scrolling",
      delivery: (city: string) => `Delivery across ${city}`,
      pickup: (street: string) => `Pickup at ${street}`,
      /** The payment kinds checkout offers right now (store settings plus the gateway's active channels). */
      pay: { lead: "Pay by", qris: "QRIS", ewallet: "e-wallet", va: "bank transfer", or: "or" },
    },
    cookies: {
      eyebrow: "SOFT COOKIES",
      title: "Start with a cookie.",
      sub: (n: number) =>
        `${EN_WORDS[n] ?? n} ${n === 1 ? "flavor" : "flavors"}, each one thick, golden at the edges and gooey in the middle.`,
      link: "Shop all cookies",
    },
    brownies: {
      eyebrow: "FUDGY BROWNIES",
      title: "Brownies for sharing. Or not.",
      sizes: "Tray sizes and prices",
    },
    tiramisu: {
      eyebrow: "TIRAMISU",
      title: "Keep a spoon ready.",
      sub: "Coffee or matcha, layered with mascarpone cream and chilled overnight.",
      link: "Shop all tiramisu",
    },
    story: {
      title: "One oven in Sememi, since 2024.",
      link: "More about us",
      alt: "A stack of five assorted Droolbites cookies: chocolate chunk, double chocolate, red velvet and white chocolate almond",
    },
    occasions: {
      eyebrow: "FOR EVERY MOMENT",
      title: "A box for every occasion.",
      gifting: {
        title: "Gifting",
        body: "Mix cookies, brownies and tiramisu into one box — a sweeter way to say thank you.",
        link: "Order a gift",
        alt: "Hands packing cookies, brownies and tiramisu into a gift box",
      },
      gatherings: {
        title: "Gatherings",
        body: "Trays of brownies and plates of cookies sized for birthdays, arisan and office breaks.",
        link: "Order for a crowd",
        alt: "A party table with brownie trays, cookies and tiramisu",
      },
      kitchen: {
        title: "Fresh from our kitchen",
        body: "Every batch is scooped, baked and packed by hand in our Surabaya kitchen each morning.",
        link: "Read our story",
        alt: "Two bakers scooping cookie dough in the Droolbites kitchen",
      },
    },
    reviews: {
      title: "One try, and they're back for more.",
      rating: "4.8 on Google Maps · 300+ reviews",
      /** Phones: the same facts, short enough for a one-line sticker at 320px. */
      ratingShort: "4.8 · 300+ Google reviews",
      more: "More reviews",
      try: (name: string) => `Try the ${name}`,
      // Illustrative quotes, in the order of the band: featured first.
      items: [
        {
          quote:
            "My niece wanted Red Velvet cookies instead of a birthday cake. I ordered thirty, they arrived still warm, and now I'm her favorite uncle.",
          name: "Om Hendra",
          area: "Sambikerep",
        },
        {
          quote: "Double Chocolate is my overtime fuel. Two of those with a coffee and the night shift goes by faster.",
          name: "Bayu",
          area: "Tandes",
        },
        {
          quote: "The almonds actually crunch and the middle stays gooey. I always tuck one in my bag for the ride home.",
          name: "Laras",
          area: "Manukan",
        },
      ],
    },
    visit: {
      eyebrow: "VISIT US",
      title: "Come say hi in Surabaya.",
      alt: "The Droolbites storefront on Jl. Palem Sememi",
      directions: "GET DIRECTIONS",
    },
    heroAlt: "Cookies, brownies and tiramisu on a green table",
    browniesAlt: "A stack of three fudgy brownies",
  },
  id: {
    hero: {
      chip: "Fresh dari oven tiap hari",
      sticker: (name: string) => `Baru: ${name}!`,
      title: "Sekali gigit, bikin ketagihan.",
      sub: "Cookies tebal yang lembut di tengah, brownies fudgy, dan tiramisu creamy. Dibuat dalam jumlah kecil tiap hari, bisa diantar atau diambil di toko.",
      order: "PESAN SEKARANG",
      visit: "KUNJUNGI TOKO",
      proof: (n: number, price: string) => `${n} dessert · cookies mulai ${price}`,
    },
    usp: {
      label: "Kenapa Droolbites",
      pause: "Jeda teks berjalan",
      delivery: (city: string) => `Antar ke seluruh ${city}`,
      pickup: (street: string) => `Ambil di ${street}`,
      pay: { lead: "Bayar pakai", qris: "QRIS", ewallet: "e-wallet", va: "transfer bank", or: "atau" },
    },
    cookies: {
      eyebrow: "SOFT COOKIES",
      title: "Mulai dari cookies dulu.",
      sub: (n: number) => `${ID_WORDS[n] ?? n} rasa, semuanya tebal, pinggirnya keemasan, tengahnya lumer.`,
      link: "Lihat semua cookies",
    },
    brownies: {
      eyebrow: "FUDGY BROWNIES",
      title: "Brownies buat dibagi. Atau dihabiskan sendiri.",
      sizes: "Ukuran loyang dan harga",
    },
    tiramisu: {
      eyebrow: "TIRAMISU",
      title: "Ambil sendok dulu.",
      sub: "Ada rasa kopi dan matcha, berlapis krim mascarpone, didinginkan semalaman.",
      link: "Lihat semua tiramisu",
    },
    story: {
      title: "Satu oven di Sememi, sejak 2024.",
      link: "Kenalan lebih dekat",
      alt: "Tumpukan lima cookies Droolbites aneka rasa: chocolate chunk, double chocolate, red velvet, dan white chocolate almond",
    },
    occasions: {
      eyebrow: "HADIAH & ACARA",
      title: "Satu kotak, cocok buat acara apa saja.",
      gifting: {
        title: "Hadiah",
        body: "Campur cookies, brownies, dan tiramisu dalam satu kotak. Pas buat bilang terima kasih.",
        link: "Pesan hadiah",
        alt: "Tangan mengemas cookies, brownies, dan tiramisu ke kotak hadiah",
      },
      gatherings: {
        title: "Kumpul-kumpul",
        body: "Seloyang brownies dan sepiring cookies buat ulang tahun, arisan, atau camilan kantor.",
        link: "Pesan buat ramai-ramai",
        alt: "Meja pesta dengan loyang brownies, cookies, dan tiramisu",
      },
      kitchen: {
        title: "Langsung dari dapur kami",
        body: "Tiap pagi adonannya kami sendok, panggang, dan kemas sendiri di dapur kami di Surabaya.",
        link: "Baca cerita kami",
        alt: "Dua baker menyendok adonan cookies di dapur Droolbites",
      },
    },
    reviews: {
      title: "Sekali coba, pasti balik lagi.",
      rating: "4,8 di Google Maps · 300+ ulasan",
      ratingShort: "4,8 · 300+ ulasan Google",
      more: "Ulasan lainnya",
      try: (name: string) => `Coba ${name}`,
      items: [
        {
          quote:
            "Keponakan saya minta cookies Red Velvet buat ganti kue ultah. Saya pesan tiga puluh, datang masih hangat. Sekarang saya jadi om favoritnya.",
          name: "Om Hendra",
          area: "Sambikerep",
        },
        {
          quote: "Double Chocolate itu bensin lemburku. Dua biji plus kopi, shift malam berasa lebih cepat.",
          name: "Bayu",
          area: "Tandes",
        },
        {
          quote: "Almondnya beneran renyah, tengahnya tetap lumer. Selalu kuselipin satu di tas buat camilan di jalan pulang.",
          name: "Laras",
          area: "Manukan",
        },
      ],
    },
    visit: {
      eyebrow: "KUNJUNGI KAMI",
      title: "Mampir ke toko kami di Surabaya.",
      alt: "Toko Droolbites di Jl. Palem Sememi",
      directions: "LIHAT RUTE",
    },
    heroAlt: "Cookies, brownies, dan tiramisu di atas meja hijau",
    browniesAlt: "Tumpukan tiga potong brownies fudgy",
  },
});
