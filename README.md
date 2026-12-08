# Rasa Betawi — Website Multi-Halaman (Kode Bertanda)

## Cara menjalankan
1. Ekstrak ZIP.
2. Buka folder `Rasa-Betawi-Multi-Halaman` di VS Code.
3. Jalankan `index.html` melalui browser atau Live Server.
4. Menu header membuka file HTML yang berbeda.

## File utama
- index.html: Beranda
- cerita.html: Cerita Betawi
- kuliner.html: daftar kuliner, pencarian, filter, detail, dan tabel
- jelajah.html: image map, peta, audio, video, iframe
- hubungi.html: form
- style.css: desain semua halaman
- script.js: fitur interaktif
- demo-frame.html dan frame-menu.html/frame-content.html: demonstrasi frame

## Penjelasan
Kode HTML, CSS, dan JavaScript sudah diberi komentar. Baca `PANDUAN-MATERI-DAN-SINTAKS.md` untuk kamus sintaks seperti ul, ol, dl, table, form, iframe, CSS, dan JavaScript.

## Fitur terbaru
- `peta-situs.html`: halaman peta situs visual, setiap kartu membuka file HTML terpisah.
- `faq.html`: FAQ menggunakan elemen `<details>` dan `<summary>`.
- Tombol musik Betawi mengambang disediakan pada setiap halaman utama. Klik untuk membuka pemutar Gambang Kromong, klik lagi untuk menghentikan dan menutupnya.
- Musik diputar melalui embed YouTube Tukang Tabuh, bukan disalin/diunduh ke proyek. Koneksi internet dibutuhkan.
- Tombol tetap berada di pojok kanan bawah saat halaman digulir. Saat berpindah halaman HTML, pemutaran berhenti karena browser memuat dokumen baru; tekan kembali tombol untuk memulai di halaman berikutnya.
