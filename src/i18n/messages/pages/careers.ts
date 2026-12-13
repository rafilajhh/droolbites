import { defineMessages } from "../../config";

/** Applications go to this inbox (Join our team only; not part of the store settings). */
export const CAREERS_EMAIL = "careers@droolbites.biz.id";

/** pen: Join our team (ScPex). */
export const careersMessages = defineMessages({
  en: {
    metaTitle: "Join our team",
    metaDescription:
      "Bake, pack or serve with Droolbites in Surabaya. Email our team to tell us about yourself.",
    eyebrow: "CAREERS",
    title: "Join our team.",
    body: "Our store brings together soft cookies, brownies and tiramisu in Surabaya. If you'd like to bake, pack or serve with us, we'd love to hear from you.",
    imageAlt: "Two Droolbites bakers scooping cookie dough in the kitchen",
    cta: "EMAIL OUR TEAM",
    mailSubject: "Working at Droolbites",
    rolesTitle: "Roles we hire for",
    rolesSub: "Three kinds of shift keep the shop running, from the first tray at six to closing at nine.",
    shiftLabel: "Shift",
    fitLabel: "Good fit",
    roles: [
      {
        title: "Morning baker",
        type: "Full-time",
        shift: "06:00–14:00",
        body: "Mix and scoop the day’s cookie dough, bake the brownie trays and layer the tiramisu before the doors open at seven.",
        fit: "You’re happy up early. Kitchen experience helps; we teach the recipes.",
      },
      {
        title: "Counter crew",
        type: "Part-time",
        shift: "07:00–14:00 or 14:00–21:00",
        body: "Welcome walk-ins, hand over pickup orders and help people choose between Red Velvet and Double Chocolate.",
        fit: "You like chatting with people and stay calm in the evening rush.",
      },
      {
        title: "Packing & delivery crew",
        type: "Part-time",
        shift: "07:00–14:00 or 14:00–21:00",
        body: "Box and label every online order, check it against its order number, then ride it across Surabaya.",
        fit: "You ride your own motorbike and have a valid SIM C.",
      },
    ],
    rolesSticker: "Students welcome",
    rolesNote:
      "These are the roles we usually hire for, not a list of live openings. Write to us anyway: we keep every note for the next round.",
    perksTitle: "Why bake with us",
    perksSub: "We’re a small kitchen, so the perks are the kind you actually notice.",
    perks: [
      { title: "A cookie every shift", body: "Pick one from the cooling rack when you clock in. Every shift, any flavor." },
      { title: "30% off the menu", body: "For you and your family." },
      {
        title: "Shifts that fit",
        body: "Morning, afternoon or evening blocks. Swap with a teammate when your class schedule changes.",
      },
      {
        title: "Learn to bake from scratch",
        body: "No pastry school needed. You’ll learn the doughs, the bake times and the tiramisu layers on the job.",
      },
    ],
    teamTitle: "Who you’d bake with",
    teamBody:
      "We’re a team of twelve, most of us from around Benowo and Sememi. Some fit shifts between classes, some have baked for years, and everyone started on the same chocolate chunk dough.",
    quote:
      "I started on weekend counter shifts while I was at uni. A year later I’m the one opening the oven at six, and I still take my cookie every morning.",
    quoteName: "Putri",
    quoteRole: "Morning baker",
    ctaTitle: "Sounds like your kind of kitchen?",
    ctaBody: "No forms and no cover-letter essays. One email is enough, and we read every one and reply within a week.",
    howTitle: "How to apply",
    steps: [
      {
        title: "Write to us",
        body: (email: string) => `Email ${email} with the subject “Working at Droolbites”.`,
      },
      {
        title: "Tell us about you",
        body: () => "Share which type of role interests you and how we can reach you.",
      },
      {
        title: "Attach the extras",
        body: () =>
          "Add a short intro, plus your CV, experience or availability if you have them.",
      },
    ],
  },
  id: {
    metaTitle: "Gabung tim kami",
    metaDescription:
      "Kerja di dapur, packing, atau jaga toko Droolbites di Surabaya. Email kami dan ceritakan tentang dirimu.",
    eyebrow: "KARIER",
    title: "Gabung tim kami.",
    body: "Kami toko dessert di Surabaya, jualannya soft cookies, brownies, dan tiramisu. Mau ikut memanggang, packing, atau jaga toko? Kabari kami.",
    imageAlt: "Dua baker Droolbites menyendok adonan cookies di dapur",
    cta: "EMAIL TIM KAMI",
    mailSubject: "Kerja di Droolbites",
    rolesTitle: "Posisi yang biasa kami cari",
    rolesSub: "Tiga jenis shift yang bikin toko tetap jalan, dari loyang pertama jam enam pagi sampai tutup jam sembilan malam.",
    shiftLabel: "Shift",
    fitLabel: "Cocok kalau",
    roles: [
      {
        title: "Baker pagi",
        type: "Penuh waktu",
        shift: "06:00–14:00",
        body: "Mengaduk dan menyendok adonan cookies hari itu, memanggang brownies, dan menyusun tiramisu sebelum toko buka jam tujuh.",
        fit: "Kamu biasa bangun pagi. Pernah kerja di dapur jadi nilai plus, resepnya tetap kami ajari.",
      },
      {
        title: "Kru kasir",
        type: "Paruh waktu",
        shift: "07:00–14:00 atau 14:00–21:00",
        body: "Menyambut pembeli, menyerahkan pesanan yang diambil di toko, dan membantu yang bingung pilih Red Velvet atau Double Chocolate.",
        fit: "Kamu suka ngobrol dengan orang dan tetap tenang waktu malam lagi ramai.",
      },
      {
        title: "Kru packing & antar",
        type: "Paruh waktu",
        shift: "07:00–14:00 atau 14:00–21:00",
        body: "Mengemas dan melabeli pesanan online, mencocokkan nomor pesanannya, lalu mengantar keliling Surabaya.",
        fit: "Kamu punya motor sendiri dan SIM C yang masih berlaku.",
      },
    ],
    rolesSticker: "Mahasiswa boleh",
    rolesNote:
      "Ini posisi yang biasa kami cari, jadi belum tentu sedang buka. Tetap kirim email saja, semuanya kami simpan untuk rekrutmen berikutnya.",
    perksTitle: "Kenapa kerja bareng kami",
    perksSub: "Dapur kami kecil, jadi fasilitasnya yang benar-benar kepakai.",
    perks: [
      {
        title: "Satu cookie tiap shift",
        body: "Ambil satu dari rak pendingin sebelum mulai kerja. Rasanya bebas.",
      },
      { title: "Diskon 30% semua menu", body: "Buat kamu dan keluarga." },
      {
        title: "Shift yang fleksibel",
        body: "Pilih shift pagi, siang, atau malam. Kalau jadwal kuliah berubah, bisa tukar dengan teman satu tim.",
      },
      {
        title: "Belajar baking dari nol",
        body: "Tidak perlu sekolah pastry. Bikin adonan, waktu panggang, sampai menyusun tiramisu kamu pelajari langsung di dapur.",
      },
    ],
    teamTitle: "Teman satu dapurmu nanti",
    teamBody:
      "Kami berdua belas, kebanyakan tinggal di sekitar Benowo dan Sememi. Ada yang kerja sambil kuliah, ada yang sudah bertahun-tahun baking. Semuanya mulai dari adonan chocolate chunk yang sama.",
    quote:
      "Aku mulai dari jaga kasir tiap akhir pekan waktu masih kuliah. Setahun kemudian aku yang buka oven jam enam pagi, dan jatah cookies-ku tetap kuambil tiap pagi.",
    quoteName: "Putri",
    quoteRole: "Baker pagi",
    ctaTitle: "Kira-kira cocok buatmu?",
    ctaBody: "Tidak perlu formulir atau surat lamaran panjang. Kirim satu email saja, semuanya kami baca dan balas dalam seminggu.",
    howTitle: "Cara melamar",
    steps: [
      {
        title: "Kirim email",
        body: (email: string) => `Kirim email ke ${email} dengan subjek “Kerja di Droolbites”.`,
      },
      {
        title: "Ceritakan dirimu",
        body: () => "Sebutkan bagian yang kamu minati dan cara menghubungimu.",
      },
      {
        title: "Lampirkan pelengkapnya",
        body: () =>
          "Tulis perkenalan singkat. Kalau ada, sertakan juga CV, pengalaman, dan jam kerja yang kamu bisa.",
      },
    ],
  },
});
