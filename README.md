# CeriaSpark — Permainan Pendidikan Mesra Autisme (Umur 5–7 Tahun)

Aplikasi permainan pendidikan **dwibahasa (Bahasa Melayu & Bahasa Inggeris)** berbentuk **PWA (Progressive Web App)** yang direka khas untuk anak *mild autism* berumur 5–7 tahun — diinspirasikan oleh prinsip pembelajaran mesra sensori, bebas tekanan masa, dan rutin berstruktur.

## 4 Modul Utama

1. **Cantum Separuh (*Match the Halves*):** Seret (atau ketik) bahagian atas & bawah kenderaan, haiwan dan objek harian dengan sebutan kosa kata dan ganjaran belon interaktif.
2. **Padanan Bayang (*Shadow Match*):** Padankan objek berwarna pada bayang dalam 3 suasana (*Bandar Ceria*, *Taman Permainan*, *Bilik Belajar*).
3. **Soalan WH (*WH Questions*):** Soalan kefahaman **Apa, Di mana & Siapa** bersama maskot Panda, 3 pilihan besar, panduan visual lembut, dan pembelajaran tanpa penalti.
4. **Aktiviti Harian & Cerita Sosial (*Daily Activities & Social Stories*):**
   - Rutin langkah demi langkah (*Memakai Kasut*, *Menggosok Gigi*, *Bersiap ke Sekolah*).
   - Cerita sosial interaktif dengan pilihan tindakan (*Menyambut Tetamu*, *Bergilir Bermain*, *Meminta Tolong*).

## Ciri Mesra Sensori & Zon Ibu Bapa (*Parent Gate*)

- **Parent Gate:** Tekan dan tahan 2 saat untuk membuka tetapan supaya anak tidak tertekan secara tidak sengaja.
- **Tukar Bahasa Segera:** Bahasa Melayu (`BM`) ↔ English (`EN`) lengkap dengan suara panduan (*Web Speech API*).
- **Kawalan Sensori:** Suara (perlahan/biasa), muzik kalimba tenang, kesan bunyi lembut, **Mod Tenang** (warna pastel lembut & kurangkan animasi), serta panduan visual selepas 6 saat.
- **Tahap Kesukaran:** Mudah (3 pasangan) atau Standard (4 pasangan — umur 5–7 tahun).

## Cara Pasang Terus di Tablet / Telefon Android (Dengan Auto-Update!)

1. Buka pautan live GitHub Pages di **Google Chrome** pada tablet/telefon Android:
   `https://komken48300.github.io/ceriaspark-autism-game/`
2. Tekan butang **"Pasang Aplikasi / Install App"** di bahagian atas skrin (atau menu Chrome `⋮` → **Install app / Add to Home screen**).
3. Ikon **CeriaSpark** akan muncul di skrin utama Android dan dibuka secara skrin penuh (*fullscreen landscape*) serta **boleh dimainkan tanpa internet (*offline*)**.

### Bagaimana Auto-Update Berfungsi?
Setiap kali anda menambah permainan baharu, menukar tahap, atau menaikkan versi di `package.json` dan `git push` ke branch `main`:
1. **GitHub Actions** secara automatik membina versi baharu dan menerbitkannya ke GitHub Pages.
2. Apabila tablet/telefon Android membuka aplikasi sambil bersambung ke internet, **Service Worker** mengesan versi baharu secara automatik, memuat turun di latar belakang, dan memaparkan notifikasi **"Versi baharu tersedia! / Kemas Kini Sekarang"** (atau ibu bapa boleh tekan **Semak Kemas Kini** dalam Tetapan Ibu Bapa).

## Pembangunan Tempatan

```bash
npm install
npm run dev
npm run build
```

Untuk menambah objek, soalan WH, rutin harian, atau cerita sosial baharu, sunting fail `src/data/gameData.ts` dan naikkan nombor versi dalam `package.json`.
