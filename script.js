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
    "Selamat ulang tahun, Adel! Semoga permintaanmu terkabul.";
  hujan();
  b.textContent = "Lanjut";
  b.onclick = () => ke(2);
}
const isi =
  "Selamat ulang tahun, Adel sayang.\n\nMakasih sudah hadir dan bikin hari-hariku jadi lebih berwarna. Aku suka caramu tertawa, caramu perhatian, dan caramu jadi diri sendiri.\n\nSemoga kamu selalu sehat, bahagia, dan semua impianmu pelan-pelan jadi nyata. Aku mau terus ada di sana buat lihat itu.\n\nAku sayang kamu.";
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
const KODE = "1402"; // ganti: tanggal lalu bulan jadian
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