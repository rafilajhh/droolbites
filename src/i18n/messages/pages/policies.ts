import { defineMessages } from "../../config";

/** Store facts quoted in the policy text, read from the store settings. */
export type PolicyContact = {
  email: string;
  phone: string;
  address: string;
  hours: string;
  /** Delivery rates: base fee for the first baseKm km, then perKm per km, up to maxKm. */
  deliveryFee: string;
  baseKm: number;
  perKm: string;
  maxKm: number;
  /** Opening time, e.g. "10:00". */
  opensAt: string;
  /** Last call for pickup orders: 30 minutes before closing, e.g. "20:30". */
  pickupCutoff: string;
};

/** pen: Shipping policy (MInKs), Privacy policy (T4tsh), Returns & refunds (C9zhg6). */
export const policyMessages = defineMessages({
  en: {
    eyebrow: "POLICIES",
    contents: "ON THIS PAGE",
    updated: (date: string) => `Last updated ${date}`,
    help: {
      title: "Still need help?",
      body: "Send us your order number and a quick note about what happened. While the shop is open we usually reply within the hour, and most fixes are sorted the same day.",
      whatsapp: "Chat on WhatsApp",
      email: "Email us",
      call: "Call us",
    },
    /** Replaces `help` title and body on the privacy page. */
    privacyHelp: {
      title: "Questions about your data?",
      body: "Ask us what we hold about you, or to correct or delete it. Tell us the email on your account and we will reply while the shop is open, usually within the hour.",
    },
    shipping: {
      title: "Shipping policy",
      sub: "Delivery, store pickup and help with your order.",
      metaDescription: "How Droolbites delivery and store pickup work, delivery fees, order changes and getting help.",
      sections: [
        {
          id: "delivery-availability",
          title: "Delivery fees and timing",
          body: (c: PolicyContact) =>
            `We deliver up to ${c.maxKm} km by road from our store. The fee follows the distance: ${c.deliveryFee} covers the first ${c.baseKm} km, then ${c.perKm} for every km after that. Pin your address on the map at checkout to see the distance and fee before you pay; further than ${c.maxKm} km, choose free store pickup. We prepare orders during opening hours, and your order page shows when yours is out for delivery. Contact us if you need an order by a particular date or time.`,
        },
        {
          id: "store-pickup",
          title: "Store pickup",
          body: () =>
            "Store pickup is free. Choose it at checkout and collect your order at the counter. Your order page shows when it is ready for pickup. Our address, opening hours and last pickup time are on the Location page.",
          link: { href: "/location", label: "See location and hours" },
        },
        {
          id: "changes-to-your-order",
          title: "Changes to your order",
          body: () =>
            "If you need to change the delivery address or collection arrangements, contact us as soon as possible with your order number. Changes depend on whether the order has already been prepared or handed to the delivery service.",
        },
        {
          id: "if-something-goes-wrong",
          title: "If something goes wrong",
          body: () =>
            "Damaged, missing or late? How to report it, and how we replace or refund an order, is all on our returns & refunds page.",
          link: { href: "/returns-refunds", label: "Go to returns & refunds" },
        },
      ],
    },
    privacy: {
      title: "Privacy policy",
      sub: "How your account and order information is used.",
      metaDescription: "What information Droolbites collects, why we use it, who we share it with and your choices.",
      sections: [
        {
          id: "information-we-collect",
          title: "Information we collect",
          body: () =>
            "The details you provide may include your name, email address, phone number, delivery address, and the products in your order. Account details support your account and order history. If you subscribe to menu updates, you provide an email address for that purpose.",
        },
        {
          id: "why-we-use-it",
          title: "Why we use it",
          body: () =>
            "We use account and order details to manage your account, fulfil purchases, arrange delivery or pickup, and respond to your questions. Processing may also be necessary to meet legal record-keeping duties. Menu updates rely on your consent, which you can withdraw.",
        },
        {
          id: "sharing-and-payments",
          title: "Sharing and payments",
          body: () =>
            "Delivery services receive the recipient details needed to deliver an order. Payment services handle the details required by your selected payment method; their privacy notices explain their own processing. Contact us for information about the services used for your order.",
        },
        {
          id: "keeping-your-information",
          title: "Keeping your information",
          body: () =>
            "Retention depends on the record and its purpose, including maintaining your account, completing orders and resolving order queries. Some order and billing records may need to be kept to meet legal record-keeping duties. Contact us for the retention period that applies to a specific record.",
        },
        {
          id: "your-rights-and-choices",
          title: "Your rights and choices",
          body: (c: PolicyContact) =>
            `You can request access to, a copy of, or correction of your personal data. You can also request deletion or withdraw consent, subject to applicable legal requirements. To make a request or stop menu updates, email ${c.email}. Do not include your password or payment credentials.`,
        },
      ],
    },
    returns: {
      title: "Returns & refunds",
      sub: "How to request help with an order, a cancellation or a refund.",
      metaDescription: "How to report a problem with a Droolbites order, change or cancel it, and how refunds work.",
      history: "VIEW ORDER HISTORY",
      sections: [
        {
          id: "problems-with-an-order",
          title: "Problems with an order",
          body: () =>
            "If an item is damaged, missing or different from what you ordered, message us within 24 hours of delivery or pickup. Send your order number (it looks like DB-0001) and clear photos of the item and its packaging.",
        },
        {
          id: "ask-us-to-check-it",
          title: "Ask us to check it",
          body: (c: PolicyContact) =>
            `Email ${c.email} or call ${c.phone}. While the shop is open we reply within the hour. Keep the product and packaging while we review the issue so we can ask for further details if needed.`,
        },
        {
          id: "changes-and-cancellations",
          title: "Changes and cancellations",
          body: () =>
            "Contact us as soon as possible if you need to change or cancel an order. We will check its preparation and delivery status before confirming which changes are possible.",
        },
        {
          id: "refunds",
          title: "Refunds",
          body: () =>
            "If we got it wrong, we bake a replacement or refund you. An approved refund goes back through the original payment method, and how long it takes to reach your account depends on the payment provider.",
        },
        {
          id: "keep-your-order-details",
          title: "Keep your order details",
          body: () =>
            "Keep your order confirmation and payment receipt until the issue is resolved. You can view your order number and status in your account.",
        },
      ],
    },
  },
  id: {
    eyebrow: "KEBIJAKAN",
    contents: "DI HALAMAN INI",
    updated: (date: string) => `Terakhir diperbarui ${date}`,
    help: {
      title: "Masih butuh bantuan?",
      body: "Kirim nomor pesananmu dan ceritakan masalahnya. Selama toko buka, biasanya kami balas dalam satu jam, dan kebanyakan beres hari itu juga.",
      whatsapp: "Chat lewat WhatsApp",
      email: "Kirim email",
      call: "Telepon kami",
    },
    privacyHelp: {
      title: "Ada pertanyaan soal datamu?",
      body: "Kamu boleh tanya data apa saja yang kami simpan, atau minta datanya dibetulkan atau dihapus. Sebutkan email akunmu. Selama toko buka, biasanya kami balas dalam satu jam.",
    },
    shipping: {
      title: "Kebijakan pengiriman",
      sub: "Soal pengantaran, ambil di toko, dan bantuan untuk pesananmu.",
      metaDescription: "Cara pengantaran dan ambil di toko Droolbites, ongkir, perubahan pesanan, dan bantuan.",
      sections: [
        {
          id: "delivery-availability",
          title: "Ongkir dan waktu pengantaran",
          body: (c: PolicyContact) =>
            `Kami mengantar sampai ${c.maxKm} km dari toko, dihitung lewat jalan. Ongkirnya ikut jarak: ${c.deliveryFee} untuk ${c.baseKm} km pertama, lalu ${c.perKm} untuk tiap km berikutnya. Tandai alamatmu di peta saat checkout, nanti jarak dan ongkirnya kelihatan sebelum kamu bayar. Kalau lebih dari ${c.maxKm} km, ambil di toko saja, gratis. Pesanan kami siapkan selama jam buka, dan halaman pesananmu menunjukkan kalau pesanannya sedang diantar. Butuh sampai di tanggal atau jam tertentu? Hubungi kami dulu.`,
        },
        {
          id: "store-pickup",
          title: "Ambil di toko",
          body: () =>
            "Ambil di toko gratis. Pilih saat checkout, lalu ambil pesananmu di kasir. Kalau sudah siap, statusnya berubah di halaman pesananmu. Alamat, jam buka, dan batas jam pengambilan ada di halaman Lokasi.",
          link: { href: "/location", label: "Lihat lokasi dan jam buka" },
        },
        {
          id: "changes-to-your-order",
          title: "Perubahan pesanan",
          body: () =>
            "Perlu ganti alamat atau cara ambil pesanan? Hubungi kami secepatnya dan sebutkan nomor pesanannya. Bisa atau tidaknya tergantung apakah pesanan sudah kami siapkan atau sudah dibawa kurir.",
        },
        {
          id: "if-something-goes-wrong",
          title: "Kalau ada yang tidak beres",
          body: () =>
            "Pesanan rusak, kurang, atau telat? Cara melaporkannya, juga soal ganti baru dan refund, semuanya ada di halaman retur & refund.",
          link: { href: "/returns-refunds", label: "Buka retur & refund" },
        },
      ],
    },
    privacy: {
      title: "Kebijakan privasi",
      sub: "Untuk apa data akun dan pesananmu kami pakai.",
      metaDescription:
        "Data apa yang dikumpulkan Droolbites, dipakai untuk apa, dibagikan ke siapa, dan apa saja pilihanmu.",
      sections: [
        {
          id: "information-we-collect",
          title: "Data yang kami kumpulkan",
          body: () =>
            "Data yang kamu berikan bisa berupa nama, alamat email, nomor telepon, alamat pengiriman, dan produk yang kamu pesan. Data akun dipakai untuk akun dan riwayat pesananmu. Kalau kamu berlangganan kabar menu, emailmu kami pakai untuk mengirimnya.",
        },
        {
          id: "why-we-use-it",
          title: "Dipakai untuk apa",
          body: () =>
            "Data akun dan pesanan kami pakai untuk mengelola akunmu, memproses pesanan, mengatur pengantaran atau pengambilan, dan menjawab pertanyaanmu. Sebagian data mungkin juga kami proses untuk memenuhi kewajiban pencatatan menurut hukum. Kabar menu hanya kami kirim kalau kamu setuju, dan kamu bisa berhenti kapan saja.",
        },
        {
          id: "sharing-and-payments",
          title: "Dibagikan ke siapa",
          body: () =>
            "Layanan pengiriman menerima data penerima yang dibutuhkan untuk mengantar pesanan. Layanan pembayaran memproses data yang dibutuhkan metode bayar pilihanmu. Cara mereka memprosesnya dijelaskan di kebijakan privasi mereka. Mau tahu layanan apa yang dipakai untuk pesananmu? Hubungi kami.",
        },
        {
          id: "keeping-your-information",
          title: "Berapa lama data disimpan",
          body: () =>
            "Lamanya tergantung jenis data dan gunanya, termasuk untuk mengelola akunmu, menyelesaikan pesanan, dan menjawab pertanyaan soal pesanan. Sebagian catatan pesanan dan tagihan mungkin perlu kami simpan untuk memenuhi kewajiban pencatatan menurut hukum. Mau tahu berapa lama data tertentu disimpan? Hubungi kami.",
        },
        {
          id: "your-rights-and-choices",
          title: "Hak dan pilihanmu",
          body: (c: PolicyContact) =>
            `Kamu bisa minta akses ke data pribadimu, minta salinannya, atau minta datanya dibetulkan. Kamu juga bisa minta datanya dihapus atau menarik persetujuan, sesuai hukum yang berlaku. Untuk itu, atau untuk berhenti menerima kabar menu, email ${c.email}. Jangan sertakan kata sandi atau data pembayaranmu.`,
        },
      ],
    },
    returns: {
      title: "Retur & refund",
      sub: "Cara minta bantuan soal pesanan, pembatalan, atau refund.",
      metaDescription: "Cara melaporkan masalah pesanan Droolbites, mengubah atau membatalkannya, dan cara refund-nya.",
      history: "LIHAT RIWAYAT PESANAN",
      sections: [
        {
          id: "problems-with-an-order",
          title: "Masalah dengan pesanan",
          body: () =>
            "Kalau ada yang rusak, kurang, atau beda dari yang dipesan, kabari kami dalam 24 jam setelah pesanan diantar atau diambil. Kirim nomor pesanannya (formatnya seperti DB-0001) dan foto produk yang jelas, lengkap dengan kemasannya.",
        },
        {
          id: "ask-us-to-check-it",
          title: "Minta kami cek",
          body: (c: PolicyContact) =>
            `Email ${c.email} atau telepon ${c.phone}. Selama toko buka, kami balas dalam satu jam. Simpan dulu produk dan kemasannya selama kami mengecek, siapa tahu kami perlu detail tambahan.`,
        },
        {
          id: "changes-and-cancellations",
          title: "Perubahan dan pembatalan",
          body: () =>
            "Mau mengubah atau membatalkan pesanan? Hubungi kami secepatnya. Kami cek dulu pesananmu sudah sampai tahap mana, baru kami kabari apa yang masih bisa diubah.",
        },
        {
          id: "refunds",
          title: "Refund",
          body: () =>
            "Kalau kami yang salah, pesananmu kami ganti atau kami refund. Refund yang disetujui dikembalikan lewat metode pembayaran awal. Cepat lambatnya dana masuk tergantung penyedia pembayarannya.",
        },
        {
          id: "keep-your-order-details",
          title: "Simpan detail pesananmu",
          body: () =>
            "Simpan konfirmasi pesanan dan bukti bayar sampai masalahnya selesai. Nomor dan status pesanan bisa kamu lihat di akunmu.",
        },
      ],
    },
  },
});

export type PolicyKey = "shipping" | "privacy" | "returns";
