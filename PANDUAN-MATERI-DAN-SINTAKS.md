# PANDUAN MATERI DAN SINTAKS — RASA BETAWI

Gunakan **Ctrl + F** di VS Code untuk mencari tag, class, id, atau komentar bagian.

## 1. Peta file
| File | Fungsi |
|---|---|
| `index.html` | Beranda |
| `cerita.html` | Cerita dan budaya Betawi |
| `kuliner.html` | Kartu kuliner, pencarian, filter, detail, tabel |
| `jelajah.html` | Image map, Google Maps, audio, video, iframe |
| `hubungi.html` | Form pemesanan/pertanyaan |
| `style.css` | Desain semua halaman |
| `script.js` | Menu responsif, filter, dialog, validasi |
| `info-betawi.html` | Halaman lokal yang tampil di iframe |
| `demo-frame.html` | Demo materi frame lama |
| `frame-menu.html` | Menu dalam frame |
| `frame-content.html` | Konten dalam frame |

## 2. HTML — struktur dasar
- `<!DOCTYPE html>`: memberitahu browser bahwa dokumen menggunakan HTML5.
- `<html lang="id">`: elemen akar; bahasa dokumen Indonesia.
- `<head>`: metadata dan tautan file pendukung.
- `<meta charset="UTF-8">`: pengaturan encoding karakter.
- `<meta name="viewport">`: pengaturan agar halaman menyesuaikan layar.
- `<title>`: judul pada tab browser.
- `<body>`: konten yang terlihat di browser.
- `<!-- komentar -->`: catatan kode yang tidak ditampilkan di halaman.

## 3. HTML — tag struktur dan teks
- `<header>`: kepala halaman/identitas website.
- `<nav>`: kumpulan navigasi.
- `<main>`: konten utama.
- `<section>`: mengelompokkan konten berdasarkan topik.
- `<article>`: konten mandiri, misalnya kartu kuliner.
- `<aside>`: konten tambahan/samping.
- `<footer>`: bagian penutup.
- `<div>`: wadah umum untuk mengelompokkan elemen.
- `<h1>`: judul utama; `<h2>` sampai `<h6>`: subjudul.
- `<p>`: paragraf.
- `<strong>`: menandai teks penting.
- `<em>`: memberi penekanan.
- `<blockquote>`: kutipan.
- `<figure>`: kelompok gambar dan keterangannya.
- `<figcaption>`: keterangan gambar.

## 4. Gambar, audio, video — Pertemuan IV
- `<img>`: menampilkan gambar.
- `src`: alamat gambar.
- `alt`: teks alternatif jika gambar tidak tampil.
- `width`/`height`: ukuran gambar.
- `loading="lazy"`: menunda pemuatan gambar sampai dibutuhkan.
- `<audio controls>`: pemutar audio.
- `<source>`: menentukan sumber file media dan tipe format.
- `<video controls>`: pemutar video lokal; video YouTube pada proyek ini memakai iframe.

## 5. Hyperlink — Pertemuan V
- `<a href="kuliner.html">`: tautan relatif menuju halaman/file lain.
- `<a href="https://...">`: tautan absolut menuju website lain.
- `<a href="#bagian">`: anchor ke elemen yang memiliki id `bagian` pada halaman sama.
- `<a href="mailto:...">`: membuka aplikasi email.
- `target="_blank"`: membuka tautan di tab baru.
- Menu website ini multi-halaman: `href="cerita.html"` benar-benar berpindah ke file HTML lain.

## 6. Bullet, numbering, dan list — Pertemuan VI
- `<ul>` = **Unordered List**: daftar tanpa nomor, biasanya berupa bullet/titik.
- `<ol>` = **Ordered List**: daftar yang berurutan, biasanya angka.
- `<li>` = **List Item**: satu item di dalam ul atau ol.
- `<dl>` = **Definition List**: daftar istilah dan definisinya.
- `<dt>` = istilah.
- `<dd>` = penjelasan istilah.

Contoh:
```html
<ul>
  <li>Soto Betawi</li>
  <li>Ketoprak</li>
</ul>

<ol>
  <li>Kenali produk lokal</li>
  <li>Dukung penjual lokal</li>
</ol>

<dl>
  <dt>Rempah</dt>
  <dd>Bahan alami untuk aroma dan rasa.</dd>
</dl>
```
Lokasi contoh proyek: `cerita.html`, cari komentar `UL`, `OL`, atau `DL`.

