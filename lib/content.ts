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
    recipientName: "Grecya Easter",
    senderName: "Faza Zaky Ibrahim",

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
            "Selamat ulang tahun Grecya. Semoga semua hal baik selalu menyertaimu.",
        ],
        signOff: "Love you",
        cta: "Lanjutkan",
    },

    // timeline: [
    //     {
    //         date: "12 Mei 2022",
    //         title: "Pertama Kenal",
    //         description:
    //             "Hari dimana kita pertama kali saling mengenal satu sama lain.",
    //         image: "",
    //     },
    //     {
    //         date: "28 Juni 2022",
    //         title: "Ngobrol Pertama Kali",
    //         description:
    //             "Obrolan sederhana yang ternyata menjadi awal dari semuanya.",
    //         image: "",
    //     },
    //     {
    //         date: "15 Agustus 2023",
    //         title: "Momen Tak Terlupakan",
    //         description:
    //             "Banyak cerita, tawa, dan air mata yang kita lewati bersama.",
    //         image: "",
    //     },
    //     {
    //         date: "Hari Ini",
    //         title: "Untuk Selamanya",
    //         description:
    //             "Perjalanan kita masih panjang, dan aku ingin selalu ada di dalamnya.",
    //         image: "",
    //     },
    // ] satisfies TimelineItem[],

    // gallery: {
    //     categories: [
    //         "Semua",
    //         "Kenangan",
    //         "Perjalanan",
    //         "Kita",
    //     ] as GalleryCategory[],
    //     items: [
    //         {
    //             image: "",
    //             caption: "Senja pertama kita",
    //             categories: ["Kenangan", "Kita"],
    //         },
    //         { image: "", caption: "Bunga untukmu", categories: ["Kenangan"] },
    //         { image: "", caption: "Ngobrol sore itu", categories: ["Kita"] },
    //         {
    //             image: "",
    //             caption: "Kota yang kita jelajahi",
    //             categories: ["Perjalanan"],
    //         },
    //         {
    //             image: "",
    //             caption: "Berdua memandang laut",
    //             categories: ["Perjalanan", "Kita"],
    //         },
    //         {
    //             image: "",
    //             caption: "Langit senja favorit kita",
    //             categories: ["Perjalanan"],
    //         },
    //     ] satisfies GalleryItem[],
    // },

    music: {
        title: "Disillusioned",
        artist: "Daniel Caesar",
        /** Taruh file mp3 di /public/music/song.mp3 lalu isi path di sini */
        src: "/music/song.mp3",
        coverImage: "/images/cover.jpg",
        lyrics: [
            { time: "0:20", text: "I couldn't help but notice" },
            { time: "0:22", text: "You find this whole life thing a drag" },
            { time: "0:26", text: "You think this shit's bogus" },
            { time: "0:27", text: "It is and you know this" },
            { time: "0:40", text: "Seeing in my peripheral" },
            { time: "0:42", text: "You try to suffer bullshit" },
            {
                time: "0:45",
                text: "You find it all difficult, giving up is typical",
            },
            { time: "0:54", text: "And I'm typical like you" },
            { time: "0:58", text: "And I" },
            { time: "1:02", text: "I'm scared of getting older" },
            { time: "1:04", text: "It weighs upon my shoulders" },
            { time: "1:07", text: "And you, you're scared of it too" },
            { time: "1:18", text: "So we maybe should get together" },
            { time: "1:25", text: "We'll take it all on better" },
            { time: "1:29", text: "We should try something new" },
            { time: "1:35", text: "Something new, mmh" },
            {
                time: "1:39",
                text: "Couldn't help but notice you been smelling the roses",
            },
            {
                time: "1:44",
                text: "Looking less mad and more focused, focused",
            },
            {
                time: "1:48",
                text: "Damn, you cleaned up your space, inviting folks to your place",
            },
            { time: "1:53", text: "Everybody hates Chris, not you" },
            { time: "1:55", text: "Everybody's sweet on you, boo, oh" },
            { time: "1:59", text: "Don't make me wear all black" },
            { time: "2:00", text: "Just stay and throw that thing back, oh" },
            { time: "2:03", text: "Don't make me wear all black" },
            { time: "2:05", text: "Just stay and throw that thing back" },
            {
                time: "2:07",
                text: "Babe, please stay, please stay, please stay, oh",
            },
            { time: "2:17", text: "And I" },
            { time: "2:21", text: "I'm scared of getting older" },
            {
                time: "2:25",
                text: "It weighs upon my shoulders (yeah, my shoulders)",
            },
            {
                time: "2:27",
                text: "And you, you're scared of it too (you're scared of it too, oh)",
            },
            { time: "2:37", text: "So we" },
            { time: "2:41", text: "Maybe should get together" },
            {
                time: "2:44",
                text: "We'll take it all on better (take it all on better)",
            },
            {
                time: "2:48",
                text: "We should try something new (try something new, ooh)",
            },
            {
                time: "2:57",
                text: "Hop inside my Beamer with me, time to hit the road",
            },
            {
                time: "3:02",
                text: "Tomorrow's Modern Boxes, tank of gas, girl, let's go",
            },
            {
                time: "3:07",
                text: "Who cares where we end up, long as it's a place that's cool?",
            },
            { time: "3:12", text: "Pasadena, Malibu, let's go somewhere new" },
            {
                time: "3:17",
                text: "Let's go to a boardwalk, watch the people walking by",
            },
            {
                time: "3:22",
                text: "We'll make fun of their outfits, we'll be cynics, we'll get high",
            },
            {
                time: "3:27",
                text: "Then find a spot that's so secluded, do what lovers do",
            },
            {
                time: "3:32",
                text: "I love being reclusive and I love being with you",
            },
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
        videoSrc: "/video/surprise.mp4",
        thanksScript: "Terima kasih",
        message: "Karena sudah menjadi bagian terindah dalam hidupku.",
        closing: "I love you so much",
        footer: "Website ini dibuat dengan ♥  oleh Faza",
    },
};

export type Content = typeof content;
