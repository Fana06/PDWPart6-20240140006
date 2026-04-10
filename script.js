// =====================================================
//   GHIBLI WORLD — script.js
//   Interaktivitas & Animasi Halaman
// =====================================================

// ─── Custom Modal Alert (Ghibli style) ───
function ghibliAlert(emoji, pesan) {
  const overlay = document.createElement("div");
  overlay.className = "ghibli-modal-overlay";

  overlay.innerHTML = `
    <div class="ghibli-modal" role="dialog" aria-modal="true">
      <span class="modal-emoji">${emoji}</span>
      <p class="modal-tag">✦ Ghibli World ✦</p>
      <p class="modal-msg">${pesan}</p>
      <button class="modal-btn" id="modalClose">Tutup</button>
    </div>
  `;

  document.body.appendChild(overlay);
  document.getElementById("modalClose").focus();

  const close = () => overlay.remove();
  document.getElementById("modalClose").addEventListener("click", close);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  document.addEventListener("keydown", function handler(e) {
    if (e.key === "Escape") { close(); document.removeEventListener("keydown", handler); }
  });
}

// ─── Video: klik area bingkai (bukan iframe) ───
// Karena iframe YouTube menutup event, kita pasang di elemen pembungkusnya
const videoWrap = document.getElementById("video");

videoWrap.addEventListener("click", function (e) {
  // Hanya tampilkan alert saat klik di sudut/border, bukan iframe itu sendiri
  if (e.target.classList.contains("video-corner") || e.target === videoWrap) {
    ghibliAlert(
      "🎬",
      "Kamu sedang menonton konser akbar <strong>Joe Hisaishi</strong> — " +
      "komposer legendaris di balik semua musik Studio Ghibli.<br><br>" +
      "<em>My Neighbor Totoro, Spirited Away, Howl's Moving Castle</em> — " +
      "semua lahir dari tangannya."
    );
  }
});

// Tombol klik terpisah di bawah video agar alert tetap bisa dipanggil
document.querySelectorAll(".video-corner").forEach(corner => {
  corner.addEventListener("click", (e) => {
    e.stopPropagation();
    ghibliAlert(
      "🎬",
      "Kamu sedang menonton konser akbar <strong>Joe Hisaishi</strong> — " +
      "komposer legendaris di balik semua musik Studio Ghibli.<br><br>" +
      "<em>My Neighbor Totoro, Spirited Away, Howl's Moving Castle</em> — " +
      "semua lahir dari tangannya."
    );
  });
});

// ─── Audio ───
const audioSection = document.getElementById("audio");

audioSection.addEventListener("click", function (e) {
  // Jangan intercept klik pada elemen kontrol audio asli
  if (e.target.tagName === "AUDIO" || e.target.closest("audio")) return;

  ghibliAlert(
    "🎵",
    "Musik adalah jantung dari setiap film Studio Ghibli.<br><br>" +
    "Bayangkan kamu duduk di ladang bunga bersama <strong>Totoro</strong>, " +
    "atau terbang di atas kota bersama <strong>Kiki</strong>... " +
    "itulah kekuatan musik Ghibli."
  );
});

// ─── Gambar 1 ───
const gambar1 = document.getElementById("gambar1");

gambar1.addEventListener("click", function () {
  ghibliAlert(
    "🌳",
    "<strong>Hutan Ajaib Totoro</strong><br><br>" +
    "Dalam <em>My Neighbor Totoro</em>, hutan adalah tempat yang hidup dan bernyawa — " +
    "penuh dengan roh-roh kecil yang menjaga keseimbangan alam.<br><br>" +
    "Cahaya matahari yang menembus dedaunan terasa seperti sihir."
  );
});

// ─── Gambar 2 ───
const gambar2 = document.getElementById("gambar2");

gambar2.addEventListener("click", function () {
  ghibliAlert(
    "☁️",
    "<strong>Langit Laputa — Castle in the Sky</strong><br><br>" +
    "Di suatu tempat di atas awan, tersembunyi sebuah pulau terbang bernama <em>Laputa</em>.<br><br>" +
    "Sheeta dan Pazu berpetualang menembus langit untuk mengungkap rahasia yang tersimpan di sana."
  );
});

// ─── Scroll Reveal Animation ───
const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -40px 0px"
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll(".media-section").forEach(section => {
  revealObserver.observe(section);
});

// ─── Console greeting ───
console.log(
  "%c🌿 Ghibli World",
  "color: #3d5a3e; font-size: 22px; font-weight: bold; font-family: serif;"
);
console.log(
  "%c\"Always believe in yourself. Do this and no matter where you end up, you will have no regrets.\"\n — The Cat Returns",
  "color: #7a9e7e; font-size: 12px; font-style: italic;"
);