## 7. Tabel — Pertemuan VII
Lokasi: `kuliner.html`, cari komentar `TABEL HTML`.
- `<table>`: membuat tabel.
- `<caption>`: judul tabel.
- `<thead>`: bagian kepala tabel.
- `<tbody>`: bagian isi data.
- `<tr>`: baris tabel.
- `<th>`: sel judul kolom.
- `<td>`: sel data.
- `colspan`: menggabungkan beberapa kolom.
- `rowspan`: menggabungkan beberapa baris.

Untuk mengganti isi tabel, ubah teks di dalam `<td>` pada `<tbody>`.

## 8. Form — Pertemuan VIII
Lokasi: `hubungi.html`, cari komentar `FORM`.
- `<form>`: wadah formulir.
- `<label for="nama">`: label yang terhubung dengan elemen `id="nama"`.
- `input type="text"`: masukan teks.
- `input type="email"`: masukan email.
- `input type="tel"`: nomor telepon.
- `input type="number"`: angka.
- `input type="radio"`: pilihan tunggal; radio satu kelompok memakai `name` yang sama.
- `input type="checkbox"`: pilihan centang.
- `<select>` dan `<option>`: daftar dropdown.
- `<textarea>`: masukan teks banyak baris.
- `<fieldset>` dan `<legend>`: mengelompokkan input dan memberi judul grup.
- `required`: wajib diisi.
- `placeholder`: teks petunjuk.
- `min`/`max`: batas nilai.
- `type="submit"`: tombol proses/kirim.
- `type="reset"`: mengembalikan nilai form ke kondisi awal.

## 9. Frame — Pertemuan IX
Lokasi: `demo-frame.html`.
- `<frameset>`: membagi layar menjadi baris atau kolom.
- `<frame src="...">`: memuat halaman lain ke dalam bagian frame.
- `rows`: membagi area menjadi baris.
- `cols`: membagi area menjadi kolom.
- `name`: nama frame.
- `target="contentFrame"`: menentukan frame tempat link dibuka.
Catatan: frameset/frame merupakan teknologi HTML lama dan tidak dipakai pada halaman utama modern; demonstrasi dipisahkan khusus untuk materi.

## 10. Iframe — Pertemuan X
Lokasi: `jelajah.html`.
- `<iframe>`: menampilkan dokumen/halaman lain di dalam halaman aktif.
- `src`: alamat sumber halaman.
- `title`: keterangan iframe untuk aksesibilitas.
- `width` dan `height`: ukuran.
- `loading="lazy"`: pemuatan tertunda.
Contoh pada proyek: Google Maps, video YouTube, dan `info-betawi.html`.

## 11. Image map
Lokasi: `jelajah.html`.
- `usemap="#petaBetawi"` pada gambar menghubungkan gambar dengan `<map name="petaBetawi">`.
- `<map>` mendefinisikan peta gambar.
- `<area>` menentukan wilayah yang dapat diklik.
- `shape="circle"` membuat area lingkaran.
- `coords="x,y,r"` menentukan koordinat lingkaran.
- `href` adalah tujuan ketika area diklik.

## 12. CSS — cara membaca sintaks
Bentuk umum:
```css
.selector {
  property: value;
}
```
Selector memilih elemen; property adalah bagian yang diatur; value adalah nilainya.

- `:root`: tempat variabel CSS.
- `--green: #145b3d`: membuat variabel warna.
- `var(--green)`: memanggil variabel.
- `.` memilih class, contoh `.food-card`.
- `#` memilih id, contoh `#mainNav`.
- `:hover`: kondisi saat pointer berada di atas elemen.
- `display:flex`: menyusun elemen dalam satu arah.
- `justify-content`: mengatur jarak/posisi pada sumbu utama flex.
- `align-items`: mengatur perataan sumbu silang.
- `display:grid`: membuat layout berbasis baris dan kolom.
- `grid-template-columns`: menentukan jumlah dan ukuran kolom.
- `gap`: jarak antar-item.
- `margin`: jarak luar.
- `padding`: jarak dalam.
- `border`: garis tepi.
- `border-radius`: lengkungan sudut.
- `background`: warna/gambar latar.
- `object-fit:cover`: mengisi kotak gambar tanpa merusak rasio.
- `transition`: perubahan visual halus.
- `transform`: mengubah posisi/ukuran/rotasi elemen.
- `@media`: aturan tampilan berdasarkan lebar layar (responsive).
Lokasi cepat:
| Mau mengubah | Cari di style.css |
|---|---|
| Warna tema | `:root` |
| Header dan menu | `.site-header`, `.main-nav` |
| Banner | `.home-hero` |
| Kartu kuliner | `.food-grid`, `.food-card` |
| Foto kartu | `.food-card>img` |
| Tabel | `table`, `th`, `td` |
| Form | `.order-form`, `.method-field` |
| Tampilan HP | `@media(max-width:800px)` dan `@media(max-width:560px)` |

