/* =====================================================
   1. MENU NAVIGASI RESPONSIF
   Membuka dan menutup menu navigasi pada layar kecil.
   ===================================================== */

const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", function () {
    const sedangTerbuka = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", sedangTerbuka);
  });
}


/* =====================================================
   2. PENCARIAN DAN FILTER HALAMAN KULINER
   Pengunjung dapat mencari nama makanan dan memilih kategori.
   ===================================================== */

const foodSearch = document.getElementById("foodSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");
const emptyMessage = document.getElementById("emptyMessage");

let kategoriAktif = "semua";

function filterFood() {
  if (!foodSearch || !emptyMessage) return;

  const kataKunci = foodSearch.value.toLowerCase().trim();
  let jumlahTampil = 0;

  foodCards.forEach(function (card) {
    const nama = card.dataset.name.toLowerCase();
    const kategori = card.dataset.category;

    const cocokNama = nama.includes(kataKunci);

    const cocokKategori =
      kategoriAktif === "semua" ||
      kategori === kategoriAktif;

    const tampilkan = cocokNama && cocokKategori;

    card.hidden = !tampilkan;

    if (tampilkan) {
      jumlahTampil++;
    }
  });

  emptyMessage.hidden = jumlahTampil !== 0;
}

// Menjalankan pencarian ketika pengunjung mengetik.
if (foodSearch) {
  foodSearch.addEventListener("input", filterFood);
}

// Mengatur tombol filter kategori.
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {

    filterButtons.forEach(function (item) {
      item.classList.remove("active");
    });

    button.classList.add("active");
    kategoriAktif = button.dataset.filter;

    filterFood();
  });
});


/* =====================================================
   3. DETAIL KULINER MENGGUNAKAN DIALOG
   Menampilkan informasi makanan ketika tombol detail diklik.
   ===================================================== */

const foodDialog = document.getElementById("foodDialog");
const dialogClose = document.getElementById("dialogClose");

document.querySelectorAll(".detail-btn").forEach(function (button) {

  button.addEventListener("click", function () {

    if (!foodDialog) return;

    document.getElementById("dialogTitle").textContent =
      button.dataset.title;

    document.getElementById("dialogDesc").textContent =
      button.dataset.desc;

    foodDialog.showModal();
  });
});

// Menutup dialog ketika tombol tutup diklik.
if (dialogClose && foodDialog) {
  dialogClose.addEventListener("click", function () {
    foodDialog.close();
  });
}


/* =====================================================
   4. PENGIRIMAN FORMULIR MENGGUNAKAN WEB3FORMS
   Mengirim data formulir ke dashboard Web3Forms
   dan meneruskan notifikasi ke Gmail.

   Materi:
   - Event submit
   - preventDefault()
   - FormData()
   - Fetch API
   - async/await
   - JSON
   - try/catch/finally
   - Validasi formulir
   ===================================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", async function (event) {

    // Mencegah halaman dimuat ulang saat formulir dikirim.
    event.preventDefault();

    // Memeriksa validitas semua input formulir.
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const hasil = document.getElementById("formResult");

    const submitButton =
      contactForm.querySelector('button[type="submit"]');

    // Mengambil seluruh data formulir.
    const formData = new FormData(contactForm);

    // Mengambil Access Key dari input hidden HTML.
    const accessKey = String(
      formData.get("access_key") || ""
    ).trim();

    // Memeriksa apakah Access Key masih kosong
    // atau masih berupa teks placeholder.
    if (
      !accessKey ||
      accessKey === "TEMPEL_ACCESS_KEY_DARI_WEB3FORMS_DI_SINI"
    ) {
      hasil.textContent =
        "Access Key belum dipasang. Buka hubungi.html dan tempel Access Key Web3Forms.";

      return;
    }

    // Menampilkan status pengiriman.
    hasil.textContent = "Sedang mengirim pesan...";

    // Menonaktifkan tombol agar tidak diklik berulang kali.
    submitButton.disabled = true;
    submitButton.textContent = "Mengirim...";

    try {

      // Mengubah FormData menjadi objek JavaScript.
      const object = Object.fromEntries(formData.entries());

      // Mengirim data ke API Web3Forms menggunakan POST.
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },

          body: JSON.stringify(object)
        }
      );

      // Membaca respons dari Web3Forms.
      const result = await response.json();

      // Memeriksa apakah pengiriman berhasil.
      if (response.ok && result.success) {

        hasil.textContent =
          "Pesan berhasil dikirim. Silakan periksa Gmail penerima Web3Forms.";

        // Mengosongkan formulir setelah berhasil.
        contactForm.reset();

      } else {

        hasil.textContent =
          "Pesan belum berhasil dikirim: " +
          (result.message ||
            "Periksa Access Key dan data formulir.");

      }

    } catch (error) {

      // Menangani kesalahan koneksi atau internet.
      console.error(
        "Kesalahan saat mengirim formulir:",
        error
      );

      hasil.textContent =
        "Tidak dapat menghubungi layanan pengiriman. Periksa koneksi internet lalu coba lagi.";

    } finally {

      // Mengaktifkan kembali tombol setelah proses selesai.
      submitButton.disabled = false;
      submitButton.textContent = "Kirim formulir";

    }

  });

}


/* =====================================================
   5. PEMUTAR MUSIK BETAWI DARI FILE LOKAL
   Musik diambil dari folder assets, bukan dari YouTube.

   Nama file musik:
   assets/musik-betawi.mp3

   Fitur:
   - Putar musik
   - Pause musik
   - Kontrol volume
   - Kontrol durasi
   - Repeat / loop
   ===================================================== */

