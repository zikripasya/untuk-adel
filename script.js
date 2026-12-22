const s = document.querySelectorAll("section");
function ke(i) {
  s.forEach((e, n) => e.classList.toggle("on", n === i));
  scrollTo(0, 0);
}
function hujan() {
  for (let i = 0; i < 35; i++) {
    const h = document.createElement("span");
    h.className = "hati";
    h.textContent = ["💗", "🌸", "✨"][i % 3];
    h.style.left = Math.random() * 95 + "vw";
    h.style.animationDelay = Math.random() + "s";
    document.body.append(h);
    setTimeout(() => h.remove(), 4200);
  }
}
function tiup() {
  const b = document.getElementById("tiup");
  document.getElementById("api").classList.add("mati");
  document.getElementById("pesan").textContent =
    "Selamat ulang tahun, Sayang! Semoga permintaanmu terkabul.";
  hujan();
  b.textContent = "Lanjut";
  b.onclick = () => ke(2);
}
const isi =
  "Selamat ulang tahun, Sayang 💗 \n\nCieee, nambah umur nih. Aku bukan orang yang jago ngerangkai kata, tapi khusus hari ini aku coba ya. Makasih udah ada. Makasih udah sabar sama aku, apalagi pas aku lagi nyebelin. Hari yang biasa aja jadi seru kalau ada kamu.\n\nSemoga kamu sehat terus, banyak ketawanya, dan yang lagi kamu kejar pelan-pelan dapet. Kalau capek, cerita aja. Aku dengerin.\n\nAku sayang kamu. Banget!";
let t;
function ketik() {
  const el = document.getElementById("surat");
  let i = 0;
  clearInterval(t);
  t = setInterval(() => {
    el.textContent = isi.slice(0, ++i);
    if (i >= isi.length) clearInterval(t);
  }, 35);
}
function kabur(b) {
  b.style.position = "fixed";
  b.style.left = Math.random() * (innerWidth - 130) + "px";
  b.style.top = 80 + Math.random() * (innerHeight - 180) + "px";
}
for (let i = 0; i < 18; i++) {
  const h = document.createElement("span");
  h.className = "melayang";
  h.textContent = ["💗", "🌸", "🎀"][i % 3];
  h.style.left = Math.random() * 95 + "vw";
  h.style.fontSize = 14 + Math.random() * 18 + "px";
  h.style.animationDuration = 8 + Math.random() * 8 + "s";
  h.style.animationDelay = -Math.random() * 12 + "s";
  document.body.append(h);
}
const KODE = "1004"; // ganti: tanggal lalu bulan jadian
let coba = 0;
function buka() {
  if (document.getElementById("kode").value === KODE) {
    document.getElementById("kunci").remove();
    return;
  }
  const goda = [
    "Hayo, lupa ya? 😝",
    "Masa lupa sih, sayang?",
    "Petunjuk: tanggal dulu, baru bulan 💗",
  ];
  document.getElementById("salah").textContent = goda[Math.min(coba++, 2)];
}
function sayang() {
  document.getElementById("tanya").innerHTML = `
    <div class="love">💖</div>
    <h2>Aku juga sayang kamu, Sayang</h2>
    <p>Selamat ulang tahun, cantik.</p>`;
  hujan();
  setTimeout(hujan, 1200);
}