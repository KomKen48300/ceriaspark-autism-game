# CeriaSpark — Permainan Pendidikan Mesra Autisme (Umur 5–7 Tahun)

Aplikasi permainan pendidikan **dwibahasa (Bahasa Melayu & Bahasa Inggeris)** untuk anak *mild autism* berumur 5–7 tahun — tersedia dalam **2 format** yang dibina dan dikemas kini automatik dari repositori GitHub ini:

1. **Android APK Natif (GitHub Releases):** Fail `.apk` bertandatangan yang boleh dipasang terus di tablet/telefon Android, berfungsi 100% tanpa internet, dengan suara natif Android (*Text-to-Speech*) dan penyemak kemas kini automatik.
2. **Web / PWA (GitHub Pages):** `https://komken48300.github.io/ceriaspark-autism-game/`

## 7 Modul Permainan Utama

1. **Cantum Separuh (*Match the Halves*):** Seret atau ketik pasangan atas & bawah (Kenderaan, Haiwan & Benda), tanpa penalti bila salah, sebutan suara kosa kata, dan ganjaran letup belon.
2. **Padanan Bayang (*Shadow Match*):** Padankan objek berwarna pada bayang dalam 3 suasana (*Bandar Ceria*, *Taman Permainan*, *Bilik Belajar*).
3. **Soalan WH (*WH Questions*):** Soalan **Apa, Di mana & Siapa** bersama maskot Panda, 3 pilihan besar, panduan visual lembut, dan pembelajaran tanpa tekanan masa.
4. **Asing & Susun (*Sort & Group*):** Mengelaskan objek ke bakul kategori (*Darat & Udara*, *Haiwan & Makanan*, *Sekolah & Rumah*).
5. **Kenal Emosi (*Emotion Explorer*):** Mengenal 6 ekspresi muka (*Gembira, Sedih, Marah, Takut, Terkejut, Tenang*) serta situasi harian dengan panduan menenangkan diri.
6. **Corak & Nombor (*Patterns & Numbers*):** Kereta api corak gambar (`ABAB`, `AABB`, `ABC`) dan urutan nombor (1–10, gandaan 2, kira undur).
7. **Aktiviti Harian & Cerita Sosial (*Daily Activities & Social Stories*):**
   - Rutin langkah demi langkah (*Memakai Kasut*, *Menggosok Gigi*, *Bersiap ke Sekolah*).
   - Cerita sosial interaktif dengan pilihan tindakan (*Menyambut Tetamu*, *Bergilir Bermain*, *Meminta Tolong*).

## Cara Pasang Fail `.apk` di Tablet / Telefon Android

1. Buka halaman **Releases** repositori ini di tablet/telefon Android:
   `https://github.com/KomKen48300/ceriaspark-autism-game/releases/latest`
2. Muat turun fail **`CeriaSpark-latest.apk`** (atau `CeriaSpark-v1.0.0.apk`).
3. Ketik fail `.apk` yang dimuat turun dan benarkan pemasangan (*Install from unknown apps* jika diminta kali pertama).
4. Ikon **CeriaSpark** akan muncul di skrin utama Android dan berjalan dalam mod **landskap penuh**.

## Bagaimana Auto-Update APK Berfungsi?

1. Apabila anda menambah permainan/soalan baharu (contohnya dalam `src/data/gameData.ts`), **naikkan nombor versi** di `package.json` (contoh: `1.0.0` → `1.1.0`) dan `git push` ke branch `main`.
2. **GitHub Actions** (`.github/workflows/build-apk.yml`) akan secara automatik:
   - Membina aplikasi dan menyelaraskan Capacitor Android.
   - Menaikkan `versionCode` & `versionName` Android secara automatik.
   - Menandatangani `.apk` menggunakan kunci pelepasan (*release keystore*) yang sama supaya kemas kini boleh dipasang terus tanpa perlu *uninstall*.
   - Menerbitkan fail `.apk` baharu ke **GitHub Releases**.
3. Di dalam aplikasi APK pada tablet Android, CeriaSpark secara automatik menyemak GitHub Releases apabila dibuka (atau tekan **Semak Kemas Kini** dalam **Tetapan Ibu Bapa**). Apabila versi baharu dikesan, butang **"Kemas Kini Sekarang"** akan muncul untuk memuat turun dan memasang versi terkini terus ke atas versi lama (semua bintang & tetapan anak kekal tersimpan!).

## Pembangunan Tempatan

```bash
npm install
npm run dev
npm run build
npx cap sync android
```