const betawiMusicToggle =
  document.getElementById("betawiMusicToggle");

const betawiMusicPanel =
  document.getElementById("betawiMusicPanel");

const betawiMusicPlayer =
  document.getElementById("betawiMusicPlayer");

const musicToggleText =
  document.getElementById("musicToggleText");


if (
  betawiMusicToggle &&
  betawiMusicPanel &&
  betawiMusicPlayer &&
  musicToggleText
) {

  let musicIsOn = false;

  betawiMusicToggle.addEventListener("click", function () {

    musicIsOn = !musicIsOn;

    if (musicIsOn) {

      // Membuat elemen audio HTML5.
      const player = document.createElement("audio");

      // Mengambil file MP3 dari folder assets.
      player.src = "assets/musik-betawi.mp3";

      // Menampilkan tombol play, pause, volume, dan durasi.
      player.controls = true;

      // Memutar musik berulang kali.
      player.loop = true;

      // Memuat informasi durasi musik.
      player.preload = "metadata";

      player.setAttribute(
        "aria-label",
        "Pemutar Musik Betawi"
      );

      // Memasukkan pemutar audio ke panel musik.
      betawiMusicPlayer.replaceChildren(player);

      // Menampilkan panel musik.
      betawiMusicPanel.hidden = false;

      musicToggleText.textContent =
        "Matikan Musik Betawi";

      betawiMusicToggle.setAttribute(
        "aria-expanded",
        "true"
      );

      // Memulai pemutaran setelah pengguna menekan tombol.
      player.play().catch(function (error) {

        console.error(
          "Musik tidak dapat diputar:",
          error
        );

        musicToggleText.textContent =
          "Tekan Play pada pemutar musik";

      });

    } else {

      // Mengambil elemen audio yang sedang aktif.
      const currentAudio =
        betawiMusicPlayer.querySelector("audio");

      // Menghentikan musik.
      if (currentAudio) {

        currentAudio.pause();

        currentAudio.currentTime = 0;

      }

      // Menghapus pemutar audio dari halaman.
      betawiMusicPlayer.replaceChildren();

      // Menyembunyikan panel musik.
      betawiMusicPanel.hidden = true;

      musicToggleText.textContent =
        "Putar Musik Betawi";

      betawiMusicToggle.setAttribute(
        "aria-expanded",
        "false"
      );

    }

  });

}

/* =========================================================
   BAGIAN 6 — EFEK TRANSISI HALAMAN DAN ANIMASI SCROLL
   ========================================================= */

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion) {

  // 1. Efek halaman muncul saat pertama kali dibuka.
  document.body.classList.add("page-enter");

  document.body.addEventListener("animationend", function () {
    document.body.classList.remove("page-enter");
  }, { once: true });

  // 2. Efek konten muncul saat pengunjung melakukan scroll.
  if ("IntersectionObserver" in window) {

    const revealTargets = document.querySelectorAll(
      ".page-banner, .home-intro, .home-feature article, " +
      ".story-layout, .story-points article, .section-heading, " +
      ".food-tools, .food-card, .price-table, .media-panel, " +
      ".contact-copy, .order-form, .faq-list details, " +
      ".faq-bottom-link, .sitemap-card, .sitemap-note"
    );

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealTargets.forEach(function (element, index) {

      element.classList.add("scroll-reveal");

      element.style.setProperty(
        "--reveal-delay",
        (index % 3) * 80 + "ms"
      );

      revealObserver.observe(element);

    });
  }

  // 3. Efek fade ketika berpindah ke halaman HTML internal.
  let sedangPindahHalaman = false;

  document.addEventListener("click", function (event) {

    const target = event.target;

    const link = target instanceof Element
      ? target.closest("a[href]")
      : null;

    if (!link || sedangPindahHalaman) return;
    if (event.defaultPrevented || event.button !== 0) return;

    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    if (link.target && link.target !== "_self") return;
    if (link.hasAttribute("download")) return;

    let destination;

    try {
      destination = new URL(link.href, window.location.href);
    } catch (error) {
      return;
    }

    const namaFileTujuan =
      destination.pathname.split("/").pop().toLowerCase();

    const menujuHalamanHtml =
      namaFileTujuan === "" || namaFileTujuan.endsWith(".html");

    if (
      destination.origin !== window.location.origin ||
      !menujuHalamanHtml
    ) return;

    if (
      destination.pathname === window.location.pathname &&
      destination.hash
    ) return;

    if (
      destination.pathname === window.location.pathname &&
      destination.search === window.location.search
    ) return;

    event.preventDefault();

    sedangPindahHalaman = true;

    document.body.classList.add("page-leaving");

    window.setTimeout(function () {
      window.location.assign(destination.href);
    }, 220);

  });

}

// 4. Membuat indikator progres scroll di bagian atas.
const scrollProgress = document.createElement("div");

scrollProgress.className = "scroll-progress";

scrollProgress.setAttribute("aria-hidden", "true");

const scrollProgressBar = document.createElement("span");

scrollProgress.appendChild(scrollProgressBar);

document.body.prepend(scrollProgress);

// Menghitung persentase halaman yang sudah digulir.
function updateScrollProgress() {

  const tinggiDokumen =
    document.documentElement.scrollHeight - window.innerHeight;

  const persentase = tinggiDokumen > 0
    ? (window.scrollY / tinggiDokumen) * 100
    : 0;

  scrollProgressBar.style.width =
    Math.min(100, Math.max(0, persentase)) + "%";
}

window.addEventListener(
  "scroll",
  updateScrollProgress,
  { passive: true }
);

window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();
