# Panduan Fitur Tambahan

## Peta Situs
File `peta-situs.html` menampilkan tautan kartu. Setiap kartu memakai `<a href="nama-file.html">` untuk pindah ke halaman berbeda.

## FAQ
File `faq.html` memakai:
- `<details>` untuk satu blok pertanyaan dan jawaban yang dapat dibuka/tutup.
- `<summary>` untuk teks pertanyaan yang dapat diklik.
Fitur ini merupakan kemampuan HTML bawaan sehingga tidak membutuhkan fungsi JavaScript tersendiri.

## Tombol musik Betawi
- HTML: cari `betawiMusicToggle`, `betawiMusicPanel`, dan `betawiMusicPlayer`.
- CSS: cari `.music-widget`, `.music-toggle`, dan `.music-panel`. `position: fixed` membuat tombol terus terlihat ketika halaman digulir.
- JavaScript: cari `BAGIAN 5 — PEMUTAR MUSIK BETAWI`.
- Klik pertama membuat iframe YouTube dengan autoplay; klik berikutnya menghapus iframe untuk menghentikan musik.
- Musik yang diputar adalah video Gambang Kromong Instrumental Vol. 1 dari kanal Tukang Tabuh. Pemutaran memerlukan internet.
- Karena setiap menu membuka file HTML yang berbeda, pemutaran akan berhenti saat berpindah halaman. Tombol tetap muncul pada halaman baru dan bisa ditekan kembali.
