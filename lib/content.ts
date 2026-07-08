// ============================================================================
// SEMUA TEKS, TANGGAL, DAN DATA DI WEBSITE INI DIATUR DARI SINI.
// Edit file ini untuk mengganti nama, cerita, timeline, galeri, dan musik.
// ============================================================================

export type LyricLine = {
  /** Waktu baris ini mulai dinyanyikan, format "menit:detik", contoh "0:15" atau "1:02" */
  time: string;
  text: string;
};

export type TimelineItem = {
  date: string;
  title: string;
  description: string;
  /** Path gambar di /public/images/timeline/, kosongkan "" untuk placeholder */
  image: string;
};

export type GalleryCategory = "Semua" | "Kenangan" | "Perjalanan" | "Kita";

export type GalleryItem = {
  /** Path gambar di /public/images/gallery/, kosongkan "" untuk placeholder */
  image: string;
  caption: string;
  categories: GalleryCategory[];
};

export const content = {
  recipientName: "Lavina",
  senderName: "Aku",

  envelope: {
    eyebrow: "Untukmu",
    subtitle: "Ada sesuatu untuk kamu...",
    hint: "Klik amplop untuk membukanya",
  },

  hero: {
    title1: "Happy",
    title2: "Birthday",
    tagline:
      "Hari ini adalah hari yang spesial, karena dunia menjadi lebih indah sejak kamu hadir.",
    cta: "Mulai Perjalanan",
  },

  letter: {
    greeting: "Hai kamu...",
    paragraphs: [
      "Aku tahu, kadang aku bukan orang yang paling sempurna. Tapi aku selalu bersyukur, kamu tetap menjadi salah satu bagian terbaik dalam hidupku.",
      "Terima kasih sudah hadir, sudah menemani, dan sudah menjadi kamu yang selalu aku sayangi.",
      "Selamat ulang tahun, sayang. Semoga semua hal baik selalu menyertaimu.",
    ],
    signOff: "Love you",
    cta: "Lanjutkan",
  },

  timeline: [
    {
      date: "12 Mei 2022",
      title: "Pertama Kenal",
      description: "Hari dimana kita pertama kali saling mengenal satu sama lain.",
      image: "",
    },
    {
      date: "28 Juni 2022",
      title: "Ngobrol Pertama Kali",
      description: "Obrolan sederhana yang ternyata menjadi awal dari semuanya.",
      image: "",
    },
    {
      date: "15 Agustus 2023",
      title: "Momen Tak Terlupakan",
      description: "Banyak cerita, tawa, dan air mata yang kita lewati bersama.",
      image: "",
    },
    {
      date: "Hari Ini",
      title: "Untuk Selamanya",
      description: "Perjalanan kita masih panjang, dan aku ingin selalu ada di dalamnya.",
      image: "",
    },
  ] satisfies TimelineItem[],

  gallery: {
    categories: ["Semua", "Kenangan", "Perjalanan", "Kita"] as GalleryCategory[],
    items: [
      { image: "", caption: "Senja pertama kita", categories: ["Kenangan", "Kita"] },
      { image: "", caption: "Bunga untukmu", categories: ["Kenangan"] },
      { image: "", caption: "Ngobrol sore itu", categories: ["Kita"] },
      { image: "", caption: "Kota yang kita jelajahi", categories: ["Perjalanan"] },
      { image: "", caption: "Berdua memandang laut", categories: ["Perjalanan", "Kita"] },
      { image: "", caption: "Langit senja favorit kita", categories: ["Perjalanan"] },
    ] satisfies GalleryItem[],
  },

  music: {
    title: "Multo",
    artist: "Cup of Joe",
    /** Taruh file mp3 di /public/music/song.mp3 lalu isi path di sini */
    src: "/music/song.mp3",
    /** Foto yang muncul di label tengah piringan. Taruh file di /public/images/ lalu isi path-nya, contoh: "/images/cover.jpg". Kosongkan "" untuk pakai gradient default. */
    coverImage: "",
    /**
     * Lirik dengan timestamp supaya sync sama lagu.
     * "time" = kapan baris ini mulai (format "menit:detik").
     * Cara dapat waktunya: putar lagu, catat detik saat baris itu mulai terdengar.
     * Baris akan otomatis ke-highlight saat lagu sampai di waktu tsb.
     */
    lyrics: [
      { time: "0:00", text: "Dan bila memang engkau tak kembali" },
      { time: "0:08", text: "Kan kutunggu di sini" },
      { time: "0:15", text: "Meski tak pasti" },
      { time: "0:20", text: "Kau akan datang lagi..." },
    ] satisfies LyricLine[],
  },

  wishes: {
    title: "Happy Birthday!",
    paragraphs: [
      "Semoga kamu selalu diberi kesehatan, kebahagiaan, dan kelancaran dalam setiap langkah.",
      "Semoga semua impianmu pelan-pelan menjadi kenyataan.",
      "Semoga kamu selalu dikelilingi oleh orang-orang baik.",
      "Dan semoga, aku selalu menjadi salah satunya.",
    ],
    cta: "Next",
  },

  gift: {
    subtitle: "Ada hadiah untukmu...",
    hint: "Klik hadiah untuk membukanya",
    // Pesan yang muncul setelah kotak hadiah dibuka
    revealTitle: "Untukmu, hari ini dan selamanya",
    revealMessage:
      "Hadiah terbesar bukan barang, tapi waktu yang kita habiskan bersama. Terima kasih sudah menjadi alasan aku tersenyum setiap hari.",
  },

  finale: {
    title: "SURPRISE!",
    /** Taruh video di /public/video/surprise.mp4, kosongkan untuk placeholder */
    videoSrc: "",
    thanksScript: "Terima kasih",
    message: "Karena sudah menjadi bagian terindah dalam hidupku.",
    closing: "I love you so much",
  },
};

export type Content = typeof content;
