<p align="center">
  <img src="docs/readme/readme-banner.svg" alt="Banner Porto 1.0" width="100%" />
</p>

<h1 align="center">Porto 1.0</h1>

<p align="center">
  <strong>Arsip versi awal portfolio, React, TypeScript, dan Vite.</strong><br>
  <em>Versi pertama sebelum porto2.0 dan PortoRawman, disimpan sebagai jejak belajar.</em>
</p>

<p align="center">
  <a href="https://porto-01-roan.vercel.app/"><strong>Buka Live Demo</strong></a> •
  <a href="#fitur-utama">Fitur</a> •
  <a href="#cara-memakai">Cara Memakai</a> •
  <a href="#menjalankan-lokal">Menjalankan Lokal</a> •
  <a href="#status-dan-batasan">Status dan Batasan</a>
</p>

## Tentang

Porto 1.0 adalah versi awal portfolio pribadi yang dibangun dengan React, TypeScript, dan Vite. Repo ini sekarang berstatus arsip. Portfolio yang aktif dikembangkan adalah generasi berikutnya, sedangkan versi ini disimpan apa adanya sebagai jejak iterasi pertama, lengkap dengan demo lamanya yang masih terdeploy.

Demo publik berjalan di [porto-01-roan.vercel.app](https://porto-01-roan.vercel.app/).

## Visualisasi

![Tampilan Hero](docs/readme/01-hero.svg)

*Hero dari demo publik.*

![Tampilan Mobile](docs/readme/04-mobile.svg)

*Mobile dari demo publik.*

Screenshot asli dari demo publik, diurutkan dari layar utama ke layar pendukung.

## Fitur Utama

### 1. Portfolio Versi Pertama

- Halaman portfolio generasi awal dengan stack React dan TypeScript.
- Demo lamanya masih bisa dibuka untuk melihat bentuk iterasi pertama.

### 2. Fondasi Vite dan Oxlint

- Konfigurasi Vite dan Oxlint ada di root repo.
- Struktur src dan public mengikuti pola aplikasi Vite pada umumnya.

## Cara Memakai

1. Buka live demo untuk melihat portfolio versi awal ini.
2. Bandingkan dengan generasi portfolio berikutnya untuk melihat perkembangannya.
3. Untuk menjalankan lokal, ikuti langkah instalasi di bawah.

## Teknologi

| Bagian | Teknologi | Kegunaan |
|---|---|---|
| Antarmuka | React dan TypeScript | Source di folder src |
| Build | Vite | Konfigurasi vite.config.ts |
| Lint | Oxlint | Konfigurasi .oxlintrc.json |
| Deployment | Vercel | Domain porto-01-roan.vercel.app |

## Arsitektur

Aplikasi satu halaman berbasis Vite. `index.html` menjadi entry, source aplikasi ada di `src/`, aset statis di `public/`, dan konfigurasi TypeScript terpisah untuk aplikasi dan Node.

## Struktur Direktori

```text
Porto1.0/
├── index.html          # Entry halaman
├── package.json        # Dependensi dan script
├── vite.config.ts      # Konfigurasi Vite
├── .oxlintrc.json      # Konfigurasi Oxlint
├── tsconfig.json       # Konfigurasi TypeScript
├── tsconfig.app.json
├── tsconfig.node.json
├── public/             # Aset statis
└── src/                # Source aplikasi
```

## Menjalankan Lokal

```bash
git clone https://github.com/RahmannCH/Porto1.0.git
cd Porto1.0
npm install
npm run dev
```

Nama script mengikuti `package.json` repo ini. Tidak ada environment variable yang disebut pada README lama.

## Status dan Batasan

- Status: arsip versi awal, tidak dikembangkan aktif.
- Isi portfolio pada demo adalah potret masa pembuatan versi ini, bukan profil terbaru.
- Portfolio generasi terbaru ada di repo porto3.0 sebagai PortoRawman.

## Lisensi

MIT, lihat file [LICENSE](LICENSE).