## 13. JavaScript — cara membaca sintaks
Lokasi: `script.js`. Komentar membagi kode ke BAGIAN 1–4.
- `const`: variabel yang tidak ditugaskan ulang.
- `let`: variabel yang nilainya dapat berubah.
- `getElementById()`: mengambil elemen berdasarkan id.
- `querySelectorAll()`: mengambil semua elemen yang cocok.
- `addEventListener()`: memasang event seperti click, input, submit.
- `function`: membuat fungsi.
- `if`: percabangan.
- `forEach()`: perulangan untuk setiap elemen.
- `classList.add/remove/toggle`: menambah, menghapus, atau berganti class CSS.
- `dataset`: membaca atribut `data-*` pada HTML.
- `includes()`: memeriksa apakah teks mengandung kata tertentu.
- `toLowerCase()`: mengubah teks menjadi huruf kecil.
- `textContent`: membaca atau mengganti teks elemen.
- `preventDefault()`: mencegah tindakan bawaan browser.
- `checkValidity()`: memeriksa validitas form.
- `reportValidity()`: menampilkan pesan validasi browser.
- `FormData()`: mengambil nilai form.
- `reset()`: mengembalikan form ke kondisi awal.

Fungsi proyek:
1. BAGIAN 1: menu responsif.
2. BAGIAN 2: pencarian dan filter.
3. BAGIAN 3: dialog detail kuliner.
4. BAGIAN 4: validasi formulir.

## 14. Cara mencari kode saat dosen meminta perubahan
- Ubah nama menu: cari `<nav class="main-nav">` di semua file HTML.
- Tambah/hapus hidangan: cari `<article class="food-card">` di `kuliner.html`.
- Ubah foto: cari atribut `src` pada `<img>`.
- Ubah warna: cari `:root` di `style.css`.
- Ubah jumlah kolom: cari `.food-grid`.
- Ubah pilihan form: cari `<select id="menu">` di `hubungi.html`.
- Ubah metode pesanan: cari `method-field` di `hubungi.html`.
- Ubah fungsi pencarian: cari `filterFood` di `script.js`.
- Ubah isi dialog: cari `data-title` dan `data-desc` di `kuliner.html`.
- Ubah pesan form: cari `hasil.textContent` di `script.js`.

## 15. Pemetaan modul Pertemuan 2–10
| Pertemuan | Materi | Lokasi proyek |
|---|---|---|
| II | Basic Tag HTML | Semua file HTML |
| III | Format teks | Judul, paragraf, strong, blockquote |
| IV | Gambar, suara, video | kuliner.html dan jelajah.html |
| V | Hyperlink | Navigasi, tautan sumber, email, anchor |
| VI | Bullet, numbering, list | cerita.html: ul, ol, dl |
| VII | Tabel | kuliner.html |
| VIII | Form | hubungi.html |
| IX | Frame | demo-frame.html dan file frame pendukung |
| X | Iframe | jelajah.html |


## 16. Fitur tambahan: FAQ, Peta Situs, dan Musik Betawi
- `peta-situs.html`: kartu tautan yang membuka halaman HTML berbeda menggunakan `<a href="...">`.
- `faq.html`: menggunakan `<details>` untuk wadah tanya-jawab dan `<summary>` sebagai pertanyaan yang dapat diklik.
- Tombol musik mengambang terdapat pada seluruh halaman utama. Cari `id="betawiMusicToggle"` di HTML.
- CSS `.music-widget` menggunakan `position: fixed` agar tombol tetap terlihat saat halaman digulir.
- JavaScript `BAGIAN 5` mengatur tombol musik. Saat aktif, JavaScript membuat iframe YouTube; saat nonaktif, iframe dihapus agar pemutaran berhenti.
- Musik adalah video embed Gambang Kromong dari kanal Tukang Tabuh. Proyek tidak menyalin file audio. Koneksi internet diperlukan.
- Ketika berpindah halaman HTML, halaman dimuat ulang dan musik berhenti. Pengunjung dapat mengaktifkannya kembali pada halaman baru.
