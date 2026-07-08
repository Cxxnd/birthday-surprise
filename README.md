# 🎁 Birthday Surprise Website

Website ucapan ulang tahun interaktif, dibuat dengan **Next.js 14 + TypeScript + Tailwind CSS + Framer Motion**.

Alurnya seperti cerita bersambung: buka amplop → sambutan → surat → timeline hubungan → galeri foto → pemutar musik → ucapan → hadiah → kejutan penutup.

## 1. Cara menjalankan

Butuh **Node.js 18+** terinstal di komputer kamu.

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:3000` di browser.

Untuk build versi production:

```bash
npm run build
npm run start
```

## 2. Mengedit isi (nama, cerita, timeline, dst.)

**Semua teks ada di satu file:** `lib/content.ts`. Buka file itu dan ganti:

- `recipientName` → nama penerima (muncul di hero & judul tab browser)
- `envelope`, `hero`, `letter` → teks sambutan & surat
- `timeline` → array momen penting (tanggal, judul, deskripsi, foto)
- `gallery.items` → foto galeri + kategori (`Kenangan` / `Perjalanan` / `Kita`)
- `music` → judul lagu, artis, path file mp3, lirik yang ditampilkan
- `wishes` → paragraf ucapan
- `gift` → pesan yang muncul saat kotak hadiah diklik
- `finale` → pesan penutup & path video

## 3. Menambahkan foto asli

Selama field `image` di `content.ts` masih `""` (kosong), fotonya akan tampil sebagai **placeholder** bergaya "bingkai kenangan" — ini disengaja, bukan bug.

Untuk pakai foto asli:

1. Taruh file foto di:
   - `public/images/timeline/` (untuk section timeline)
   - `public/images/gallery/` (untuk section galeri)
   - `public/images/hero/letter-photo.jpg` (untuk section surat)
2. Di `lib/content.ts`, isi field `image` dengan path-nya, contoh:
   ```ts
   { date: "12 Mei 2022", title: "Pertama Kenal", description: "...", image: "/images/timeline/1.jpg" }
   ```

## 4. Menambahkan musik

1. Taruh file `.mp3` di `public/music/song.mp3` (atau nama lain).
2. Update `music.src` di `lib/content.ts` supaya sesuai nama filenya.
3. Sesuaikan `music.lyrics` dengan lirik lagu pilihanmu — lihat panduan sync di bawah.

> Catatan: pastikan kamu punya izin/lisensi untuk memakai lagu tersebut jika website ini dipublikasikan secara publik.

### Sinkronkan lirik dengan lagu (untuk lagu berdurasi berapa pun, termasuk 4 menit)

Tiap baris lirik di `content.ts` punya field `time` (format `"menit:detik"`), yaitu **detik saat baris itu mulai terdengar**. Lirik akan otomatis ke-highlight dan auto-scroll saat lagu sampai di waktu tersebut — tidak ada batas jumlah baris atau durasi, jadi tinggal isi sebanyak apapun sesuai panjang lagunya.

Cara paling gampang cari waktunya:
1. Putar lagu di `http://localhost:3000` (atau di Spotify/YouTube).
2. Setiap kali baris baru mulai dinyanyikan, catat waktunya (misal `1:12`).
3. Isi ke `lib/content.ts`:
   ```ts
   lyrics: [
     { time: "0:00", text: "Baris pertama..." },
     { time: "0:08", text: "Baris kedua..." },
     { time: "1:12", text: "Baris di menit 1 lewat 12 detik..." },
     { time: "3:45", text: "Baris menjelang akhir lagu 4 menitan..." },
   ],
   ```
4. Kalau mau lebih presisi, cari lirik dengan timestamp siap pakai di situs seperti Musixmatch (format `[mm:ss.xx]`) — tinggal buang bagian milidetiknya jadi `"mm:ss"`.

## 5. Menambahkan video kejutan

Taruh file `.mp4` di `public/video/surprise.mp4`, lalu isi `finale.videoSrc` di `lib/content.ts` dengan path tersebut.

## 6. Deploy (supaya bisa dibuka orang lain)

Cara termudah: deploy ke **Vercel** (gratis untuk project pribadi).

1. Push folder ini ke repo GitHub.
2. Buka [vercel.com](https://vercel.com), import repo tersebut.
3. Klik Deploy — selesai, kamu dapat link publik untuk dibagikan.

## Struktur project

```
app/
  layout.tsx        # font & metadata
  page.tsx           # mengatur urutan/alur section
  globals.css        # style global
components/
  NebulaBackground.tsx
  MemoryFrame.tsx     # placeholder foto yang elegan
  scenes/             # 9 section sesuai desain
    EnvelopeScene.tsx
    HeroScene.tsx
    LetterScene.tsx
    TimelineScene.tsx
    GalleryScene.tsx
    MusicScene.tsx
    WishesScene.tsx
    GiftScene.tsx
    FinaleScene.tsx
lib/
  content.ts          # ⭐ semua teks & data diatur di sini
public/
  images/ music/ video/
```
