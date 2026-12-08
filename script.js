// ============================================================
//  SEMANGAT-CINTAKU — untuk Shalmaria Lastrima (Mi Amor)
//  Semua fakta penting ada di CONFIG ini. Mau tambah foto?
//  Taruh file-nya di folder foto/, lalu tambah satu baris
//  [ "foto/fotoXX.jpg", "caption-nya" ] di daftar PHOTOS.
// ============================================================
const CONFIG = {
  HER_NAME: "Shalmaria Lastrima",
  HER_CALL: "Mi Amor",
  FROM_NAME: "Farhan",
  PASSCODE: "2311", // tanggal spesial kita, format DDMM
  ANNIVERSARY: { day: 23, month: 11, year: 2023 }, // 23 November 2023
  SITE_URL: "https://frhnkrnwn.github.io/Semangat-Cintaku/",
  SONGS: ["song.mp3", "song2.mp3", "song3.mp3", "song4.mp3", "song5.mp3"],
  HER_BEBI: "Bebi", // panggilan sayang versi bahasa botil (buat judul/sapaan/alamat surat)
  // Backsound lucu: instrumental bebas royalti dari Kevin MacLeod (CC BY 4.0)
  LUCU: [
    { src: "lucu1.mp3", title: "Fluffing a Duck" },
    { src: "lucu2.mp3", title: "Carefree" },
    { src: "lucu3.mp3", title: "Monkeys Spinning Monkeys" },
    { src: "lucu4.mp3", title: "Sneaky Snitch" },
    { src: "lucu5.mp3", title: "Merry Go" },
    { src: "lucu6.mp3", title: "Quirky Dog" }
  ],
  // Foto pertama = foto awal kenal (paling spesial).
  PHOTOS: [
    ["foto/foto-awal.jpg", "Awal cerita kita 🤎 — foto pertama pas kita baru kenal. Dari momen sekecil ini, semuanya mulai."],
    ["foto/foto1.jpg", "Senyum di hari sidangmu — hari di mana aku paling bangga sama kamu. 🎓"],
    ["foto/foto2.jpg", "S.Psi! Gelar itu nempel sempurna di nama kamu."],
    ["foto/foto3.jpg", "Sertifikat boleh dipegang sebentar, kebanggaanku ke kamu selamanya."],
    ["foto/foto4.jpg", "Jalan-jalan pun, yang paling bersinar tetap kamu."],
    ["foto/foto5.jpg", "Selfie biasa, tapi efeknya ke aku nggak pernah biasa."],
    ["foto/foto6.jpg", "Tatapan itu... alasan kenapa aku susah fokus ke hal lain."],
    ["foto/foto7.jpg", "Di rumah aja udah secantik ini, gimana aku nggak betah?"],
    ["foto/foto8.jpg", "Senyum yang selalu berhasil bikin hariku membaik."],
    ["foto/foto9.jpg", "Pose serius pun tetap gemas. Nggak adil, tapi aku suka."],
    ["foto/foto10.jpg", "Nunggu kereta aja tetap anggun. Nunggu aku? Selalu sabar. Makasih ya."],
    ["foto/foto11.jpg", "Braga jadi saksi: senyum lebar ini favoritku sepanjang masa. 🌸"],
    ["foto/foto12.jpg", "Di toko ungu, yang paling manis bukan barangnya — kamunya."],
    ["foto/foto13.jpg", "Candid di kasur pun tetap bintang utama."],
    ["foto/foto14.jpg", "Dekat-dekat gini, jantungku selalu kalah cepat."],
    ["foto/foto15.jpg", "Rebahan sambil scroll — pemandangan favoritku sebelum tidur."],
    ["foto/foto16.jpg", "Di bus pun tetap ceria. Perjalanan apa pun enak kalau ada kamu."],
    ["foto/foto17.jpg", "Lagi nunggu makanan, tetap aja fotogenik."],
    ["foto/foto18.jpg", "Makeup tipis, cantiknya tebal. ✨"],
    ["foto/foto19.jpg", "Senyum manis pakai sweater krem — kayak Bubu versi nyata."],
    ["foto/foto21.jpg", "Di antara baju-baju toko, pilihanku tetap jatuh ke kamu."],
    ["foto/foto22.jpg", "Close-up di mall — detail favoritku: matanya, senyumnya, semuanya."],
    ["foto/foto23.jpg", "Naik eskalator aja gayanya kayak pemotretan."],
    ["foto/foto24.jpg", "Dinding ubin biasa, modelnya luar biasa."],
    ["foto/foto25.jpg", "Seragam hijau, senyumnya bikin adem kayak habis hujan."],
    ["foto/foto26.jpg", "Minum es cendol dari atas aja tetap lucu. 🍧"],
    ["foto/foto27.jpg", "Foto sedekat ini harusnya ilegal — terlalu gemas."],
    ["foto/foto28.jpg", "Blazer merah, mode bos cantik ON. ❤️"],
    ["foto/foto29.jpg", "Lagi nyedot minuman aja tetap estetik."],
    ["foto/foto30.jpg", "Koridor biru, seragam hitam, senyum andalan."],
    ["foto/foto31.jpg", "Di terminal pun, candid kamu tetap juara."],
    ["foto/foto32.jpg", "Manyun level: bikin aku pengen cubit pipinya (pelan-pelan aja)."],
    ["foto/foto33.jpg", "Kemeja garis-garis, senyumnya nggak pernah garis-garis — selalu tulus."],
    ["foto/foto34.jpg", "Seragam hitam lagi — kali ini senyumnya lebih berani."],
    ["foto/foto35.jpg", "Nama di dada boleh kecil, tempatmu di hatiku yang besar."],
    ["foto/foto36.jpg", "Kita, di suatu malam. Baju batikku + kamu = foto favorit kita. 🤎"],
    ["foto/foto37.jpg", "Rambut cokelat, dinding daun — segar kayak pagi pertama kita jalan bareng."],
    ["foto/foto38.jpg", "Rol rambut mode ON — lucunya nggak pakai filter."],
    ["foto/foto39.jpg", "Bendera di pipi, merdeka di hati — merdeka juga milikin kamu. 🇮🇩"],
    ["foto/foto40.jpg", "Name tag-nya SHALMA, tapi panggilanku tetap: Mi Amor."],
    ["foto/foto41.jpg", "Bando pom-pom + bendera kecil — semangat kemerdekaan paling manis."],
    ["foto/foto42.jpg", "Bando jerapah di taman — tinggi-tinggi tetap imut. 🦒"],
    ["foto/foto43.jpg", "Dikelilingi boneka pun, yang paling pengen aku peluk tetap kamu."],
    ["foto/foto44.jpg", "Jerapah, bebek, boneka — dan satu bintang utama di tengahnya."],
    ["foto/foto45.jpg", "Mirror selfie full body — outfit check lolos, cantik check dobel."],
    ["foto/foto46.jpg", "Versi lain dari senyum yang sama — dan aku tetap jatuh cinta lagi."],
    ["foto/foto47.jpg", "Bando jerapah versi screenshot — gemasnya nggak luntur."],
    ["foto/foto48.jpg", "Belanjaan boleh banyak, yang paling berharga tetap yang duduk di tengah. 🛍️"],
    ["foto/foto49.jpg", "Dress bunga-bunga, yang mekar paling indah tetap senyum kamu."],
    ["foto/foto50.jpg", "Satu lagi bunga yang sama — sengaja, biar aku bisa lihat lebih lama."],
    ["foto/foto51.jpg", "Senyum scrunch pakai baju biru — definisi gemas maksimal."],
    ["foto/foto52.jpg", "Sweater putih, dinding abu — kamu pelangi di foto yang tenang."],
    ["foto/foto53.jpg", "Mirror selfie di Wingstop — tempat banyak cerita kita mulai. 🪞"],
    ["foto/foto54.jpg", "Sweater krem di cermin mall — candid versi elegan."],
    ["foto/foto55.jpg", "SHALMA lagi — kali ini lebih dekat, dan aku makin yakin."],
    ["foto/foto56.jpg", "Merem aja cantik. Dunia memang nggak adil, dan aku bersyukur karenanya."],
    ["foto/foto57.jpg", "Duduk di karpet main, kaos Wingstop — versi rumahan favoritku."],
    ["foto/foto58.jpg", "Kita. Duck face dia, muka pasrahku — komposisi sempurna. 🦆"],
    ["foto/foto59.jpg", "Kita lagi — kali ini dia melet, aku tetap di sampingnya. Selalu."],
    ["foto/foto60.jpg", "Senyum selebar ini cuma muncul kalau kita lagi bareng. 🤎"],
    ["foto/foto61.jpg", "Tangannya di pipi, hatiku di tangannya. Cie."],
    ["foto/foto62.jpg", "Blush on + navy — pipi merona ini penyebab aku susah tidur."],
    ["foto/foto63.jpg", "Ngemil kerupuk malam-malam, profil sampingnya tetap sinematik."],
    ["foto/foto64.jpg", "Lagi ngunyah aja ekspresinya bisa selucu ini."],
    ["foto/foto65.jpg", "Manyun sambil pegang kerupuk — jangan diganggu, lagi serius (gemas)."],
    ["foto/foto66.jpg", "Close-up ngemil — detail kecil yang bikin aku makin sayang."],
    ["foto/foto67.jpg", "Jepit bunga pink + kerupuk — malam sederhana yang sempurna."],
    ["foto/foto68.jpg", "Kita di bawah tenda marun — versi full-nya. Lengan batikku, jam tanganku, dan manyunnya dia. 🤎"],
    ["foto/foto69.jpg", "Kita lagi — kali ini tawanya lepas banget. Nular, kan?"],
    ["foto/foto70.jpg", "Peace dari pinggir pagar — sesi ngemil resmi dibuka. ✌️"],
    ["foto/foto71.jpg", "Kepala miring, kerupuk di tangan — pose andalan sesi ngemil."],
    ["foto/foto72.jpg", "Profil ngunyah part dua — tetap sinematik, tetap lapar."],
    ["foto/foto73.jpg", "Senyum lebar sambil pegang kerupuk — bahagia itu sederhana."],
    ["foto/foto74.jpg", "Kita — senyum lembutnya dia di sampingku. Malam itu sempurna."],
    ["foto/foto75.jpg", "Kita — dia melet lagi. Aku nggak akan pernah bosan sama ekspresi ini."],
    ["foto/foto76.jpg", "Kita — duck face close-up. Bukti kita memang sefrekuensi."],
    ["foto/foto77.jpg", "Kepang samping + kemeja garis — manisnya level baru. 🌿"],
    ["foto/foto78.jpg", "Mirror selfie navy — kamar mandi pun jadi studio kalau modelnya kamu."],
    ["foto/foto79.jpg", "Rebahan manyun di kasur — pengen aku temenin rebahannya, jujur."],
    ["foto/foto80.jpg", "Kasur yang sama, senyum yang baru — mood-nya naik gara-gara ingat aku, kan?"],
    ["foto/foto81.jpg", "Cahaya jendela kafe + kamu = lukisan yang hidup."],
    ["foto/foto82.jpg", "Dinding pastel geometris, tapi yang paling berwarna tetap kamu."],
    ["foto/foto83.jpg", "Varian dinding yang sama — aku koleksi semua versimu."],
    ["foto/foto84.jpg", "Di gudang Wingstop, di antara kardus Coca-Cola — di sinilah salah satu bab kita ditulis."],
    ["foto/foto85.jpg", "Kenalin: anak bulu kita. Matanya dua warna — biru dan amber — unik kayak keluarga kecil kita. 🐱"],
    ["foto/foto86.jpg", "Anak bulu lagi jadi bintang utama, ibunya rebahan di belakang. Keluarga kecil kita, lengkap. 🤎"],
    ["foto/foto87.jpg", "Anak bulu tidur di dada ibunya. Pemandangan paling damai di dunia. 😴🐱"],
    ["foto/foto88.jpg", "Gudang Wingstop lagi — SYALMA di name tag, senyum di wajah. Dua-duanya favoritku."],
    ["foto/foto89.jpg", "Satu lagi dari gudang — stok boleh numpuk, sayangku ke kamu lebih numpuk."],
    ["foto/foto90.jpg", "Mode serius di gudang… tetap aja manis."],
    ["foto/foto91.jpg", "Manyun di gudang — shift boleh berat, asal pulangnya ke aku."],
    ["foto/foto92.jpg", "Selfie miring di perjalanan — senyumnya yang bikin lurus hariku."],
    ["foto/foto93.jpg", "Di warung, tangan di kepala — mikirin aku ya? Ngaku."],
    ["foto/foto94.jpg", "Kita dari angle bawah — lampu plafon jadi saksi, kita tetap bintang utamanya. 🤎"],
    ["foto/foto95.jpg", "Tawa paling lepas di warung bakso — ini dia bahagia versi paling jujur."],
    ["foto/foto96.jpg", "Bersandar di bahuku — versi klasik hitam putih, kayak cinta kita: timeless. 🤎"],
    ["foto/foto97.jpg", "Tidur sedalam ini, semoga mimpinya aku lagi. Selamat tidur, cantikku. 😴"],
    ["foto/foto98.jpg", "Candid di meja minimarket — lagi nunggu, tetap aja aku yang beruntung bisa lihat."],
    ["foto/foto99.jpg", "Raglan cokelat-krem + senyum scrunch — paket gemas lengkap."],
    ["foto/foto100.jpg", "Versi lain raglan yang sama — aku simpan semua, nggak ada yang kebuang."],
    ["foto/foto101.jpg", "Pegang Mixue kayak piala — karena habis ini dia milikku (minumannya. Kamunya juga.)"],
    ["foto/foto102.jpg", "Nyedot Mixue, pipi kempot — definisi bahagia yang sederhana."],
    ["foto/foto103.png", "Edisi spesial: Pocoyo aja megangin foto kamu. Koleksi langka, cuma ada di galeri kita. 💙"],
    ["foto/foto104.jpg", "Mirror selfie di mall, pose peace — damai banget hatiku lihatnya. ✌️"],
    ["foto/foto105.jpg", "Ketawa merem pakai baju ungu di kasur — obat penenang terbaik (buat aku yang lihat)."],
    ["foto/foto106.jpg", "Foto ini pernah jadi status WhatsApp-ku — biar satu dunia tahu siapa mi amor-ku. 💜"],
    ["foto/foto107.jpg", "Kaget nutup mulut pakai tangan — pasti habis aku gombalin."],
    ["foto/foto108.jpg", "Nyedot minuman biru, bantal dino di belakang — segar di luar, hangat di hati."],
    ["foto/foto109.jpg", "Es krim di Alfamart — meja merah ini saksi banyak tawa kita."],
    ["foto/foto110.jpg", "Momen es krim yang sama dari angle lain — sengaja disimpan dua-duanya."],
    ["foto/foto111.jpg", "Kantin kampus, makeup rapi, blus biru — calon psikolog paling bersinar."],
    ["foto/foto112.jpg", "Selfie mall kehangatan maksimal — kayak pelukannya, selalu hangat."],
    ["foto/foto113.jpg", "Piyama hijau + boneka bebek — versi rumahan yang paling aku rindukan."],
    ["foto/foto114.jpg", "Blus ruffle biru di bantal merah — rebahan pun tetap fotogenik."],
    ["foto/foto115.jpg", "Lanyard REGULER, tapi kamu nggak pernah reguler di mataku — selalu spesial."]
  ]
};

// Maskot Bubu Dudu yang dipakai di berbagai tempat
const BUBU = {
  rain: ["bubu/bubu-peluk.gif", "bubu/bubu-cium2.gif", "bubu/bubu-halo.gif", "bubu/bubu-santai.gif", "bubu/bubu-pocky.gif", "bubu/bubu-cium3.gif", "bubu/bubu-lucu.gif", "bubu/bubu-kue.gif"],
  hunt: ["bubu/bubu-makan.gif", "bubu/bubu-main.gif", "bubu/bubu-boba.gif", "bubu/bubu-santai.gif", "bubu/bubu-insomnia.gif", "bubu/bubu-kue.gif", "bubu/bubu-lucu.gif", "bubu/bubu-ngantuk.gif", "bubu/bubu-intip.gif", "bubu/bubu-makan2.gif"],
  wrong: ["bubu/bubu-khawatir.gif", "bubu/bubu-sedih.gif", "bubu/bubu-datar.gif"]
};

// ===== Latar hati interaktif (particles.js, asli) =====
const particlesConfig = {
  particles: {
    number: { value: 32, density: { enable: true, value_area: 900 } },
    color: { value: "#ffffff" },
    shape: { type: "image", image: { src: "heart.png", width: 50, height: 50 } },
    opacity: { value: 0.5, random: true, anim: { enable: true, speed: 0.6, opacity_min: 0.2, sync: false } },
    size: { value: 14, random: true, anim: { enable: false } },
    line_linked: { enable: true, distance: 120, color: "#e8a0b4", opacity: 0.3, width: 1 },
    move: { enable: true, speed: 1.6, direction: "none", random: true, straight: false, out_mode: "out", bounce: false }
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "grab" },
      onclick: { enable: true, mode: "push" },
      resize: true
    },
    modes: {
      grab: { distance: 160, line_linked: { opacity: 0.6 } },
      push: { particles_nb: 3 }
    }
  },
  retina_detect: true
};

if (typeof particlesJS !== "undefined") {
  particlesJS("particles-js", particlesConfig);
}

// ===== Tema warna (basis krem Bubu selalu tetap; tema menggeser aksen) =====
const themes = {
  krem:    { c1: "#fff8ee", c2: "#ffe3ee", c3: "#ffd9a0", c4: "#fff3d6", accent: "#b07d4f", deep: "#8a5a33", ink: "#6b4423", soft: "#8a5a33", pink: "#ffc7d6", pinkdeep: "#ff8fab", butter: "#ffe3a3", border: "#dcb98f", base2: "#ffd9e3", card: "#fffcf6" },
  pink:    { c1: "#fff8ee", c2: "#ffd6e7", c3: "#ffb3cd", c4: "#fff0f5", accent: "#b07d4f", deep: "#96506b", ink: "#6d3a4a", soft: "#a05c74", pink: "#ffc7d6", pinkdeep: "#ff6b9d", butter: "#ffe3ee", border: "#e3a8bf", base2: "#ffc7d6", card: "#fffafc" },
  cokelat: { c1: "#fdf3e3", c2: "#f3e2c7", c3: "#e8c39e", c4: "#f7ead2", accent: "#8a5a33", deep: "#6f4525", ink: "#54371d", soft: "#7c4a21", pink: "#f2c4ce", pinkdeep: "#e58aa5", butter: "#eecfa3", border: "#b98d5f", base2: "#e8c39e", card: "#fffaf0" },
  kuning:  { c1: "#fffaf0", c2: "#fff3d6", c3: "#ffe3a3", c4: "#fff8e1", accent: "#b07d4f", deep: "#8a5a33", ink: "#6b4423", soft: "#96702f", pink: "#ffe9b8", pinkdeep: "#f0a13c", butter: "#ffd76e", border: "#e0c07a", base2: "#ffe9b8", card: "#fffdf6" },
  sunset:  { c1: "#fff8ee", c2: "#ffd9c9", c3: "#ffb199", c4: "#fff0e6", accent: "#b0603f", deep: "#96422a", ink: "#6e3524", soft: "#a05a41", pink: "#ffc9b8", pinkdeep: "#ff6a5c", butter: "#ffd9a0", border: "#dfa184", base2: "#ffc9b0", card: "#fffaf6" },
  ocean:   { c1: "#f4fbff", c2: "#e2f3ff", c3: "#bfe3ff", c4: "#eafaff", accent: "#4a7d9b", deep: "#35617c", ink: "#33566e", soft: "#4a7d9b", pink: "#bfe6f5", pinkdeep: "#4facfe", butter: "#d6f0ff", border: "#a8c8dc", base2: "#cfeaff", card: "#fbfdff" },
  peach:   { c1: "#fff8ee", c2: "#ffe0d1", c3: "#ffb199", c4: "#fff3ea", accent: "#b0603f", deep: "#a03c50", ink: "#70303e", soft: "#a05a68", pink: "#ffd0c2", pinkdeep: "#ff5c7a", butter: "#ffe0b8", border: "#e0a48f", base2: "#ffd0bd", card: "#fffaf6" },
  lavender:{ c1: "#faf7ff", c2: "#eee4ff", c3: "#d5b8f0", c4: "#f6ecff", accent: "#8a6bb0", deep: "#6d4f96", ink: "#4e3a6e", soft: "#7a5a9e", pink: "#e3d0ff", pinkdeep: "#a18cd1", butter: "#f3e2ff", border: "#c3a9e0", base2: "#e6d4ff", card: "#fdfaff" },
  mint:    { c1: "#f4fff8", c2: "#dcffec", c3: "#a9f0cd", c4: "#eafff3", accent: "#3f8a6b", deep: "#2c6e52", ink: "#2c5543", soft: "#3f8a6b", pink: "#c8f5e0", pinkdeep: "#43c98a", butter: "#e2ffe9", border: "#9fd4b8", base2: "#c9f7dd", card: "#fbfffc" },
  night:   { c1: "#4a3520", c2: "#3a2a1a", c3: "#5a4230", c4: "#2e2013", accent: "#d9a05f", deep: "#f0c384", ink: "#ffe9d0", soft: "#e8c39e", pink: "#8a5a44", pinkdeep: "#ff9e7a", butter: "#a87c4f", border: "#8a6844", base2: "#2e2013", card: "#5a4230" }
};

function applyTheme(t) {
  const root = document.documentElement.style;
  root.setProperty("--c1", t.c1);
  root.setProperty("--c2", t.c2);
  root.setProperty("--c3", t.c3);
  root.setProperty("--c4", t.c4);
  root.setProperty("--accent", t.accent);
  root.setProperty("--accent-deep", t.deep);
  root.setProperty("--ink", t.ink);
  root.setProperty("--ink-soft", t.soft);
  root.setProperty("--pink", t.pink);
  root.setProperty("--pink-deep", t.pinkdeep);
  root.setProperty("--butter", t.butter);
  root.setProperty("--border-soft", t.border);
  root.setProperty("--base2", t.base2);
  root.setProperty("--card", t.card);
}

function lighten(hex, amount) {
  const num = parseInt(hex.replace("#", ""), 16);
  let r = (num >> 16) + amount;
  let g = ((num >> 8) & 0x00ff) + amount;
  let b = (num & 0x0000ff) + amount;
  r = Math.max(Math.min(255, r), 0);
  g = Math.max(Math.min(255, g), 0);
  b = Math.max(Math.min(255, b), 0);
  return "#" + (0x1000000 + r * 0x10000 + g * 0x100 + b).toString(16).slice(1);
}

function customThemeFrom(hex) {
  const base = Object.assign({}, themes.krem);
  base.pinkdeep = hex;
  base.accent = lighten(hex, -60);
  base.deep = lighten(hex, -90);
  base.pink = lighten(hex, 90);
  base.c2 = lighten(hex, 110);
  base.base2 = lighten(hex, 80);
  return base;
}

// Tema tersimpan
(function restoreTheme() {
  try {
    const saved = localStorage.getItem("sc_theme");
    if (saved && themes[saved]) applyTheme(themes[saved]);
    else if (saved && saved.charAt(0) === "#") applyTheme(customThemeFrom(saved));
  } catch (e) { /* abaikan */ }
})();

// ===== Pesan sesuai jam dibuka (asli) =====
const timeSlots = [
  { max: 4, title: "Selamat Dini Hari", message: "Udah larut banget nih. Kalau masih kebangun mikirin banyak hal, gapapa kok. Aku di sini kalau kamu butuh cerita." },
  { max: 10, title: "Selamat Pagi, Sayang", message: "Selamat pagi cintaku, semangat aktifitas hari ini ya." },
  { max: 15, title: "Selamat Siang, Sayang", message: "Selamat siang, jangan lupa makan ya. Sisa hari ini semoga lancar-lancar aja." },
  { max: 18, title: "Selamat Sore, Sayang", message: "Sore-sore gini enaknya rebahan bentar, tarik napas, ngecas energi buat nanti malam." },
  { max: 22, title: "Selamat Malam, Sayang", message: "Selamat malam sayang, makasih ya udah ngelewatin hari ini dengan baik." },
  { max: 24, title: "Selamat Istirahat", message: "Selamat istirahat sayangku cintakuu, aku bangga sama kamu. Love u." }
];

function messageForHour(h) {
  for (let i = 0; i < timeSlots.length; i++) {
    if (h < timeSlots[i].max) return timeSlots[i];
  }
  return timeSlots[timeSlots.length - 1];
}

function greetLabelFor(h) {
  if (h < 4) return "Tengah malam";
  if (h < 10) return "Selamat pagi";
  if (h < 15) return "Selamat siang";
  if (h < 18) return "Selamat sore";
  return "Selamat malam";
}

// ===== Jam real-time + sapaan (asli) =====
const clockTimeEl = document.getElementById("clockTime");
const clockGreetEl = document.getElementById("clockGreet");
const timeTitleEl = document.getElementById("timeTitle");
const timeMessageEl = document.getElementById("timeMessage");

function pad2(n) { return n.toString().padStart(2, "0"); }

function updateClock() {
  const now = new Date();
  if (clockTimeEl) clockTimeEl.textContent = pad2(now.getHours()) + ":" + pad2(now.getMinutes()) + ":" + pad2(now.getSeconds());
  if (clockGreetEl) clockGreetEl.textContent = greetLabelFor(now.getHours());
}

function updateGreetingCard() {
  const slot = messageForHour(new Date().getHours());
  if (timeTitleEl) timeTitleEl.textContent = slot.title;
  if (timeMessageEl) timeMessageEl.textContent = slot.message;
}

updateClock();
updateGreetingCard();
setInterval(updateClock, 1000);
setInterval(updateGreetingCard, 60000);

// ===== Hitung hari bareng + hitung mundur anniversary =====
const ANNIV_DATE = new Date(CONFIG.ANNIVERSARY.year, CONFIG.ANNIVERSARY.month - 1, CONFIG.ANNIVERSARY.day);

function daysTogether() {
  const now = new Date();
  const start = new Date(ANNIV_DATE.getFullYear(), ANNIV_DATE.getMonth(), ANNIV_DATE.getDate());
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.floor((today - start) / 86400000);
}

function updateCounters() {
  const d = daysTogether();
  const daysCounterEl = document.getElementById("daysCounter");
  if (daysCounterEl && d >= 0) daysCounterEl.textContent = "Hari ke-" + (d + 1) + " kita bareng 🤍 (" + d + " hari penuh)";
  const shareDays = document.getElementById("shareDays");
  if (shareDays && d >= 0) shareDays.textContent = "Sudah " + d + " hari bersama ❤️ sejak 23 November 2023";
  const cd = document.getElementById("annivCountdown");
  if (cd) {
    const now = new Date();
    let next = new Date(now.getFullYear(), CONFIG.ANNIVERSARY.month - 1, CONFIG.ANNIVERSARY.day);
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (today.getTime() === next.getTime()) {
      cd.textContent = "Hari ini anniversary kita! 🎉🤎";
    } else {
      if (today > next) next = new Date(now.getFullYear() + 1, CONFIG.ANNIVERSARY.month - 1, CONFIG.ANNIVERSARY.day);
      const sisa = Math.floor((next - today) / 86400000);
      const ke = next.getFullYear() - CONFIG.ANNIVERSARY.year;
      cd.textContent = "Menuju anniversary ke-" + ke + " (" + CONFIG.ANNIVERSARY.day + " November " + next.getFullYear() + "): " + sisa + " hari lagi 🎈";
    }
  }
}

updateCounters();
setInterval(updateCounters, 60000);

// ===== Cerita kecil yang pelan-pelan makin dalam (asli) =====
const quoteStages = [
  [
    "Nggak semua proses harus selesai hari ini. Yang penting, kamu nggak berhenti.",
    "Pelan-pelan aja. Nggak ada yang salah dengan mengambil waktu untuk bernapas.",
    "Setiap langkah kecil yang kamu ambil sekarang, tetap punya arti.",
    "Hari ini nggak harus sempurna supaya tetap menjadi hari yang berarti.",
    "Boleh istirahat sebentar. Kamu nggak harus selalu bergerak cepat.",
    "Nikmati hal-hal kecil hari ini. Kadang yang sederhana justru paling menenangkan.",
    "Kamu nggak perlu membandingkan langkahmu dengan langkah siapa pun.",
    "Ada hari untuk berlari, ada hari untuk berjalan, dan ada hari untuk sekadar bertahan.",
    "Nggak apa-apa kalau semuanya belum terlihat jelas. Pelan-pelan juga akan menemukan arahnya.",
    "Nggak semua hari harus terasa spesial buat tetap berarti.",
    "Kadang yang paling berat itu hal kecil yang keliatannya sepele buat orang lain.",
    "Capek itu bukan tanda kamu menyerah, itu tanda kamu udah berusaha keras.",
    "Progres nggak selalu keliatan dari luar. Tapi itu tetap progres.",
    "Nggak semua orang harus paham jalan yang kamu ambil. Cukup kamu yang tahu itu.",
    "Hari yang biasa-biasa aja juga tetap layak disyukuri.",
    "Nggak ada yang salah kalau kamu butuh waktu lebih lama dari orang lain.",
    "Berhenti sebentar bukan berarti kalah. Itu cuma jeda buat lanjut lagi.",
    "Kamu boleh nggak tahu jawabannya sekarang. Nggak semua pertanyaan harus langsung kejawab."
  ],
  [
    "Kamu nggak telat. Kamu cuma sedang berjalan di jalanmu sendiri.",
    "Kadang hidup memang kasih jeda, bukan untuk menghentikanmu, tapi supaya kamu punya waktu untuk bernapas.",
    "Boleh kecewa, boleh bingung, boleh merasa capek. Semua perasaan itu nggak membuatmu jadi lebih lemah.",
    "Kamu sudah melewati banyak hal yang dulu mungkin kamu kira nggak akan sanggup.",
    "Kalau hari ini terasa berat, jangan paksa dirimu memikirkan semuanya sekaligus.",
    "Satu hal kecil yang kamu lakukan hari ini sudah cukup untuk membuatmu tetap maju.",
    "Nggak semua hal baik datang sesuai jadwal. Beberapa memang butuh waktu.",
    "Percaya deh, hal-hal yang kamu usahakan dengan tulus nggak pernah benar-benar sia-sia.",
    "Suatu hari nanti kamu mungkin akan melihat masa ini dengan senyum dan bilang, ternyata aku bisa melewatinya.",
    "Nggak semua luka harus buru-buru sembuh. Ada yang emang butuh waktu, dan itu wajar.",
    "Kamu nggak harus punya alasan besar buat berhak istirahat.",
    "Ragu itu manusiawi. Bukan berarti kamu nggak mampu.",
    "Kamu boleh nangis kalau memang itu yang kamu butuh hari ini.",
    "Nggak semua hal harus langsung dimengerti sekarang. Beberapa jawaban datang belakangan.",
    "Apa yang kamu lewatin sekarang, suatu hari bakal jadi bagian dari cerita kamu yang kuat.",
    "Kamu nggak perlu terburu-buru baik-baik aja cuma biar orang lain nyaman.",
    "Setiap kali kamu bangun lagi setelah jatuh, itu udah cukup buat dibanggain."
  ],
  [
    "Kalau suatu hari kamu lupa betapa berharganya dirimu, biar aku yang ngingetin.",
    "Aku bangga sama kamu, bahkan di hari ketika kamu sendiri belum bisa bangga sama dirimu.",
    "Kamu nggak harus selalu kelihatan kuat di depanku. Jadi dirimu sendiri aja, itu sudah cukup.",
    "Aku nggak cuma mau ada ketika semuanya berjalan baik. Hari-hari yang berat juga tetap boleh kamu bagi sama aku.",
    "Kalau kamu butuh waktu untuk menemukan semangatmu lagi, aku nggak akan buru-buru.",
    "Aku mungkin nggak bisa menyelesaikan semua yang kamu rasakan, tapi aku bisa nemenin kamu melewatinya.",
    "Nggak perlu punya semua jawaban sekarang. Yang penting kamu tahu, kamu nggak sendirian.",
    "Aku akan tetap jadi tempat kamu cerita, bahkan untuk hal-hal yang menurutmu kecil.",
    "Aku percaya sama kamu, termasuk saat kamu sedang ragu sama dirimu sendiri.",
    "Kalau ada hari kamu ngerasa belum sesuai harapan, buat aku kamu tetap orang yang aku banggain.",
    "Aku nggak butuh kamu selalu berhasil buat tetap sayang sama kamu.",
    "Aku nggak keberatan nunggu sabar sampai kamu siap lagi.",
    "Aku tahu kamu udah berusaha, meskipun hasilnya belum sesuai yang kamu mau.",
    "Kamu nggak sendirian ngadepin ini. Ada aku yang bakal terus di samping kamu.",
    "Buat aku, kamu tetap berharga, terlepas dari apapun yang terjadi.",
    "Aku bakal tetap ada, entah kamu lagi di titik terbaik atau lagi struggling.",
    "Nggak peduli seberapa lama kamu butuh waktu, aku tetap nunggu di sini."
  ]
];

const closingMessages = [
  "Aku cuma mau kamu ingat satu hal: kamu nggak harus menjadi versi terbaikmu setiap hari. Kadang cukup menjadi versi dirimu yang tetap memilih untuk mencoba lagi. Dan kalau suatu hari langkahmu terasa berat, istirahatlah. Aku tetap di sini.",
  "Mungkin nggak semua hari akan terasa mudah. Tapi aku harap, setiap kali kamu membuka halaman ini, kamu ingat kalau ada seseorang yang selalu melihat sisi baik dalam dirimu. Nggak peduli seberapa jauh kamu merasa sudah berjalan, kamu tetap layak dihargai, disayangi, dan dibanggakan.",
  "Kalau suatu hari nanti kamu membaca ini lagi, aku harap kamu sedang tersenyum. Tapi kalau ternyata belum, nggak apa-apa juga. Kamu nggak perlu memaksa semuanya baik-baik saja. Ambil napas, pelan-pelan, lalu lanjut ketika kamu sudah siap. Aku percaya kamu akan sampai.",
  "Aku nggak tahu seperti apa cerita kita nanti, tapi untuk sekarang aku cuma ingin menemani kamu menjalani hari-hari yang ada. Yang ringan kita nikmati, yang berat kita lewati pelan-pelan. Kamu nggak harus menghadapi semuanya sendirian.",
  "Dan kalau suatu saat kamu merasa perjalananmu terlalu panjang, lihat lagi sejauh apa kamu sudah sampai. Jangan cuma melihat tempat yang belum kamu capai. Ada banyak hal yang sudah kamu lewati, banyak hal yang sudah kamu pelajari, dan banyak alasan untuk tetap percaya pada dirimu sendiri."
];

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ===== Rotasi quote bertahap (asli) =====
const quoteEl = document.getElementById("quoteText");
let storyStage = 0;
let storyIndex = 0;
let storyQuotes = shuffle(quoteStages[0]);
let closingIndex = 0;
let quoteCount = 0;

function showStoryText(text, isClosing = false) {
  if (!quoteEl) return;
  quoteEl.style.opacity = 0;
  quoteEl.style.transform = "translateY(8px)";
  setTimeout(function () {
    quoteEl.textContent = text;
    quoteEl.style.fontStyle = isClosing ? "normal" : "italic";
    quoteEl.style.fontSize = isClosing ? "0.9rem" : "";
    quoteEl.style.lineHeight = isClosing ? "1.75" : "";
    quoteEl.style.opacity = 1;
    quoteEl.style.transform = "translateY(0)";
  }, 350);
}

function showStoryQuote() {
  if (!quoteEl) return;
  if (quoteCount > 0 && quoteCount % 4 === 0 && storyStage < 2) {
    storyStage++;
    storyIndex = 0;
    storyQuotes = shuffle(quoteStages[storyStage]);
  }
  if (quoteCount > 0 && quoteCount % 13 === 0) {
    showStoryText(closingMessages[closingIndex], true);
    closingIndex = (closingIndex + 1) % closingMessages.length;
    storyStage = 0;
    storyIndex = 0;
    storyQuotes = shuffle(quoteStages[0]);
  } else {
    showStoryText(storyQuotes[storyIndex], false);
    storyIndex = (storyIndex + 1) % storyQuotes.length;
  }
  quoteCount++;
}

showStoryQuote();
setInterval(showStoryQuote, 6000);

// ===== Kutipan romantis harian =====
const DAILY_QUOTES = [
  "Sayang itu bukan soal seberapa sering kita ketemu, tapi seberapa sering aku mikirin kamu di antara pertemuan itu.",
  "Kamu adalah bab favoritku di buku yang nggak pernah bosan kubaca ulang.",
  "Kalau bintang bisa bicara, mereka pasti iri — ada yang lebih bersinar dari mereka di bumi ini: kamu.",
  "Rumah bukan tempat. Rumah itu kamu, di mana pun kamu berada.",
  "Aku nggak janji hidup kita selalu mudah. Aku janji kamu nggak akan ngejalaninnya sendirian.",
  "Senyummu adalah notifikasi favoritku, dan nggak akan pernah aku mute.",
  "Dari sekian miliar orang, semesta mempertemukanku sama kamu. Itu bukan kebetulan — itu keberuntungan.",
  "Capekku hilang separuh cuma dengan dengar kabar kamu baik-baik aja.",
  "Kamu bukan cuma pacarku. Kamu sahabat, rumah, dan alasan aku pengen jadi lebih baik.",
  "Setiap hari bersamamu adalah halaman baru yang pengen aku baca pelan-pelan, biar nggak cepat habis.",
  "Jarak cuma angka. Yang jauh itu kalau hati kita berhenti saling nyari — dan itu nggak akan terjadi.",
  "Aku suka caramu tertawa di momen paling sederhana. Di situ aku tahu, bahagia itu ternyata murah.",
  "Kalau aku dikasih satu permintaan, aku nggak minta banyak: cuma pengen nemenin kamu di semua versi hidupmu.",
  "Kamu adalah tenangku di hari yang ribut, dan semangatku di hari yang berat.",
  "Dulu aku kira foto pertama kita cuma foto biasa. Sekarang aku tahu: itu hari pertama dari cerita terbaikku.",
  "Sayangku ke kamu itu kayak playlist lagu kita — diputar ulang berapa kali pun nggak pernah bosan."
];

(function showDailyQuote() {
  const el = document.getElementById("dailyQuote");
  if (!el) return;
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / 86400000);
  el.textContent = "“" + DAILY_QUOTES[dayOfYear % DAILY_QUOTES.length] + "”";
})();

// ===== Mesin efek: confetti, hujan stiker, kembang api =====
const CONFETTI_COLORS = ["#ff8fab", "#ffc7d6", "#ffe3a3", "#b07d4f", "#fff3d6", "#ff6b9d"];

function spawnConfetti(count) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "confetti-piece";
    el.style.left = Math.random() * 100 + "vw";
    el.style.top = "-20px";
    el.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    el.style.setProperty("--cx", (Math.random() * 160 - 80) + "px");
    el.style.animationDuration = (2.4 + Math.random() * 1.8) + "s";
    el.style.animationDelay = (Math.random() * 0.4) + "s";
    if (Math.random() > 0.5) el.style.borderRadius = "50%";
    document.body.appendChild(el);
    el.addEventListener("animationend", function () { el.remove(); });
  }
}

function bearRain(count) {
  const layer = document.getElementById("rainLayer");
  if (!layer) return;
  for (let i = 0; i < count; i++) {
    const item = document.createElement("span");
    item.className = "rain-item";
    const size = 44 + Math.random() * 46;
    item.style.width = size + "px";
    item.style.left = Math.random() * 94 + "vw";
    item.style.animationDuration = (2.6 + Math.random() * 2.2) + "s";
    item.style.animationDelay = (Math.random() * 0.9) + "s";
    if (Math.random() < 0.35) {
      item.style.fontSize = size * 0.8 + "px";
      item.textContent = ["❤️", "💗", "💖", "🤎"][Math.floor(Math.random() * 4)];
    } else {
      const img = document.createElement("img");
      img.src = BUBU.rain[Math.floor(Math.random() * BUBU.rain.length)];
      img.alt = "";
      item.appendChild(img);
    }
    layer.appendChild(item);
    item.addEventListener("animationend", function () { item.remove(); });
  }
}

// Kembang api canvas
const fwCanvas = document.getElementById("fireworksCanvas");
const fwCtx = fwCanvas ? fwCanvas.getContext("2d") : null;
let fwParticles = [];
let fwRunning = false;
let fwRockets = null;

function fwResize() {
  if (!fwCanvas) return;
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
window.addEventListener("resize", fwResize);
fwResize();

function fwBurst(x, y) {
  const colors = ["#ff8fab", "#ffd76e", "#ff6b9d", "#fff3d6", "#e8a33d"];
  for (let i = 0; i < 42; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 3.6;
    fwParticles.push({
      x: x, y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.6,
      life: 1,
      decay: 0.008 + Math.random() * 0.012,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 2 + Math.random() * 2.4
    });
  }
  fwStart();
}

function fwStart() {
  if (fwRunning || !fwCtx) return;
  fwRunning = true;
  (function loop() {
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    fwParticles = fwParticles.filter(function (p) { return p.life > 0; });
    for (const p of fwParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.035;
      p.life -= p.decay;
      fwCtx.globalAlpha = Math.max(p.life, 0);
      fwCtx.fillStyle = p.color;
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fwCtx.fill();
    }
    fwCtx.globalAlpha = 1;
    if (fwParticles.length > 0 || fwRockets) {
      requestAnimationFrame(loop);
    } else {
      fwRunning = false;
      fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    }
  })();
}

function celebrateExplosion() {
  spawnConfetti(70);
  bearRain(16);
  fwBurst(window.innerWidth * (0.25 + Math.random() * 0.5), window.innerHeight * 0.32);
  setTimeout(function () { fwBurst(window.innerWidth * (0.2 + Math.random() * 0.6), window.innerHeight * 0.45); }, 350);
}

// ===== Gerbang passcode =====
const gateEl = document.getElementById("gate");
const gateDots = document.querySelectorAll("#gateDots .dot");
const gateMsg = document.getElementById("gateMsg");
const gateCard = document.querySelector(".gate-card");
const gateReaction = document.getElementById("gateReaction");
const gateSuccessBear = document.getElementById("gateSuccessBear");
let gateInput = "";
let wrongCount = 0;
const WRONG_MSGS = [
  "Yah, salah. Bubu & Dudu jadi khawatir tuh… coba ingat-ingat lagi 🤎",
  "Belum tepat, sayang. Petunjuknya: tanggal spesial kita (DDMM) 💌",
  "Hampir! Tanggal jadian kita, dua angka tanggal + dua angka bulan yaa",
  "Salah lagi… Bubu mulai sedih. Pelan-pelan, kamu pasti ingat 🥺"
];

function gateRender() {
  gateDots.forEach(function (dot, i) {
    dot.classList.toggle("filled", i < gateInput.length);
  });
}

function gateUnlock() {
  try { sessionStorage.setItem("sc_unlocked", "1"); } catch (e) { /* abaikan */ }
  if (gateMsg) gateMsg.textContent = "Bener! Itu tanggal kita 🤎 Selamat datang, Mi Amor!";
  if (gateReaction) gateReaction.hidden = true;
  if (gateSuccessBear) gateSuccessBear.hidden = false;
  celebrateExplosion();
  setTimeout(function () {
    if (gateEl) gateEl.classList.add("open");
    document.body.classList.remove("locked");
    startTypewriter();
    startPetals();
  }, 1300);
}

function gateWrong() {
  wrongCount++;
  if (gateCard) {
    gateCard.classList.remove("shake");
    void gateCard.offsetWidth;
    gateCard.classList.add("shake");
  }
  if (gateReaction) {
    gateReaction.src = BUBU.wrong[(wrongCount - 1) % BUBU.wrong.length];
    gateReaction.hidden = false;
  }
  if (gateSuccessBear) gateSuccessBear.hidden = true;
  if (gateMsg) gateMsg.textContent = WRONG_MSGS[(wrongCount - 1) % WRONG_MSGS.length];
  gateInput = "";
  setTimeout(gateRender, 250);
  if ("vibrate" in navigator) navigator.vibrate(80);
}

const gatePad = document.getElementById("gatePad");
if (gatePad) {
  gatePad.addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (!btn) return;
    const key = btn.getAttribute("data-key");
    if (key === "clear") gateInput = "";
    else if (key === "back") gateInput = gateInput.slice(0, -1);
    else if (gateInput.length < 4) gateInput += key;
    gateRender();
    if (gateInput.length === 4) {
      if (gateInput === CONFIG.PASSCODE) gateUnlock();
      else gateWrong();
    }
  });
}

document.addEventListener("keydown", function (e) {
  if (!gateEl || gateEl.classList.contains("open")) return;
  if (/^[0-9]$/.test(e.key) && gateInput.length < 4) {
    gateInput += e.key;
    gateRender();
    if (gateInput.length === 4) {
      if (gateInput === CONFIG.PASSCODE) gateUnlock();
      else gateWrong();
    }
  } else if (e.key === "Backspace") {
    gateInput = gateInput.slice(0, -1);
    gateRender();
  }
});

// ===== Efek ketik judul + kelopak jatuh di hero =====
let typewriterStarted = false;
function startTypewriter() {
  if (typewriterStarted) return;
  typewriterStarted = true;
  const el = document.getElementById("typewriter");
  if (!el) return;
  const text = "Semangat, Mi Amor ❤️";
  const chars = Array.from(text);
  let i = 0;
  (function tick() {
    if (i <= chars.length) {
      el.textContent = chars.slice(0, i).join("");
      i++;
      setTimeout(tick, 85);
    }
  })();
}

let petalsStarted = false;
function startPetals() {
  if (petalsStarted) return;
  petalsStarted = true;
  const layer = document.getElementById("petalLayer");
  if (!layer) return;
  const glyphs = ["💗", "🌸", "🤍", "💕", "🌷"];
  setInterval(function () {
    if (layer.childElementCount > 14) return;
    const p = document.createElement("span");
    p.className = "petal";
    p.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    p.style.left = Math.random() * 96 + "%";
    p.style.fontSize = (13 + Math.random() * 15) + "px";
    p.style.animationDuration = (5.5 + Math.random() * 4) + "s";
    layer.appendChild(p);
    p.addEventListener("animationend", function () { p.remove(); });
  }, 700);
}

// Status gerbang saat halaman dimuat
(function initGate() {
  let unlocked = false;
  try { unlocked = sessionStorage.getItem("sc_unlocked") === "1"; } catch (e) { /* abaikan */ }
  if (unlocked) {
    if (gateEl) gateEl.classList.add("open");
    startTypewriter();
    startPetals();
  } else {
    document.body.classList.add("locked");
  }
})();

// ===== Musik: pemutar lengkap (top bar + kartu player) =====
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicNext = document.getElementById("musicNext");
const playerToggle = document.getElementById("playerToggle");
const playerPrev = document.getElementById("playerPrev");
const playerNext = document.getElementById("playerNext");
const playerShuffle = document.getElementById("playerShuffle");
const trackTitle = document.getElementById("trackTitle");
const trackState = document.getElementById("trackState");
const progressFill = document.getElementById("progressFill");
const progressWrap = document.getElementById("progressWrap");
const startMusicBtn = document.getElementById("startMusicBtn");

let playlist = CONFIG.SONGS.slice();
let trackIndex = 0;
let shuffleOn = false;

function trackLabel() {
  const src = playlist[trackIndex];
  if (playlistMode === "lucu") {
    const t = CONFIG.LUCU.find(function (x) { return x.src === src; });
    return "🧸 " + (t ? t.title : src) + " (" + (trackIndex + 1) + "/" + playlist.length + ")";
  }
  const idx = CONFIG.SONGS.indexOf(src);
  return "Lagu " + (idx + 1) + " dari " + CONFIG.SONGS.length;
}

function setPlayingUI(isPlaying) {
  if (musicToggle) {
    musicToggle.textContent = isPlaying ? "❚❚" : "♪";
    musicToggle.classList.toggle("playing", isPlaying);
  }
  if (playerToggle) playerToggle.textContent = isPlaying ? "⏸" : "▶";
  if (trackState) trackState.textContent = isPlaying ? "sedang diputar 🎵" : "berhenti";
  if (trackTitle) trackTitle.textContent = trackLabel();
}

function loadTrack(index, autoplay) {
  trackIndex = ((index % playlist.length) + playlist.length) % playlist.length;
  bgMusic.src = playlist[trackIndex];
  if (trackTitle) trackTitle.textContent = trackLabel();
  if (autoplay) playMusic();
}

function playMusic() {
  bgMusic.play().then(function () { setPlayingUI(true); }).catch(function () { setPlayingUI(false); });
}

function pauseMusic() {
  bgMusic.pause();
  setPlayingUI(false);
}

function nextTrack() { loadTrack(trackIndex + 1, true); }
function prevTrack() { loadTrack(trackIndex - 1, true); }

if (bgMusic) {
  bgMusic.addEventListener("ended", nextTrack);
  bgMusic.addEventListener("timeupdate", function () {
    if (progressFill && bgMusic.duration) {
      progressFill.style.width = (bgMusic.currentTime / bgMusic.duration * 100) + "%";
    }
  });
}

if (musicToggle) musicToggle.addEventListener("click", function () { if (bgMusic.paused) playMusic(); else pauseMusic(); });
if (musicNext) musicNext.addEventListener("click", nextTrack);
if (playerToggle) playerToggle.addEventListener("click", function () { if (bgMusic.paused) playMusic(); else pauseMusic(); });
if (playerNext) playerNext.addEventListener("click", nextTrack);
if (playerPrev) playerPrev.addEventListener("click", prevTrack);
if (playerShuffle) {
  playerShuffle.addEventListener("click", function () {
    shuffleOn = !shuffleOn;
    playerShuffle.classList.toggle("active", shuffleOn);
    const current = playlist[trackIndex];
    playlist = shuffleOn ? shuffle(activeSongs()) : activeSongs();
    trackIndex = playlist.indexOf(current);
    if (trackTitle) trackTitle.textContent = trackLabel();
  });
}
if (progressWrap) {
  progressWrap.addEventListener("click", function (e) {
    if (!bgMusic.duration) return;
    const rect = progressWrap.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    bgMusic.currentTime = ratio * bgMusic.duration;
  });
}
if (startMusicBtn) {
  startMusicBtn.addEventListener("click", function () {
    playMusic();
    startMusicBtn.textContent = "🎵 Musiknya jalan buat kamu 🎵";
  });
}

// ===== Dua playlist: "Lagu Kita" & "Backsound Lucu" =====
let playlistMode = "kita";
try { if (localStorage.getItem("sc_plmode") === "lucu") playlistMode = "lucu"; } catch (e) { /* abaikan */ }

function activeSongs() {
  return playlistMode === "lucu"
    ? CONFIG.LUCU.map(function (t) { return t.src; })
    : CONFIG.SONGS.slice();
}

function syncPlButtons() {
  const k = document.getElementById("plKita");
  const l = document.getElementById("plLucu");
  if (k) k.classList.toggle("active", playlistMode === "kita");
  if (l) l.classList.toggle("active", playlistMode === "lucu");
}

function setPlaylistMode(mode) {
  if (mode === playlistMode) { syncPlButtons(); return; }
  const wasPlaying = bgMusic && !bgMusic.paused;
  playlistMode = mode;
  try { localStorage.setItem("sc_plmode", mode); } catch (e) { /* abaikan */ }
  playlist = shuffleOn ? shuffle(activeSongs()) : activeSongs();
  loadTrack(0, wasPlaying);
  syncPlButtons();
}

(function initPlaylistMode() {
  if (playlistMode === "lucu") playlist = activeSongs();
  const k = document.getElementById("plKita");
  const l = document.getElementById("plLucu");
  if (k) k.addEventListener("click", function () { setPlaylistMode("kita"); });
  if (l) l.addEventListener("click", function () { setPlaylistMode("lucu"); });
  syncPlButtons();
})();

loadTrack(0, false);
playMusic();

const startOnFirstInteraction = function () {
  if (bgMusic.paused) playMusic();
  document.removeEventListener("click", startOnFirstInteraction);
  document.removeEventListener("touchstart", startOnFirstInteraction);
};
document.addEventListener("click", startOnFirstInteraction);
document.addEventListener("touchstart", startOnFirstInteraction);

// ===== Game 1: Rangkai Buket =====
(function bouquetGame() {
  const items = document.querySelectorAll(".b-item");
  const basket = document.getElementById("basket");
  const basketItems = document.getElementById("basketItems");
  const basketCount = document.getElementById("basketCount");
  const done = document.getElementById("bouquetDone");
  if (!basket || !items.length) return;
  let placed = 0;
  const total = items.length;

  function place(item) {
    if (item.classList.contains("used")) return;
    item.classList.add("used");
    const s = document.createElement("span");
    s.textContent = item.getAttribute("data-item");
    basketItems.appendChild(s);
    placed++;
    basketCount.textContent = placed + " / " + total;
    if ("vibrate" in navigator) navigator.vibrate(15);
    if (placed === total) {
      done.hidden = false;
      celebrateExplosion();
      done.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  items.forEach(function (item) {
    item.addEventListener("click", function () { place(item); });
    item.addEventListener("pointerdown", function (e) {
      if (item.classList.contains("used")) return;
      item.classList.add("dragging");
      const move = function (ev) {
        const r = basket.getBoundingClientRect();
        basket.classList.toggle("over", ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom);
      };
      const up = function (ev) {
        item.classList.remove("dragging");
        basket.classList.remove("over");
        const r = basket.getBoundingClientRect();
        if (ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) place(item);
        item.removeEventListener("pointermove", move);
        item.removeEventListener("pointerup", up);
        item.removeEventListener("pointercancel", up);
      };
      item.addEventListener("pointermove", move);
      item.addEventListener("pointerup", up);
      item.addEventListener("pointercancel", up);
    });
  });
})();

// ===== Game 2: Cari Surat Tersembunyi =====
(function huntGame() {
  const grid = document.getElementById("huntGrid");
  const hint = document.getElementById("huntHint");
  const foundNote = document.getElementById("huntFound");
  if (!grid) return;
  const COLS = 4;
  const cells = [];
  const decoys = shuffle(BUBU.hunt.slice());
  const totalCells = 12;
  const envelopePos = Math.floor(Math.random() * totalCells);
  let photoPos = Math.floor(Math.random() * totalCells);
  if (photoPos === envelopePos) photoPos = (photoPos + 5) % totalCells;
  let found = false;

  function dist(a, b) {
    return Math.abs((a % COLS) - (b % COLS)) + Math.abs(Math.floor(a / COLS) - Math.floor(b / COLS));
  }

  for (let i = 0; i < totalCells; i++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "hunt-cell";
    if (i === envelopePos) {
      cell.innerHTML = '<span class="hunt-emoji">💌</span>';
      cell.setAttribute("aria-label", "Amplop tersembunyi");
    } else if (i === photoPos) {
      const img = document.createElement("img");
      img.src = "foto/foto18.jpg";
      img.className = "hunt-photo";
      img.alt = "Foto kecil Shalmaria";
      cell.appendChild(img);
      cell.setAttribute("aria-label", "Foto kecil tersembunyi");
    } else if (i % 3 === 2) {
      cell.innerHTML = '<span class="hunt-emoji">' + ["💗", "🌸", "🤎", "💕"][i % 4] + "</span>";
    } else {
      const img = document.createElement("img");
      img.src = decoys[i % decoys.length];
      img.alt = "";
      img.loading = "lazy";
      cell.appendChild(img);
    }
    (function (idx, el) {
      el.addEventListener("click", function () {
        if (idx === envelopePos) {
          if (found) return;
          found = true;
          el.classList.add("hit");
          hint.textContent = "KETEMU! 💌 Itu amplopnya — suratnya langsung kebuka di bawah ya…";
          bearRain(12);
          spawnConfetti(40);
          setTimeout(openLetter, 900);
        } else if (idx === photoPos) {
          el.classList.add("hit");
          if (foundNote) foundNote.hidden = false;
          hint.textContent = "Itu foto kecilmu! 📸 Amplopnya masih sembunyi, lanjut cari…";
        } else {
          el.classList.add("miss");
          const d = dist(idx, envelopePos);
          if (!found) {
            hint.textContent = d <= 1 ? "PANAS! 🔥 Deket banget, amplopnya di sebelah situ!" : d <= 2 ? "Anget… 🌤️ dikit lagi, coba yang deket-deket situ." : "Dingin… 🥶 masih jauh, coba sisi lainnya.";
          }
        }
      });
    })(i, cell);
    cells.push(cell);
    grid.appendChild(cell);
  }
})();

// ===== Amplop & surat =====
const envelopeEl = document.getElementById("envelope");
const letterEl = document.getElementById("letter");
let letterOpened = false;

function openLetter() {
  if (letterOpened) return;
  letterOpened = true;
  if (envelopeEl) envelopeEl.classList.add("opening");
  setTimeout(function () {
    if (letterEl) {
      letterEl.hidden = false;
      letterEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    bearRain(8);
  }, 550);
}

if (envelopeEl) {
  envelopeEl.addEventListener("click", openLetter);
  envelopeEl.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLetter(); }
  });
}

// ===== Galeri, lightbox, slideshow =====
let lightboxIndex = 0;

function buildGallery() {
  const gallery = document.getElementById("gallery");
  if (!gallery) return;
  CONFIG.PHOTOS.forEach(function (pair, i) {
    const fig = document.createElement("figure");
    fig.className = "polaroid" + (i === 0 ? " first" : "");
    const img = document.createElement("img");
    img.src = pair[0];
    img.alt = "Foto Shalmaria — " + pair[1];
    img.loading = "lazy";
    const cap = document.createElement("figcaption");
    cap.textContent = pair[1];
    fig.appendChild(img);
    fig.appendChild(cap);
    fig.addEventListener("click", function () { openLightbox(i); });
    gallery.appendChild(fig);
  });
}

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(i) {
  lightboxIndex = ((i % CONFIG.PHOTOS.length) + CONFIG.PHOTOS.length) % CONFIG.PHOTOS.length;
  if (lightboxImg) lightboxImg.src = CONFIG.PHOTOS[lightboxIndex][0];
  if (lightboxCaption) lightboxCaption.textContent = CONFIG.PHOTOS[lightboxIndex][1];
  if (lightbox) lightbox.classList.add("open");
}

function closeLightbox() { if (lightbox) lightbox.classList.remove("open"); }

buildGallery();

const lbClose = document.getElementById("lightboxClose");
const lbPrev = document.getElementById("lightboxPrev");
const lbNext = document.getElementById("lightboxNext");
if (lbClose) lbClose.addEventListener("click", closeLightbox);
if (lbPrev) lbPrev.addEventListener("click", function () { openLightbox(lightboxIndex - 1); });
if (lbNext) lbNext.addEventListener("click", function () { openLightbox(lightboxIndex + 1); });
if (lightbox) lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", function (e) {
  if (!lightbox || !lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
  if (e.key === "ArrowRight") openLightbox(lightboxIndex + 1);
});

// Slideshow otomatis
(function slideshow() {
  const img = document.getElementById("slideImg");
  const cap = document.getElementById("slideCaption");
  const toggle = document.getElementById("slideToggle");
  if (!img || !cap) return;
  let idx = 0;
  let playing = true;
  function show(n) {
    idx = ((n % CONFIG.PHOTOS.length) + CONFIG.PHOTOS.length) % CONFIG.PHOTOS.length;
    img.style.opacity = 0;
    setTimeout(function () {
      img.src = CONFIG.PHOTOS[idx][0];
      cap.textContent = CONFIG.PHOTOS[idx][1];
      img.style.opacity = 1;
    }, 380);
  }
  cap.textContent = CONFIG.PHOTOS[0][1];
  setInterval(function () { if (playing) show(idx + 1); }, 4000);
  if (toggle) {
    toggle.addEventListener("click", function () {
      playing = !playing;
      toggle.textContent = playing ? "⏸ Jeda Slideshow" : "▶ Putar Slideshow";
    });
  }
})();

// ===== Generator semangat & alasan =====
const SEMANGAT_LINES = [
  "Denger ya: kamu udah sejauh ini bukan karena kebetulan. Kamu kuat, dan aku saksi hidupnya.",
  "Kalau hari ini berat, bagi dua sama aku. Bahuku selalu kosong buat kamu bersandar.",
  "Kamu boleh istirahat, tapi jangan nyerah. Bedanya tipis, dan aku tahu kamu bisa bedainnya.",
  "Ingat hari sidangmu? Kamu gemetar tapi tetap maju. Semangat yang sama masih ada di kamu sekarang.",
  "Nggak usah jadi sempurna. Jadi kamu aja — itu udah lebih dari cukup buat aku bangga.",
  "Satu langkah kecil hari ini lebih berharga daripada seribu rencana yang nggak pernah dimulai. Kamu bisa.",
  "Kalau dunia lagi jahat sama kamu, pulang ke aku. Di sini kamu selalu menang.",
  "Kamu itu kayak Bubu: kelihatannya lembut, tapi hatinya paling keras kepala soal berjuang.",
  "Tarik napas. Hembuskan. Sekarang ingat: ada Farhan yang selalu di tim kamu, no debat.",
  "Bad day bukan bad life, sayang. Besok kita coba lagi, bareng-bareng.",
  "Kamu pernah nangis sambil tetap ngerjain semuanya sampai selesai. Itu bukan lemah — itu definisi tangguh.",
  "Fokus ke satu hal kecil yang bisa kamu selesaikan hari ini. Sisanya nyusul. Aku nemenin.",
  "Jangan bandingin prosesmu sama highlight orang lain. Cerita kamu ditulis dengan tinta yang lebih bagus.",
  "Kalau capek, tidur. Kalau sedih, cerita. Kalau ragu, ingat aku percaya sama kamu 100%.",
  "Gelar S.Psi itu bukan garis finish, itu bukti start kamu sekuat apa. Gas lagi, aku di belakangmu.",
  "Kamu nggak sendirian. Ulangi: nggak sendirian. Ada aku, selalu, di setiap babnya."
];

const ALASAN_LINES = [
  "Karena tawamu adalah suara favoritku di seluruh dunia.",
  "Karena kamu tetap lembut bahkan di hari-hari yang memperlakukanmu dengan kasar.",
  "Karena caramu berjuang — diam-diam, tanpa drama, tapi sampai selesai.",
  "Karena kamu bisa bikin hari paling biasa terasa kayak perayaan kecil.",
  "Karena kamu dengerin ceritaku yang nggak penting pun kayak itu berita utama.",
  "Karena senyum scrunch-mu itu harusnya dilarang — terlalu mematikan buat jantungku.",
  "Karena kamu sabar banget, termasuk sabar menghadapi aku.",
  "Karena di foto pertama kita aja, aku udah tahu kamu orangnya.",
  "Karena kamu bikin aku pengen jadi versi terbaik dari diriku, setiap hari.",
  "Karena pelukanmu (dan stiker Bubu Dudu) adalah obat paling manjur buat hariku.",
  "Karena kamu berani mimpi besar dan berani kerja keras buat mewujudkannya.",
  "Karena manyunmu, meletmu, duck face-mu — semua ekspresimu adalah koleksi favoritku.",
  "Karena kamu nggak cuma cantik di foto, tapi juga cantik caramu memperlakukan orang lain.",
  "Karena setiap lagu di playlist halaman ini selalu ngingetin aku ke kamu.",
  "Karena kamu adalah rumah — tempat aku selalu pengen pulang.",
  "Karena dari 23 November 2023 sampai hari ini, pilihanku nggak pernah berubah: kamu, selalu kamu."
];

function makeBag(lines) {
  let bag = shuffle(lines);
  let i = 0;
  return function () {
    if (i >= bag.length) { bag = shuffle(lines); i = 0; }
    return bag[i++];
  };
}

const nextSemangat = makeBag(SEMANGAT_LINES);
const nextAlasan = makeBag(ALASAN_LINES);

const semangatBtn = document.getElementById("semangatBtn");
const semangatText = document.getElementById("semangatText");
const semangatBear = document.getElementById("semangatBear");
if (semangatBtn) {
  semangatBtn.addEventListener("click", function () {
    semangatText.textContent = nextSemangat();
    if (semangatBear) semangatBear.hidden = false;
    bearRain(4);
  });
}

const alasanBtn = document.getElementById("alasanBtn");
const alasanText = document.getElementById("alasanText");
const alasanBear = document.getElementById("alasanBear");
if (alasanBtn) {
  alasanBtn.addEventListener("click", function () {
    alasanText.textContent = nextAlasan();
    if (alasanBear) alasanBear.hidden = false;
    spawnConfetti(14);
  });
}

// ===== Peluk virtual =====
(function hug() {
  const btn = document.getElementById("hugBtn");
  const heart = document.getElementById("hugHeart");
  const gif = document.getElementById("hugGif");
  const count = document.getElementById("hugCount");
  if (!btn || !count) return;
  let hugs = 0;
  try { hugs = parseInt(localStorage.getItem("sc_hugs") || "0", 10) || 0; } catch (e) { /* abaikan */ }
  function render() {
    count.textContent = hugs > 0 ? "Pelukan terkirim: " + hugs + " 🤗 — dan akan terus bertambah." : "Belum ada pelukan. Tekan tombolnya, yang pertama selalu spesial.";
  }
  render();
  let timer = null;
  btn.addEventListener("click", function () {
    hugs++;
    try { localStorage.setItem("sc_hugs", String(hugs)); } catch (e) { /* abaikan */ }
    render();
    if (heart) heart.hidden = false;
    if (gif) gif.hidden = false;
    spawnConfetti(16);
    if ("vibrate" in navigator) navigator.vibrate([15, 30, 15]);
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (heart) heart.hidden = true;
      if (gif) gif.hidden = true;
    }, 3200);
  });
})();

// ===== Mode perayaan =====
(function celebration() {
  const btn = document.getElementById("celebrateBtn");
  const dance = document.getElementById("danceBear");
  if (!btn) return;
  btn.addEventListener("click", function () {
    if (dance) {
      dance.src = "bubu/bubu-nari.gif";
      dance.hidden = false;
    }
    playMusic();
    fwRockets = setInterval(function () {
      fwBurst(window.innerWidth * (0.15 + Math.random() * 0.7), window.innerHeight * (0.2 + Math.random() * 0.35));
    }, 650);
    const confettiTimer = setInterval(function () { spawnConfetti(12); }, 500);
    const rainTimer = setInterval(function () { bearRain(5); }, 800);
    fwBurst(window.innerWidth * 0.5, window.innerHeight * 0.3);
    setTimeout(function () {
      clearInterval(fwRockets);
      fwRockets = null;
      clearInterval(confettiTimer);
      clearInterval(rainTimer);
      if (dance) dance.hidden = true;
    }, 8000);
  });
})();

// ===== Kartu bagikan =====
(function shareCard() {
  const wa = document.getElementById("waShare");
  if (wa) {
    const text = "Mi Amor, aku bikin sesuatu buat kamu 💌 Buka ya: " + CONFIG.SITE_URL + " — passcode-nya tanggal spesial kita (DDMM) 🤎";
    wa.href = "https://wa.me/?text=" + encodeURIComponent(text);
  }
  const toggle = document.getElementById("sharePhotoToggle");
  const photo = document.getElementById("sharePhoto");
  if (toggle && photo) {
    let useAwal = false;
    toggle.addEventListener("click", function () {
      useAwal = !useAwal;
      photo.src = useAwal ? "foto/foto-awal.jpg" : "foto/foto11.jpg";
      photo.alt = useAwal ? "Foto pertama Shalmaria pas awal kenal" : "Foto Shalmaria tersenyum di Jalan Braga";
    });
  }
})();

// ===== Panel ganti warna (asli) =====
const themeToggle = document.getElementById("themeToggle");
const themePanel = document.getElementById("themePanel");
const customColor = document.getElementById("customColor");

if (themeToggle && themePanel) {
  themeToggle.addEventListener("click", function () {
    themePanel.classList.toggle("open");
  });
}

document.querySelectorAll(".swatch").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const key = btn.getAttribute("data-theme");
    if (themes[key]) {
      applyTheme(themes[key]);
      try { localStorage.setItem("sc_theme", key); } catch (e) { /* abaikan */ }
    }
  });
});

if (customColor) {
  customColor.addEventListener("input", function () {
    applyTheme(customThemeFrom(customColor.value));
    try { localStorage.setItem("sc_theme", customColor.value); } catch (e) { /* abaikan */ }
  });
}

document.addEventListener("click", function (e) {
  if (themePanel && themePanel.classList.contains("open") && !themePanel.contains(e.target) && e.target !== themeToggle) {
    themePanel.classList.remove("open");
  }
});

// ===== Dukungan sentuh buat latar hati (asli) =====
const canvasWrap = document.getElementById("particles-js");
if (canvasWrap) {
  canvasWrap.addEventListener("touchmove", function (e) {
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent("mousemove", { clientX: touch.clientX, clientY: touch.clientY });
    canvasWrap.dispatchEvent(mouseEvent);
  }, { passive: true });
  canvasWrap.addEventListener("touchstart", function (e) {
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent("click", { clientX: touch.clientX, clientY: touch.clientY });
    canvasWrap.dispatchEvent(mouseEvent);
  }, { passive: true });
}

// ===== Hati kecil tiap layar disentuh/diklik (asli) + jejak sparkle =====
const heartEmojis = ["💗", "💖", "💞", "🤍", "💕"];

function spawnTapHeart(x, y) {
  const heart = document.createElement("span");
  heart.className = "tap-heart";
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  heart.style.left = x + "px";
  heart.style.top = y + "px";
  heart.style.setProperty("--drift", (Math.random() * 60 - 30) + "px");
  document.body.appendChild(heart);
  heart.addEventListener("animationend", function () { heart.remove(); });
}

document.addEventListener("click", function (e) { spawnTapHeart(e.clientX, e.clientY); });
document.addEventListener("touchstart", function (e) {
  const touch = e.touches[0];
  if (touch) spawnTapHeart(touch.clientX, touch.clientY);
}, { passive: true });

let lastSparkle = 0;
document.addEventListener("mousemove", function (e) {
  const now = Date.now();
  if (now - lastSparkle < 70) return;
  lastSparkle = now;
  const s = document.createElement("span");
  s.className = "cursor-sparkle";
  s.textContent = ["✦", "❤", "✧", "🤎"][Math.floor(Math.random() * 4)];
  s.style.left = e.clientX + "px";
  s.style.top = e.clientY + "px";
  s.style.color = "#ff8fab";
  document.body.appendChild(s);
  s.addEventListener("animationend", function () { s.remove(); });
});

// ===== Bintang lembut + bintang jatuh (asli) =====
const starsLayer = document.getElementById("starsLayer");
if (starsLayer) {
  const starCount = 55;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    star.className = "star-dot";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 70 + "%";
    const size = (Math.random() * 2 + 1).toFixed(1);
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.animationDuration = (2 + Math.random() * 3).toFixed(2) + "s";
    star.style.animationDelay = (Math.random() * 5).toFixed(2) + "s";
    starsLayer.appendChild(star);
  }
}

function spawnShootingStar() {
  if (!starsLayer) return;
  const star = document.createElement("span");
  star.className = "shooting-star";
  star.style.top = Math.random() * 35 + "%";
  star.style.left = 55 + Math.random() * 40 + "%";
  starsLayer.appendChild(star);
  star.addEventListener("animationend", function () { star.remove(); });
}

function scheduleShootingStar() {
  const delay = 9000 + Math.random() * 10000;
  setTimeout(function () {
    spawnShootingStar();
    scheduleShootingStar();
  }, delay);
}
scheduleShootingStar();

// ===== Burst spesial di tombol besar pertama (asli) =====
const burstEmojis = ["💗", "✨", "💫", "🤍", "⭐"];

function spawnSparkBurst(x, y) {
  const count = 10;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "spark-burst";
    el.textContent = burstEmojis[Math.floor(Math.random() * burstEmojis.length)];
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const distance = 60 + Math.random() * 50;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.setProperty("--tx", Math.cos(angle) * distance + "px");
    el.style.setProperty("--ty", Math.sin(angle) * distance + "px");
    document.body.appendChild(el);
    el.addEventListener("animationend", function () { el.remove(); });
  }
}

const hugBtnOriginal = document.querySelector(".btn-big");
if (hugBtnOriginal) {
  hugBtnOriginal.addEventListener("click", function () {
    const rect = hugBtnOriginal.getBoundingClientRect();
    spawnSparkBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    if ("vibrate" in navigator) navigator.vibrate([15, 30, 15]);
  });
}

// ===== Toples semangat (asli) =====
const jarBtn = document.getElementById("jarBtn");
const jarToast = document.getElementById("jarToast");
const allEncourage = quoteStages.flat().concat(closingMessages);
let jarToastTimer = null;

function showJarToast() {
  if (!jarToast) return;
  const pick = allEncourage[Math.floor(Math.random() * allEncourage.length)];
  jarToast.textContent = pick;
  jarToast.classList.add("show");
  clearTimeout(jarToastTimer);
  jarToastTimer = setTimeout(function () { jarToast.classList.remove("show"); }, 5000);
}

if (jarBtn) jarBtn.addEventListener("click", showJarToast);

// ===== Pesan rahasia: ketuk eyebrow 5x / jam 7x (asli) =====
const secretMessage = "Pesan rahasia buat kamu: apapun yang lagi kamu rasain sekarang, itu nggak mengubah caraku bangga sama kamu. Aku tetap di sini, secepat atau selambat apapun langkahmu.";
const secretMessage2 = "Nanti kalau waktunya udah pas, aku pengen kita rayain semua hal kecil yang udah kita lewatin bareng. Nggak perlu buru-buru, aku sabar nunggu sampai hari itu datang.";

const eyebrowTrigger = document.getElementById("eyebrowTrigger");
const clockTrigger = document.getElementById("clockTime");
const secretOverlay = document.getElementById("secretOverlay");
const secretMessageEl = document.getElementById("secretMessage");
const secretClose = document.getElementById("secretClose");
let secretTapCount = 0;
let secretTapTimer = null;
let clockTapCount = 0;
let clockTapTimer = null;

function openSecret(message) {
  if (!secretOverlay) return;
  if (secretMessageEl) secretMessageEl.textContent = message;
  secretOverlay.classList.add("open");
}

function closeSecret() { if (secretOverlay) secretOverlay.classList.remove("open"); }

if (eyebrowTrigger) {
  eyebrowTrigger.addEventListener("click", function () {
    secretTapCount++;
    clearTimeout(secretTapTimer);
    secretTapTimer = setTimeout(function () { secretTapCount = 0; }, 2500);
    if (secretTapCount >= 5) {
      secretTapCount = 0;
      openSecret(secretMessage);
    }
  });
}

if (clockTrigger) {
  clockTrigger.addEventListener("click", function () {
    clockTapCount++;
    clearTimeout(clockTapTimer);
    clockTapTimer = setTimeout(function () { clockTapCount = 0; }, 2500);
    if (clockTapCount >= 7) {
      clockTapCount = 0;
      openSecret(secretMessage2);
    }
  });
}

if (secretClose) secretClose.addEventListener("click", closeSecret);
if (secretOverlay) {
  secretOverlay.addEventListener("click", function (e) {
    if (e.target === secretOverlay) closeSecret();
  });
}

/* ============================================================
   HELPER KOMPATIBILITAS untuk gelombang fitur & ekspansi
   ============================================================ */
const $ = (id) => document.getElementById(id);
const PHOTOS = CONFIG.PHOTOS;
const ANNIVERSARY = CONFIG.ANNIVERSARY;
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
let SOUND_ON = true;
let _popCtx = null;
function popSound() {
  if (!SOUND_ON) return;
  try {
    _popCtx = _popCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = _popCtx.currentTime;
    const o = _popCtx.createOscillator(), g = _popCtx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(620, t);
    o.frequency.exponentialRampToValueAtTime(940, t + 0.09);
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    o.connect(g); g.connect(_popCtx.destination);
    o.start(t); o.stop(t + 0.15);
  } catch (e) { /* audio tidak tersedia */ }
}
function burstHearts(n) {
  for (let i = 0; i < n; i++) {
    spawnTapHeart(Math.random() * window.innerWidth, window.innerHeight * (0.25 + Math.random() * 0.5));
  }
}
function launchConfetti() { spawnConfetti(60); }
function openOverlay(id) { const el = $(id); if (el) el.classList.add("open"); }
function isPlaying() { return bgMusic && !bgMusic.paused; }
function togglePlay() { if (isPlaying()) pauseMusic(); else playMusic(); }
(function () {
  const ov = $("promiseOverlay");
  if (!ov) return;
  const close = $("promiseClose");
  if (close) close.addEventListener("click", () => ov.classList.remove("open"));
  ov.addEventListener("click", (e) => { if (e.target === ov) ov.classList.remove("open"); });
})();

/* ============================================================
   BANK KATA FARHAN — semua baris ORIGINAL, tanpa duplikat
   antar-kategori (dinormalisasi lowercase saat build bag).
   Generator memakai shuffle-bag: tidak mengulang sampai
   satu kantong habis.
   ============================================================ */
const WORDS = {
  pujian: [
    "Kamu itu kayak lagu favorit — nggak pernah bosen didengerin, selalu bikin tenang.",
    "Kalau kecantikan bisa diukur, kamu bikin alat ukurnya nyerah duluan.",
    "Senyummu itu subsidi kebahagiaan buat semua orang yang lihat, terutama aku.",
    "Kamu bukti nyata kalau 'cantik luar dalam' itu bukan cuma kata-kata.",
    "Matamu itu tempat pulang paling nyaman setelah hari yang panjang.",
    "Kamu nggak cuma cantik — kamu bikin kata 'cantik' terasa kurang.",
    "Setiap foto di galeri ini kalah sama aslinya. Aslinya jauh lebih mematikan.",
    "Kamu punya aura yang bikin ruangan biasa terasa kayak tempat favorit.",
    "Ketawamu itu notifikasi paling aku tunggu-tunggu seharian.",
    "Kamu pintar, kuat, lucu, cantik — paket lengkap yang nggak dijual di mana-mana.",
    "Kalau ada lomba jadi diri sendiri, kamu juara bertahan seumur hidup.",
    "Kamu itu definisi 'pulang' buat hati yang lagi jalan-jalan.",
    "Wajahmu pas bangun tidur aja masih menang lawan banyak orang yang udah dandan.",
    "Kamu bikin hari Senin terasa kayak Jumat sore.",
    "Otakmu seksi, hatimu hangat, wajahmu juara — aku dapat jackpot.",
    "Kamu adalah alasan kenapa standar bahagiaku naik drastis.",
    "Nggak ada filter yang bisa ngalahin versi asli kamu. Nggak usah dicoba.",
    "Kamu itu kayak kopi pagi: bikin melek, bikin semangat, bikin nagih.",
    "Setiap kali kamu cerita, dunia yang ribut ini jadi pelan-pelan adem.",
    "Kamu pantas dapat semua hal baik — dan aku mau jadi salah satunya, selamanya."
  ],
  pantun: [
    "Pergi ke Braga beli sepatu,\nsinggah sebentar membeli jamu.\nDari sekian banyak yang kutemu,\nhatiku pulangnya cuma ke kamu.",
    "Anak itik berenang-renang,\nberenang-renang ke tepi rawa.\nLihat kamu aku senang,\nsenangku awet sampai tua.",
    "Beli bakso di pinggir jalan,\nbaksonya panas baru diangkat.\nKalau rindu bisa ditahan,\ndari kemarin aku nggak sesak napas.",
    "Burung nuri burung cenderawasih,\nterbang tinggi ke atas awan.\nTerima kasih sudah memilih,\nmenetap di hati tanpa paksaan.",
    "Ke pasar beli pepaya,\npepaya manis dibelah dua.\nBoleh aku yang bertanya,\nkapan kita jalan berdua?",
    "Jalan-jalan ke Kota Tua,\njangan lupa membeli batik.\nBanyak orang di dunia,\nyang paling manis tetap kamu, titik.",
    "Makan sate di malam hari,\nsatenya enak bumbu kacang.\nKalau kamu lagi sendiri,\ningat ada aku yang sayang.",
    "Bunga mawar bunga melati,\ntumbuh subur di tepi kali.\nSudah kuputuskan dalam hati,\nkamu yang terakhir, nggak ganti-ganti.",
    "Naik kereta ke Jakarta,\nturunnya di Stasiun Kota.\nDari semua cerita cinta,\ncerita kita paling nyata.",
    "Buah duku buah rambutan,\ndibawa pulang naik pedati.\nBoleh jauh-jauhan badan,\nnggak pernah jauh di hati.",
    "Pagi hari minum jamu,\njamu pahit terasa nikmat.\nSatu dunia boleh berlalu,\nsayangku ke kamu tetap kuat.",
    "Layangan putus di atas genteng,\ndikejar anak sampai ke kali.\nKamu capek boleh berhenti,\nbahuku selalu siap jadi sandaran lagi.",
    "Beli donat isi cokelat,\ndonatnya lembut baru matang.\nKamu hebat, kamu kuat,\nhari ini pun kamu menang.",
    "Anak ayam turun sepuluh,\nmati satu tinggal sembilan.\nSayangku nggak pernah luruh,\ndari dulu sampai masa depan."
  ],
  pickup: [
    "Kamu tahu bedanya kamu sama kalender? Kalender ada tanggal habisnya, sayangku ke kamu nggak.",
    "Bapak kamu tukang foto ya? Soalnya kamu selalu jadi fokusku.",
    "Kamu itu kayak WiFi — nggak kelihatan, tapi aku langsung lemes kalau nggak ada kamu.",
    "Kalau kamu jadi soal ujian, aku rela nggak lulus — biar bisa ngulang lihat kamu terus.",
    "Kamu punya peta nggak? Aku tersesat di matamu dari tadi.",
    "Jangan-jangan kamu magnet — aku ketarik terus ke arahmu, nggak bisa ngelawan.",
    "Kamu itu kayak tombol snooze — selalu pengen aku ulang lima menit lagi, selamanya.",
    "Kalau capek lari-lari di pikiranku, istirahat dulu di hatiku. Udah aku siapin tempatnya.",
    "Kamu tahu nggak kenapa langit malam gelap? Biar bintang kayak kamu kelihatan paling terang.",
    "Aku nggak butuh ramalan — masa depanku udah jelas: ada kamunya.",
    "Kamu itu kayak lagu di radio — sekali dengar, nempel di kepala seharian.",
    "Boleh minta tolong? Tolong jangan berhenti jadi kamu. Itu aja.",
    "Kamu pasti lelah ya — udah lari-lari di mimpiku semalam, terus paginya lari di pikiranku lagi.",
    "Kalau sayang itu utang, aku udah bangkrut dari lama — dan nggak kapok."
  ],
  afirmasi: [
    "Hari ini aku memilih percaya: aku mampu, aku layak, aku cukup — persis seperti kata Farhan.",
    "Aku nggak harus sempurna. Aku cuma harus jadi aku, dan itu sudah luar biasa.",
    "Capekku valid, istirahatku penting, dan langkahku tetap berarti.",
    "Aku sudah sejauh ini. Versi diriku yang dulu pasti bangga banget lihat aku sekarang.",
    "Aku berhak atas hari yang tenang dan masa depan yang cerah.",
    "Kesalahan kemarin bukan labelku — itu cuma catatan kaki di cerita besarku.",
    "Aku dikelilingi orang yang sayang aku. Aku nggak sendirian, nggak pernah.",
    "Tubuhku, pikiranku, hatiku — semuanya bekerja keras buatku. Makasih ya, diri.",
    "Aku boleh pelan-pelan. Bunga juga mekar nggak pakai jadwal orang lain.",
    "Aku pantas dicintai tanpa syarat — dan sudah ada yang membuktikannya tiap hari.",
    "Hari ini aku bernapas lebih lega. Satu langkah kecil tetap langkah.",
    "Aku kuat dengan caraku sendiri, dan caraku itu sah.",
    "Yang aku butuhkan sudah ada di dalamku; sisanya cuma bonus.",
    "Aku memilih bahagia hari ini — bukan nanti, bukan kalau. Hari ini."
  ],
  fortune: [
    "🥠 Cookie ini berkata: seseorang berinisial F sedang memikirkanmu detik ini juga.",
    "🥠 Keberuntunganmu hari ini: dipeluk tanpa diminta dalam 24 jam ke depan.",
    "🥠 Ramalan: senyummu akan menyelamatkan hari seseorang — seperti biasa.",
    "🥠 Cookie ini jujur: kamu lebih kuat dari yang kamu kira. Selalu begitu.",
    "🥠 Dalam waktu dekat: tawa besar, makanan enak, dan dia. Urutannya acak.",
    "🥠 Angka keberuntunganmu: 23. Tanggal keberuntunganmu: 23 November. Orang keberuntunganmu: tebak sendiri.",
    "🥠 Cookie berkata: istirahatlah. Dunia menunggu, tapi nggak buru-buru.",
    "🥠 Ada pesan masuk di masa depanmu yang isinya bikin kamu senyum-senyum sendiri.",
    "🥠 Keberuntungan terbesar kamu bukan di cookie ini — dia lagi baca ini juga, dari jauh.",
    "🥠 Hari ini semesta kompak: semua hal kecil akan berpihak ke kamu.",
    "🥠 Cookie ini isinya cuma satu kalimat: kamu dicintai, titik.",
    "🥠 Ramalan cuaca hati: cerah, dengan peluang dipuji 100%.",
    "🥠 Sesuatu yang kamu tunggu-tunggu sedang dalam perjalanan. Sabar dikit lagi.",
    "🥠 Cookie terakhir berkata: pulanglah ke pelukan. Di sana selalu menang."
  ],
  janji: [
    "Janji hari ini: aku dengerin ceritamu sampai habis, nggak motong, nggak main HP.",
    "Janji hari ini: kalau kamu capek, aku yang gantian jadi kuat buat berdua.",
    "Janji hari ini: ada makanan enak buat kamu. Detailnya rahasia.",
    "Janji hari ini: aku nggak bakal tidur sebelum bilang sayang. Nggak pernah absen.",
    "Janji hari ini: setiap kabar baikmu aku rayakan lebih heboh dari kamu sendiri.",
    "Janji hari ini: bahuku standby 24 jam buat kepala kamu yang berat pikiran.",
    "Janji hari ini: aku ingat hal-hal kecil yang kamu ceritakan. Semuanya.",
    "Janji hari ini: kita ketawa minimal sekali hari ini. Aku yang usaha.",
    "Janji hari ini: kalau dunia lagi jahat ke kamu, aku jadi bentengnya.",
    "Janji hari ini: aku bangga sama kamu — dan bakal aku bilang keras-keras.",
    "Janji hari ini: pulangmu selalu aku tunggu, selelah apa pun aku.",
    "Janji hari ini: sayangku nggak pakai hari libur."
  ],
  kencan: [
    "Muter Braga sore-sore, jajan di pinggir jalan, foto-foto sampai memori HP protes. 📸",
    "Masak bareng di rumah — kamu yang arahin, aku yang cuci piring. Deal? 🍳",
    "Nonton film di rumah, selimut satu berdua, popcorn perang rebutan. 🎬",
    "Berburu bakso keliling kota sampai nemu yang paling enak versi kita. 🍜",
    "Piknik kecil di taman — bekal sederhana, cerita yang nggak sederhana. 🧺",
    "Naik motor muter kota malam-malam, berhenti di tempat lampu paling cantik. 🏍️",
    "Karaokean lagu-lagu lama sampai suara serak dan malu-malu ketawa. 🎤",
    "Belanja bahan lalu bikin dessert gagal bareng — gagalnya yang bikin seru. 🍰",
    "Jalan pagi berdua, sarapan bubur, pulangnya mampir beli bunga buat kamu. 🌸",
    "Foto-foto di spot kota yang belum pernah kita datangi. Jadi turis sehari. 🗺️",
    "Main ke toko buku, pilih satu buku buat satu sama lain tanpa bilang judulnya. 📚",
    "Ngopi di kafe kecil sambil main tebak-tebakan masa depan kita. ☕",
    "Sore di rumah aja: pijitin, cerita hari ini, tidur siang berdua sama anak bulu. 🐱",
    "Berburu es krim keliling minimarket — misi serius, jangan diganggu. 🍦"
  ],
  obrolan: [
    "Kalau kita bisa teleport ke mana pun malam ini, kamu pilih ke mana — dan kenapa?",
    "Momen kecil apa bareng aku yang paling sering kamu putar ulang di kepala?",
    "Kalau hidup kita jadi film, judulnya apa? Siapa yang jadi kita?",
    "Makanan apa yang rasanya langsung ngingetin kamu ke aku?",
    "Versi 'kita' lima tahun lagi lagi ngapain, menurut bayanganmu?",
    "Hal apa yang pengen banget kamu coba, tapi belum kesampaian? Kita wujudkan bareng yuk.",
    "Kalau anak bulu bisa ngomong sehari, kira-kira dia ngomong apa tentang kita?",
    "Lagu apa yang paling 'kita banget'? Yang sekali dengar langsung keinget aku.",
    "Kalau dapat libur seminggu tanpa mikir biaya, itinerary kita gimana?",
    "Sifatku yang mana yang paling bikin kamu betah? Jujur ya.",
    "Kenangan masa kecil apa yang paling kamu sayang? Ceritain dong.",
    "Kalau bisa ngulang satu hari bareng aku, hari yang mana yang kamu pilih?"
  ],
  botol: [
    "Pesan ini berlayar jauh cuma buat bilang: kamu hebat, dan aku saksi hidupnya. — F",
    "Di tengah laut pesan ini tetap nemu jalan ke kamu. Kayak aku. Selalu nemu jalan pulang ke kamu. — F",
    "Botol ini isinya sederhana: terima kasih udah lahir, udah bertahan, udah milih aku. — F",
    "Kalau pesan ini sampai ke kamu, berarti semesta setuju: kita memang ditakdirkan sebotol. — F",
    "Isi botol: satu peluk, dua cium, dan janji yang nggak ada tanggal kedaluwarsanya. — F",
    "Pesan dalam botol ini ditulis pas aku kangen. Spoiler: aku selalu kangen. — F",
    "Laut boleh luas, tapi nggak ada yang lebih luas dari sabarku nunggu senyummu. — F",
    "Botol ini nggak pakai peta. Dia cuma ngikutin arah hatiku — dan hatiku selalu ke kamu. — F",
    "Di dalam botol ini ada hari baik yang aku titip buat kamu. Buka kapan pun kamu butuh. — F",
    "Pesan rahasia: di antara miliaran orang, botol ini cuma mau ditemukan kamu. Kayak aku. — F",
    "Kalau suatu hari kamu nemu botol beneran di pantai, anggap itu aku lagi say hi dari jauh. — F",
    "Isi botol terakhir: kamu adalah rumah. Sisanya cuma alamat. — F",
    "Botol ini berlayar membawa kabar: ada orang yang bangga banget sama kamu hari ini. — F",
    "Setiap ombak yang bawa botol ini makin dekat ke kamu, kayak aku yang nggak pernah jauh-jauh amat. — F"
  ],
  pintu: [
    "Hari ini pantas dirayakan cuma karena kamu bangun dan tetap jadi kamu.",
    "Di balik pintu ini: pengingat bahwa kamu dicintai lebih dari yang kamu sadari.",
    "Catatan kecil: versi kamu hari ini adalah versi favoritku. Besok juga. Selalu.",
    "Pintu ini dibuka dengan kunci 'sayang'. Kamu pemegang kuncinya satu-satunya.",
    "Di sini tertulis: capek boleh, menyerah jangan — ada aku di sebelahmu.",
    "Hadiah hari ini bukan barang. Hadiahnya: aku, yang nggak ke mana-mana.",
    "Pintu ini bilang: senyummu hari ini wajib tayang. Dunia menunggu.",
    "Catatan dari masa depan: kita baik-baik aja, bahagia, dan masih berdua.",
    "Di balik pintu: satu alasan buat senyum. Namanya Farhan, dan dia sayang banget.",
    "Hari ini kamu nggak perlu jadi apa-apa lagi. Jadi kamu aja udah cukup banget.",
    "Pintu ini spesial: isinya janji versi tindakan — aku yang bergerak buat kamu.",
    "Kejutan kecil: kamu lebih kuat dari masalah terbesar yang pernah kamu hadapi. Buktinya kamu di sini.",
    "Di sini ada tiket: satu kencan, berlaku kapan pun, nggak bisa di-refund karena aku maunya tetap pergi sama kamu.",
    "Pintu terakhir selalu isinya sama: aku sayang kamu. Nggak bosan-bosannya."
  ],
  namaPanggilan: [
    "Mi Amor", "Sayangku", "Cintaku", "Bubuuu", "Cantikku", "Manisku", "Kesayanganku",
    "Bintangku", "Matahariku", "Rumahku", "Duniaku", "Juaraku", "Semangatku", "Neng Geulis"
  ]
}

// Kantong acak tanpa pengulangan per kategori
const WORD_BAGS = {};
function wordBag(cat) {
  if (!WORD_BAGS[cat] || WORD_BAGS[cat].length === 0) {
    WORD_BAGS[cat] = shuffle(WORDS[cat].slice());
  }
  return WORD_BAGS[cat].pop();
}


/* ============================================================
   GELOMBANG FITUR — 20 fitur interaktif
   ============================================================ */
// Sistem pencapaian (dipakai juga gelombang ekspansi)
const DONE_KEY = "sc_done";
const doneSet = new Set(JSON.parse(localStorage.getItem(DONE_KEY) || "[]"));
const BADGES = [
  ["gate", "🔓 Pembuka Hati"], ["buket", "💐 Perangkai Buket"], ["surat", "💌 Pemburu Surat"],
  ["peluk", "🤗 Pemeluk Pro"], ["kuis", "🧠 Paling Kenal"], ["puzzle", "🧩 Penyusun Kenangan"],
  ["roda", "🎡 Pemutar Nasib"], ["balon", "🎈 Pemecah Balon"], ["gosok", "✨ Penggosok Jitu"],
  ["bintang", "⭐ Penangkap Bintang"], ["cium", "😘 Pencium Bubu"], ["kapsul", "⏳ Penjaga Waktu"],
  ["sertifikat", "🏆 Pacar Terbaik"], ["botol", "🍾 Penemu Botol"], ["kalender", "🚪 Pembuka Pintu"],
  ["memo", "🃏 Ingatan Baja"], ["whack", "🔨 Refleks Kilat"], ["ttt", "⭕ Juara Hati"],
  ["galeri", "📸 Penjelajah Galeri"], ["malam", "🌙 Penjaga Malam"]
];
function markDone(id) {
  if (doneSet.has(id)) return;
  doneSet.add(id);
  localStorage.setItem(DONE_KEY, JSON.stringify([...doneSet]));
  renderBadges();
}
function renderBadges() {
  const row = $("badgeRow"); if (!row) return;
  row.innerHTML = BADGES.map(([id, label]) =>
    `<span class="badge ${doneSet.has(id) ? "earned" : ""}">${label}</span>`).join("");
  const earnedCount = BADGES.filter(([id]) => doneSet.has(id)).length;
  const pct = Math.round(earnedCount / BADGES.length * 100);
  const t = $("exploreText"), f = $("exploreFill");
  if (t) t.textContent = `🗺️ Penjelajahan halaman ini: ${pct}% — ${earnedCount} dari ${BADGES.length} lencana terkumpul. Selesaikan fitur-fitur seru buat ngumpulin semuanya!`;
  if (f) f.style.width = pct + "%";
}

/* ---- 1. Kartu Gosok ---- */
(function () {
  const cv = $("scratchCanvas"); if (!cv) return;
  const ctx = cv.getContext("2d");
  function paint() {
    const g = ctx.createLinearGradient(0, 0, cv.width, cv.height);
    g.addColorStop(0, "#FFC7D6"); g.addColorStop(1, "#FF9EBB");
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#8A5A33"; ctx.font = "bold 20px 'Baloo 2', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ Gosok di sini, sayang ✨", cv.width / 2, cv.height / 2 - 6);
    ctx.font = "15px 'Baloo 2', sans-serif";
    ctx.fillText("ada kejutan di baliknya…", cv.width / 2, cv.height / 2 + 22);
    erased = 0;
  }
  let drawing = false, erased = 0, revealed = false;
  function pos(e) {
    const r = cv.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    return { x: (t.clientX - r.left) * (cv.width / r.width), y: (t.clientY - r.top) * (cv.height / r.height) };
  }
  function scratch(e) {
    if (!drawing) return;
    e.preventDefault();
    const p = pos(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.arc(p.x, p.y, 26, 0, Math.PI * 2); ctx.fill();
    erased++;
    if (erased > 90 && !revealed) {
      revealed = true; markDone("gosok");
      const m = $("scratchHint"); if (m) m.textContent = "Kelihatan kan? Itu kamu pas lagi candid — dan pesannya beneran dari hatiku. 💌";
      burstHearts(10);
    }
  }
  cv.addEventListener("mousedown", () => drawing = true);
  cv.addEventListener("mouseup", () => drawing = false);
  cv.addEventListener("mousemove", scratch);
  cv.addEventListener("touchstart", () => drawing = true, { passive: true });
  cv.addEventListener("touchend", () => drawing = false);
  cv.addEventListener("touchmove", scratch, { passive: false });
  paint();
})();

/* ---- 2. Pecah Balon ---- */
(function () {
  const row = $("balloonRow"); if (!row) return;
  let popped = 0;
  const colors = ["#FF8FAB", "#FFB340", "#FF6B8A", "#B07D4F", "#FFC7D6", "#F25C00"];
  function build() {
    popped = 0; row.innerHTML = "";
    for (let i = 0; i < 6; i++) {
      const b = document.createElement("button");
      b.className = "balloon"; b.textContent = "🎈";
      b.style.color = colors[i];
      b.style.animationDelay = (i * 0.35) + "s";
      b.addEventListener("click", () => {
        if (b.classList.contains("popped")) return;
        b.classList.add("popped"); b.textContent = "💥";
        setTimeout(() => b.style.visibility = "hidden", 220);
        popped++;
        $("balloonText").textContent = wordBag("pujian");
        const bear = $("balloonBear");
        bear.hidden = false;
        bear.src = popped % 2 ? "bubu/bubu-lucu.gif" : "bubu/bubu-love.png";
        popSound();
        if (popped >= 6) { markDone("balon"); burstHearts(12); $("balloonText").textContent += " — Semua balon pecah! Pujiannya masih banyak stoknya, kayak sayangku."; }
      });
      row.appendChild(b);
    }
  }
  $("balloonReset").addEventListener("click", build);
  build();
})();

/* ---- 3. Roda Kencan & Pujian ---- */
(function () {
  const cv = $("wheelCanvas"); if (!cv) return;
  const ctx = cv.getContext("2d");
  const segs = ["Kencan Braga 📸", "Pujian: Cantik! 🌟", "Masak Bareng 🍳", "Pujian: Hebat! 🏆", "Berburu Bakso 🍜", "Pujian: Juara! 💪", "Nonton Berdua 🎬", "Pujian: Manis! 🍯"];
  const cols = ["#FFC7D6", "#FFE3A3", "#FFD9E3", "#FFF3D6", "#FFC7D6", "#FFE3A3", "#FFD9E3", "#FFF3D6"];
  const N = segs.length, R = cv.width / 2;
  function draw(rot) {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (let i = 0; i < N; i++) {
      const a0 = rot + i * 2 * Math.PI / N, a1 = rot + (i + 1) * 2 * Math.PI / N;
      ctx.beginPath(); ctx.moveTo(R, R); ctx.arc(R, R, R - 4, a0, a1); ctx.closePath();
      ctx.fillStyle = cols[i]; ctx.fill();
      ctx.strokeStyle = "#B07D4F"; ctx.lineWidth = 3; ctx.stroke();
      ctx.save(); ctx.translate(R, R); ctx.rotate(a0 + Math.PI / N);
      ctx.fillStyle = "#8A5A33"; ctx.font = "bold 13px 'Baloo 2', sans-serif"; ctx.textAlign = "right";
      ctx.fillText(segs[i], R - 14, 5); ctx.restore();
    }
    ctx.beginPath(); ctx.arc(R, R, 26, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFDF8"; ctx.fill(); ctx.strokeStyle = "#B07D4F"; ctx.stroke();
    ctx.fillStyle = "#FF6B8A"; ctx.font = "20px sans-serif"; ctx.textAlign = "center"; ctx.fillText("❤", R, R + 7);
  }
  let rot = 0, spinning = false;
  draw(rot);
  $("wheelBtn").addEventListener("click", () => {
    if (spinning) return; spinning = true;
    const target = rot + Math.PI * 10 + Math.random() * Math.PI * 2;
    const start = rot, t0 = performance.now(), dur = 3600;
    (function anim(t) {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      rot = start + (target - start) * e; draw(rot);
      if (p < 1) requestAnimationFrame(anim);
      else {
        spinning = false;
        const idx = ((N - Math.floor(((rot % (2 * Math.PI)) / (2 * Math.PI)) * N)) % N + N) % N;
        const win = segs[(idx + N - 1) % N] || segs[0];
        $("wheelResult").textContent = win.startsWith("Pujian")
          ? "🎉 " + wordBag("pujian")
          : "🎉 Takdir berkata: " + win + " — siap-siap ya, sayang!";
        markDone("roda"); burstHearts(8); popSound();
      }
    })(t0);
  });
})();

/* ---- 4. Kuis ---- */
(function () {
  const qEl = $("quizQ"); if (!qEl) return;
  const QS = [
    { q: "Kita jadian tanggal berapa?", opts: ["21 November 2023", "23 November 2023", "25 November 2023", "23 Desember 2023"], a: 1 },
    { q: "Kita pertama kali kenal di mana?", opts: ["Kampus Mercu Buana", "Wingstop", "Stasiun kereta", "Braga"], a: 1 },
    { q: "Panggilan sayang Farhan buat kamu?", opts: ["Sayang", "Beb", "Mi Amor", "Cinta"], a: 2 },
    { q: "Gelar yang baru kamu raih?", opts: ["S.E.", "S.Psi — Sarjana Psikologi", "S.Kom", "S.H."], a: 1 },
    { q: "Warna mata anak bulu kita?", opts: ["Dua-duanya biru", "Dua-duanya cokelat", "Satu biru, satu amber", "Satu hijau, satu biru"], a: 2 }
  ];
  let qi = 0, score = 0;
  function render() {
    $("quizBox").hidden = false; $("quizResult").hidden = true;
    if (qi >= QS.length) {
      $("quizBox").hidden = true; $("quizResult").hidden = false;
      $("quizScore").textContent = `Skor kamu: ${score}/${QS.length} 🎉`;
      $("quizPrize").textContent = score === 5 ? "SEMPURNA! Kamu memang paling kenal kita. Hadiahmu: satu peluk premium + ciuman Bubu Dudu (dan Farhan beneran pas ketemu). 😘" : score >= 3 ? "Lumayan! Sisanya biar aku yang ingetin sambil peluk. 🤗" : "Hmm, ada PR nih — kita perlu kencan lebih sering biar kamu hafal. Itu bukan hukuman, itu hadiah. 😏";
      if (score >= 3) markDone("kuis");
      burstHearts(10);
      return;
    }
    const item = QS[qi];
    $("quizProg").textContent = `Soal ${qi + 1} dari 5`;
    qEl.textContent = item.q;
    const opts = $("quizOpts"); opts.innerHTML = "";
    item.opts.forEach((o, i) => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt"; btn.textContent = o;
      btn.addEventListener("click", () => {
        if (i === item.a) { score++; btn.classList.add("right"); popSound(); }
        else { btn.classList.add("wrong"); opts.children[item.a].classList.add("right"); }
        setTimeout(() => { qi++; render(); }, 850);
      });
      opts.appendChild(btn);
    });
  }
  $("quizRetry").addEventListener("click", () => { qi = 0; score = 0; render(); });
  render();
})();

/* ---- 5. Sliding Puzzle foto-awal ---- */
(function () {
  const grid = $("puzzleGrid"); if (!grid) return;
  let tiles = [], empty = 8, moves = 0;
  function newGame() {
    tiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    do { shuffle(tiles); } while (!solvable(tiles));
    empty = tiles.indexOf(8); moves = 0; render();
    $("puzzleMsg").textContent = "Geser ubinnya sampai foto awal kita utuh lagi!";
  }
  function solvable(a) {
    let inv = 0; const flat = a.filter(x => x !== 8);
    for (let i = 0; i < flat.length; i++) for (let j = i + 1; j < flat.length; j++) if (flat[i] > flat[j]) inv++;
    return inv % 2 === 0;
  }
  function render() {
    grid.innerHTML = "";
    tiles.forEach((t, i) => {
      const d = document.createElement("button");
      d.className = "puzzle-tile" + (t === 8 ? " empty" : "");
      if (t !== 8) {
        const x = t % 3, y = Math.floor(t / 3);
        d.style.backgroundImage = "url('foto/foto-awal.jpg')";
        d.style.backgroundSize = "300% 300%";
        d.style.backgroundPosition = `${x * 50}% ${y * 50}%`;
      }
      d.addEventListener("click", () => move(i));
      grid.appendChild(d);
    });
  }
  function move(i) {
    const ex = empty % 3, ey = Math.floor(empty / 3), ix = i % 3, iy = Math.floor(i / 3);
    if (Math.abs(ex - ix) + Math.abs(ey - iy) !== 1) return;
    [tiles[i], tiles[empty]] = [tiles[empty], tiles[i]];
    empty = i; moves++; render(); popSound();
    if (tiles.every((t, j) => t === j)) {
      $("puzzleMsg").textContent = `🎉 Jadi dalam ${moves} langkah! "Awal cerita kita 🤎 — foto pertama pas kita baru kenal." Dan ceritanya masih berlanjut sampai sekarang.`;
      markDone("puzzle"); burstHearts(14); launchConfetti();
    }
  }
  $("puzzleShuffle").addEventListener("click", newGame);
  newGame();
})();

/* ---- 6+7. Tahan Hati & Meter Cinta (hold generik) ---- */
function holdToFill(el, fillEl, ms, onDone) {
  if (!el) return;
  let raf = null, start = 0;
  function step(t) {
    const p = Math.min(1, (t - start) / ms);
    if (fillEl) fillEl.style.width = (p * 100) + "%";
    if (p >= 1) { raf = null; onDone(); return; }
    raf = requestAnimationFrame(step);
  }
  function begin(e) { e.preventDefault(); start = performance.now(); raf = requestAnimationFrame(step); }
  function cancel() { if (raf) cancelAnimationFrame(raf); raf = null; if (fillEl) fillEl.style.width = "0%"; }
  el.addEventListener("mousedown", begin); el.addEventListener("touchstart", begin, { passive: false });
  ["mouseup", "mouseleave", "touchend", "touchcancel"].forEach(ev => el.addEventListener(ev, () => { if (raf) cancel(); }));
}
holdToFill($("holdHeart"), $("holdFill"), 3000, () => {
  $("holdResult").hidden = false;
  $("holdResult").innerHTML = `<span class="iloveyou">I LOVE YOU</span><br /><img src="bubu/bubu-cium.gif" alt="Bubu Dudu ciuman" class="feature-gif" loading="lazy" /><br />Tiga detik kamu tahan, selamanya aku simpan. ❤️`;
  burstHearts(16); launchConfetti(); markDone("cium");
});
holdToFill($("loveBtn"), $("loveFill"), 2200, () => {
  $("loveText").textContent = "💗 Hasil pindai: 100% — COCOK BANGET. Mesinnya sampai nggak percaya, disuruh ulang tetap 100%.";
  burstHearts(12); popSound();
});

/* ---- 8. Mode Malam ---- */
(function () {
  const btn = $("nightToggle"); if (!btn) return;
  let fireflies = null;
  btn.addEventListener("click", () => {
    const on = document.body.classList.toggle("night");
    btn.textContent = on ? "☀️" : "🌙";
    $("nightBanner").hidden = !on;
    if (on) {
      markDone("malam");
      const layer = $("fireflyLayer");
      for (let i = 0; i < 22; i++) {
        const f = document.createElement("span");
        f.className = "firefly";
        f.style.left = Math.random() * 100 + "vw";
        f.style.top = (15 + Math.random() * 70) + "vh";
        f.style.animationDelay = (Math.random() * 4) + "s";
        layer.appendChild(f);
      }
      fireflies = layer;
    } else if (fireflies) { fireflies.innerHTML = ""; }
  });
})();

/* ---- 9. Penangkap Bintang ---- */
(function () {
  const area = $("starArea"); if (!area) return;
  let caught = 0, timer = null;
  function spawnStar() {
    const s = document.createElement("button");
    s.className = "falling-star"; s.textContent = "⭐";
    s.style.left = (4 + Math.random() * 88) + "%";
    s.style.animationDuration = (1.6 + Math.random() * 1.4) + "s";
    s.addEventListener("click", () => {
      caught++; s.remove(); popSound();
      $("starMsg").textContent = `Bintang tertangkap: ${caught}/10`;
      if (caught >= 10) {
        stop();
        $("starMsg").textContent = "🌟 10 bintang terkumpul! Permintaanku buat kamu: semoga semua harimu secerah senyummu, dan aku selalu ada di sebelahmu pas kamu lagi bersinar — maupun pas lagi redup.";
        markDone("bintang"); burstHearts(12);
      }
    });
    s.addEventListener("animationend", () => s.remove());
    area.appendChild(s);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  $("starBtn").addEventListener("click", () => {
    stop(); caught = 0; area.innerHTML = "";
    $("starMsg").textContent = "Bintang tertangkap: 0/10 — tangkap mereka sebelum jatuh!";
    timer = setInterval(spawnStar, 620);
    setTimeout(() => { if (caught < 10) { stop(); $("starMsg").textContent = "Waktunya habis — bintang: " + caught + "/10. Coba lagi, sayang!"; } }, 25000);
  });
})();

/* ---- 10. Meter Cium ---- */
(function () {
  const btn = $("kissBtn"); if (!btn) return;
  const L = $("kissBearL"), R = $("kissBearR");
  let raf = null, start = 0;
  const MS = 2600;
  function step(t) {
    const p = Math.min(1, (t - start) / MS);
    L.style.transform = `translateX(${p * 30}px)`;
    R.style.transform = `translateX(${-p * 30}px)`;
    if (p >= 1) {
      raf = null;
      $("kissHeart").hidden = false;
      $("kissText").textContent = "💥 Ledakan hati! Mereka aja berani, masa kita nggak. Ciuman benerannya pas ketemu ya. 😘";
      burstHearts(18); markDone("cium"); popSound();
      return;
    }
    raf = requestAnimationFrame(step);
  }
  function begin(e) { e.preventDefault(); start = performance.now(); raf = requestAnimationFrame(step); }
  function cancel() {
    if (!raf) return;
    cancelAnimationFrame(raf); raf = null;
    L.style.transform = ""; R.style.transform = "";
  }
  btn.addEventListener("mousedown", begin); btn.addEventListener("touchstart", begin, { passive: false });
  ["mouseup", "mouseleave", "touchend", "touchcancel"].forEach(ev => btn.addEventListener(ev, cancel));
})();

/* ---- 11. Termometer Rindu ---- */
(function () {
  const rg = $("rinduRange"); if (!rg) return;
  const lv = [
    [0, "bubu/bubu-santai.gif", "Level santai — kangennya masih bisa ditahan sambil senyum."],
    [26, "bubu/bubu-sedih.gif", "Mulai kerasa… peluk virtual dulu ya, pencet tombol peluk di atas."],
    [51, "bubu/bubu-tenang.gif", "Kangennya udah level pengen cerita apa aja ke kamu sekarang juga."],
    [76, "bubu/bubu-peluk.gif", "KANGEN BANGET — ini sudah darurat. Tombol Panik Rindu di bawah halaman siap ditekan. 🚨"]
  ];
  function upd() {
    const v = +rg.value;
    const cur = lv.filter(l => v >= l[0]).pop();
    $("rinduBear").src = cur[1];
    $("rinduText").textContent = `Level ${v}% — ${cur[2]}`;
  }
  rg.addEventListener("input", upd); upd();
})();

/* ---- 12. Generator Kencan ---- */
(function () {
  const b = $("dateBtn"); if (!b) return;
  b.addEventListener("click", () => {
    $("dateText").textContent = wordBag("kencan");
    popSound();
  });
})();

/* ---- 13. Kalender 14 Pintu ---- */
(function () {
  const grid = $("doorGrid"); if (!grid) return;
  const opened = new Set(JSON.parse(localStorage.getItem("sc_doors") || "[]"));
  const todayDoor = ((new Date().getDate() - 1) % 14) + 1;
  for (let i = 1; i <= 14; i++) {
    const d = document.createElement("button");
    d.className = "door" + (i === todayDoor ? " today" : "") + (opened.has(i) ? " opened" : "");
    d.textContent = opened.has(i) ? "💌" : i;
    d.addEventListener("click", () => {
      opened.add(i);
      localStorage.setItem("sc_doors", JSON.stringify([...opened]));
      d.classList.add("opened"); d.textContent = "💌";
      $("doorMsg").textContent = `Pintu ${i}: ${WORDS.pintu[(i - 1) % WORDS.pintu.length]}`;
      const db = $("doorBear"); if (db) { db.src = "bubu/bubu-halo.gif"; db.hidden = false; }
      markDone("kalender"); popSound();
    });
    grid.appendChild(d);
  }
  $("doorMsg").textContent = `Pintu nomor ${todayDoor} bercahaya hari ini — tapi semua pintu boleh dibuka kok, ini bukan aturan, ini undangan.`;
})();

/* ---- 14. Pesan dalam Botol ---- */
(function () {
  const b = $("bottleBtn"); if (!b) return;
  b.addEventListener("click", () => {
    $("bottleMsg").textContent = wordBag("botol");
    markDone("botol"); popSound();
  });
})();

/* ---- 15. Buku Tamu ---- */
(function () {
  const ta = $("guestText"); if (!ta) return;
  const KEY = "sc_guestbook";
  let entries = [];
  try { entries = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { entries = []; }
  function render() {
    const list = $("guestList");
    list.innerHTML = entries.map(t =>
      `<div class="guest-entry"><strong>Surat dari Mi Amor:</strong><br />"${escapeHtml(t)}"</div>`).join("");
    $("guestWA").href = "https://wa.me/6282258934843?text=" +
      encodeURIComponent("Dari halaman Semangat-Cintaku 💌: " + (ta.value || entries[entries.length - 1] || ""));
  }
  $("guestSave").addEventListener("click", () => {
    const t = ta.value.trim();
    if (!t) return;
    entries.push(t);
    localStorage.setItem(KEY, JSON.stringify(entries));
    ta.value = "";
    render(); popSound(); burstHearts(5);
  });
  ta.addEventListener("input", render);
  render();
})();

/* ---- 16. Sertifikat ---- */
(function () {
  const el = $("certDate"); if (!el) return;
  el.textContent = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  markDone("sertifikat");
})();

/* ---- 17. Photobooth ---- */
(function () {
  const strip = $("boothStrip"); if (!strip) return;
  function fill() {
    const picks = shuffle(PHOTOS.slice(1)).slice(0, 4);
    strip.innerHTML = picks.map(p => `<figure><img src="${p[0]}" alt="${escapeHtml(p[1])}" loading="lazy" /><figcaption>${escapeHtml(p[1])}</figcaption></figure>`).join("");
  }
  $("boothBtn").addEventListener("click", () => { fill(); popSound(); });
  fill();
})();

/* ---- 18. Kapsul Waktu ---- */
(function () {
  const el = $("capsuleCountdown"); if (!el) return;
  function upd() {
    const target = new Date(ANNIVERSARY.year + 4, ANNIVERSARY.month - 1, ANNIVERSARY.day);
    const days = Math.ceil((target - new Date()) / 86400000);
    el.textContent = `Kapsul ini terbuka resmi dalam ${days} hari — 23 November 2027, ulang tahun kita yang ke-4.`;
  }
  upd();
  const card = $("capsuleCard");
  let pressT = null;
  card.addEventListener("mousedown", () => pressT = setTimeout(showTeaser, 1200));
  card.addEventListener("touchstart", () => pressT = setTimeout(showTeaser, 1200), { passive: true });
  ["mouseup", "mouseleave", "touchend"].forEach(ev => card.addEventListener(ev, () => clearTimeout(pressT)));
  function showTeaser() {
    $("capsuleTeaser").hidden = false;
    markDone("kapsul");
  }
})();

/* ---- 19. Janji-janji Farhan (ketuk beruang 7x) ---- */
(function () {
  const bears = $("heroBears"); if (!bears) return;
  let taps = 0, last = 0;
  bears.addEventListener("click", () => {
    const now = Date.now();
    taps = (now - last < 1500) ? taps + 1 : 1;
    last = now;
    if (taps >= 7) { taps = 0; openOverlay("promiseOverlay"); popSound(); }
  });
})();

/* ---- 20. Polaroid Berbicara ---- */
document.addEventListener("click", (e) => {
  const card = e.target.closest(".polaroid");
  if (!card) return;
  markDone("galeri");
  const lines = [
    "Kata Farhan: \"Yang ini favoritku. Jangan bilang-bilang foto lain.\"",
    "Kata Farhan: \"Lihat senyumnya. Itu hasil karyaku juga, dikit.\"",
    "Kata Farhan: \"Foto ini bukti: bahagia itu sederhana, asal ada dia.\"",
    "Kata Farhan: \"Setiap lihat foto ini aku lupa lagi capek.\"",
    "Kata Farhan: \"Coba zoom. Cantiknya nggak berkurang, malah nambah.\""
  ];
  const bub = $("talkBubble");
  bub.textContent = lines[Math.floor(Math.random() * lines.length)];
  bub.hidden = false;
  clearTimeout(bub._t);
  bub._t = setTimeout(() => bub.hidden = true, 4200);
});
renderBadges();

const STICKER_WALL = [{"s": "bubu/mega/angry-1.webp", "m": "Ngambek 😤"}, {"s": "bubu/mega/angry-2.gif", "m": "Ngambek 😤"}, {"s": "bubu/mega/angry-3.gif", "m": "Ngambek 😤"}, {"s": "bubu/mega/baby-1.gif", "m": "Imut 🐣"}, {"s": "bubu/mega/baby-2.gif", "m": "Imut 🐣"}, {"s": "bubu/mega/baby-3.gif", "m": "Imut 🐣"}, {"s": "bubu/mega/birthday-1.webp", "m": "Ultah 🎂"}, {"s": "bubu/mega/birthday-2.gif", "m": "Ultah 🎂"}, {"s": "bubu/mega/birthday-3.webp", "m": "Ultah 🎂"}, {"s": "bubu/mega/blush-1.gif", "m": "Malu-malu 🙈"}, {"s": "bubu/mega/blush-2.gif", "m": "Malu-malu 🙈"}, {"s": "bubu/mega/blush-3.gif", "m": "Malu-malu 🙈"}, {"s": "bubu/mega/bye-1.gif", "m": "Dadah 👋"}, {"s": "bubu/mega/bye-2.gif", "m": "Dadah 👋"}, {"s": "bubu/mega/bye-3.webp", "m": "Dadah 👋"}, {"s": "bubu/mega/cooking-1.webp", "m": "Masak 🍳"}, {"s": "bubu/mega/cooking-2.gif", "m": "Masak 🍳"}, {"s": "bubu/mega/cooking-3.webp", "m": "Masak 🍳"}, {"s": "bubu/mega/cry-1.webp", "m": "Sedih 🥺"}, {"s": "bubu/mega/cry-2.gif", "m": "Sedih 🥺"}, {"s": "bubu/mega/cry-3.webp", "m": "Sedih 🥺"}, {"s": "bubu/mega/dance-1.webp", "m": "Nari 💃"}, {"s": "bubu/mega/dance-2.gif", "m": "Nari 💃"}, {"s": "bubu/mega/dance-3.webp", "m": "Nari 💃"}, {"s": "bubu/mega/eating-1.gif", "m": "Makan 🍜"}, {"s": "bubu/mega/eating-2.gif", "m": "Makan 🍜"}, {"s": "bubu/mega/eating-3.gif", "m": "Makan 🍜"}, {"s": "bubu/mega/fighting-1.webp", "m": "Berantem 😾"}, {"s": "bubu/mega/fighting-2.gif", "m": "Berantem 😾"}, {"s": "bubu/mega/fighting-3.webp", "m": "Berantem 😾"}, {"s": "bubu/mega/flower-1.gif", "m": "Bunga 🌸"}, {"s": "bubu/mega/flower-2.gif", "m": "Bunga 🌸"}, {"s": "bubu/mega/flower-3.gif", "m": "Bunga 🌸"}, {"s": "bubu/mega/gaming-1.webp", "m": "Main Game 🎮"}, {"s": "bubu/mega/gaming-2.gif", "m": "Main Game 🎮"}, {"s": "bubu/mega/gaming-3.gif", "m": "Main Game 🎮"}, {"s": "bubu/mega/goodmorning-1.gif", "m": "Pagi ☀️"}, {"s": "bubu/mega/goodmorning-2.gif", "m": "Pagi ☀️"}, {"s": "bubu/mega/goodmorning-3.webp", "m": "Pagi ☀️"}, {"s": "bubu/mega/goodnight-1.gif", "m": "Malem 🌙"}, {"s": "bubu/mega/goodnight-2.webp", "m": "Malem 🌙"}, {"s": "bubu/mega/goodnight-3.webp", "m": "Malem 🌙"}, {"s": "bubu/mega/happy-1.gif", "m": "Senang 😄"}, {"s": "bubu/mega/happy-2.gif", "m": "Senang 😄"}, {"s": "bubu/mega/happy-3.gif", "m": "Senang 😄"}, {"s": "bubu/mega/heart-1.webp", "m": "Hati 💗"}, {"s": "bubu/mega/heart-2.gif", "m": "Hati 💗"}, {"s": "bubu/mega/heart-3.gif", "m": "Hati 💗"}, {"s": "bubu/mega/hello-1.gif", "m": "Halo 👋"}, {"s": "bubu/mega/hello-2.gif", "m": "Halo 👋"}, {"s": "bubu/mega/hug-1.gif", "m": "Peluk 🤗"}, {"s": "bubu/mega/hug-2.gif", "m": "Peluk 🤗"}, {"s": "bubu/mega/hug-3.gif", "m": "Peluk 🤗"}, {"s": "bubu/mega/jealous-1.gif", "m": "Cemburu 😒"}, {"s": "bubu/mega/jealous-2.gif", "m": "Cemburu 😒"}, {"s": "bubu/mega/jealous-3.gif", "m": "Cemburu 😒"}, {"s": "bubu/mega/kiss-1.webp", "m": "Cium 😘"}, {"s": "bubu/mega/kiss-2.gif", "m": "Cium 😘"}, {"s": "bubu/mega/kiss-3.gif", "m": "Cium 😘"}, {"s": "bubu/mega/laughing-1.webp", "m": "Ketawa 😂"}, {"s": "bubu/mega/laughing-2.gif", "m": "Ketawa 😂"}, {"s": "bubu/mega/laughing-3.gif", "m": "Ketawa 😂"}, {"s": "bubu/mega/love-1.gif", "m": "Cinta ❤️"}, {"s": "bubu/mega/love-2.gif", "m": "Cinta ❤️"}, {"s": "bubu/mega/love-3.gif", "m": "Cinta ❤️"}, {"s": "bubu/mega/missyou-1.gif", "m": "Kangen 🥹"}, {"s": "bubu/mega/missyou-2.gif", "m": "Kangen 🥹"}, {"s": "bubu/mega/missyou-3.webp", "m": "Kangen 🥹"}, {"s": "bubu/mega/music-1.gif", "m": "Musik 🎵"}, {"s": "bubu/mega/music-2.gif", "m": "Musik 🎵"}, {"s": "bubu/mega/music-3.gif", "m": "Musik 🎵"}, {"s": "bubu/mega/playing-1.gif", "m": "Main 🧸"}, {"s": "bubu/mega/playing-2.gif", "m": "Main 🧸"}, {"s": "bubu/mega/playing-3.gif", "m": "Main 🧸"}, {"s": "bubu/mega/propose-1.webp", "m": "Lamaran 💍"}, {"s": "bubu/mega/propose-2.gif", "m": "Lamaran 💍"}, {"s": "bubu/mega/propose-3.gif", "m": "Lamaran 💍"}, {"s": "bubu/mega/rain-1.webp", "m": "Hujan 🌧️"}, {"s": "bubu/mega/rain-2.webp", "m": "Hujan 🌧️"}, {"s": "bubu/mega/rain-3.webp", "m": "Hujan 🌧️"}, {"s": "bubu/mega/running-1.gif", "m": "Lari 🏃"}, {"s": "bubu/mega/running-2.gif", "m": "Lari 🏃"}, {"s": "bubu/mega/running-3.webp", "m": "Lari 🏃"}, {"s": "bubu/mega/sad-1.gif", "m": "Sedih 🥺"}, {"s": "bubu/mega/sad-2.gif", "m": "Sedih 🥺"}, {"s": "bubu/mega/sad-3.gif", "m": "Sedih 🥺"}, {"s": "bubu/mega/shy-1.gif", "m": "Malu 🙈"}, {"s": "bubu/mega/shy-2.gif", "m": "Malu 🙈"}, {"s": "bubu/mega/shy-3.gif", "m": "Malu 🙈"}, {"s": "bubu/mega/sick-1.gif", "m": "Sakit 🤒"}, {"s": "bubu/mega/sick-2.webp", "m": "Sakit 🤒"}, {"s": "bubu/mega/sick-3.webp", "m": "Sakit 🤒"}, {"s": "bubu/mega/sleep-1.gif", "m": "Tidur 😴"}, {"s": "bubu/mega/sleep-2.gif", "m": "Tidur 😴"}, {"s": "bubu/mega/sleep-3.gif", "m": "Tidur 😴"}, {"s": "bubu/mega/sorry-1.webp", "m": "Maaf 🥺"}, {"s": "bubu/mega/sorry-2.gif", "m": "Maaf 🥺"}, {"s": "bubu/mega/sorry-3.webp", "m": "Maaf 🥺"}, {"s": "bubu/mega/sseeyall-1.gif", "m": "Sseeyall ✨"}, {"s": "bubu/mega/sseeyall-2.gif", "m": "Sseeyall ✨"}, {"s": "bubu/mega/sseeyall-3.gif", "m": "Sseeyall ✨"}, {"s": "bubu/mega/thankyou-1.webp", "m": "Makasih 🙏"}, {"s": "bubu/mega/thankyou-2.webp", "m": "Makasih 🙏"}, {"s": "bubu/mega/thankyou-3.webp", "m": "Makasih 🙏"}, {"s": "bubu/mega/walking-1.gif", "m": "Jalan 🚶"}, {"s": "bubu/mega/walking-2.gif", "m": "Jalan 🚶"}, {"s": "bubu/mega/walking-3.gif", "m": "Jalan 🚶"}, {"s": "bubu/mega/winter-1.webp", "m": "Dingin 🧣"}, {"s": "bubu/mega/winter-2.gif", "m": "Dingin 🧣"}, {"s": "bubu/mega/winter-3.webp", "m": "Dingin 🧣"}, {"s": "bubu/mega/working-1.gif", "m": "Kerja 💼"}, {"s": "bubu/mega/working-2.gif", "m": "Kerja 💼"}, {"s": "bubu/mega/working-3.gif", "m": "Kerja 💼"}, {"s": "bubu/mega/stat-angry-1.jpg", "m": "Ngambek 😤"}, {"s": "bubu/mega/stat-baby-1.gif", "m": "Imut 🐣"}, {"s": "bubu/mega/stat-birthday-1.jpg", "m": "Ultah 🎂"}, {"s": "bubu/mega/stat-blush-1.gif", "m": "Malu-malu 🙈"}, {"s": "bubu/mega/stat-bye-1.jpg", "m": "Dadah 👋"}, {"s": "bubu/mega/stat-cooking-1.webp", "m": "Masak 🍳"}, {"s": "bubu/mega/stat-cry-1.webp", "m": "Sedih 🥺"}, {"s": "bubu/mega/stat-dance-1.jpg", "m": "Nari 💃"}, {"s": "bubu/mega/stat-eating-1.gif", "m": "Makan 🍜"}, {"s": "bubu/mega/stat-fighting-1.jpg", "m": "Berantem 😾"}, {"s": "bubu/mega/stat-flower-1.jpg", "m": "Bunga 🌸"}, {"s": "bubu/mega/stat-goodmorning-1.jpg", "m": "Pagi ☀️"}, {"s": "bubu/mega/stat-goodnight-1.webp", "m": "Malem 🌙"}, {"s": "bubu/mega/stat-happy-1.gif", "m": "Senang 😄"}, {"s": "bubu/mega/stat-heart-1.webp", "m": "Hati 💗"}, {"s": "bubu/mega/stat-hello-1.jpg", "m": "Halo 👋"}, {"s": "bubu/mega/stat-jealous-1.webp", "m": "Cemburu 😒"}, {"s": "bubu/mega/stat-laughing-1.jpg", "m": "Ketawa 😂"}, {"s": "bubu/mega/stat-love-1.webp", "m": "Cinta ❤️"}, {"s": "bubu/mega/stat-missyou-1.jpg", "m": "Kangen 🥹"}, {"s": "bubu/mega/stat-music-1.jpg", "m": "Musik 🎵"}, {"s": "bubu/mega/stat-playing-1.gif", "m": "Main 🧸"}, {"s": "bubu/mega/stat-propose-1.jpg", "m": "Lamaran 💍"}, {"s": "bubu/mega/stat-rain-1.webp", "m": "Hujan 🌧️"}, {"s": "bubu/mega/stat-running-1.jpg", "m": "Lari 🏃"}, {"s": "bubu/mega/stat-shy-1.gif", "m": "Malu 🙈"}, {"s": "bubu/mega/stat-sick-1.jpg", "m": "Sakit 🤒"}, {"s": "bubu/mega/stat-sleep-1.gif", "m": "Tidur 😴"}, {"s": "bubu/mega/stat-sorry-1.gif", "m": "Maaf 🥺"}, {"s": "bubu/mega/stat-thankyou-1.jpg", "m": "Makasih 🙏"}, {"s": "bubu/mega/stat-walking-1.webp", "m": "Jalan 🚶"}, {"s": "bubu/mega/stat-winter-1.jpg", "m": "Dingin 🧣"}, {"s": "bubu/mega/stat-working-1.gif", "m": "Kerja 💼"}];

/* ============================================================
   GELOMBANG EKSPANSI — games, pabrik kata, utilitas
   ============================================================ */
const BUBU_ALL = ["bubu/bubu-peluk.gif","bubu/bubu-cium.gif","bubu/bubu-cium2.gif","bubu/bubu-cium3.gif","bubu/bubu-dekat.gif","bubu/bubu-mawar.gif","bubu/bubu-tenang.gif","bubu/bubu-halo.gif","bubu/bubu-tidur.gif","bubu/bubu-tidur2.gif","bubu/bubu-tidur3.webp","bubu/bubu-sedih.gif","bubu/bubu-khawatir.gif","bubu/bubu-datar.gif","bubu/bubu-malam.gif","bubu/bubu-makan.gif","bubu/bubu-makan2.gif","bubu/bubu-makan3.gif","bubu/bubu-main.gif","bubu/bubu-boba.gif","bubu/bubu-santai.gif","bubu/bubu-insomnia.gif","bubu/bubu-kue.gif","bubu/bubu-lucu.gif","bubu/bubu-ngantuk.gif","bubu/bubu-intip.gif","bubu/bubu-nyengir.gif","bubu/bubu-nempel.gif","bubu/bubu-tepok.gif","bubu/bubu-jalan2.gif","bubu/bubu-berdua.gif","bubu/bubu-tengkurap.gif","bubu/bubu-kamar.gif","bubu/bubu-sayang.gif","bubu/bubu-love.png"];
/* ---- Dinding Stiker "Dunia Bubu Dudu" (muat bertahap) ---- */
(function () {
  const wall = $("stickerWall"); if (!wall || typeof STICKER_WALL === "undefined") return;
  const PAGE = 24;
  let shown = 0;
  const moreBtn = document.createElement("button");
  moreBtn.className = "btn btn-ghost"; moreBtn.style.gridColumn = "1 / -1";
  function renderMore() {
    const frag = document.createDocumentFragment();
    STICKER_WALL.slice(shown, shown + PAGE).forEach(item => {
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML = `<img src="${item.s}" alt="Stiker Bubu Dudu — ${escapeHtml(item.m)}" loading="lazy" /><span style="font-size:11px;font-weight:700">${escapeHtml(item.m)}</span>`;
      b.addEventListener("click", () => {
        $("stickerMsg").textContent = `Stiker "${item.m}" — Bubu & Dudu ikut merayakan harimu, Mi Amor.`;
        popSound(); burstHearts(3);
      });
      frag.appendChild(b);
    });
    shown += PAGE;
    wall.insertBefore(frag, moreBtn);
    moreBtn.textContent = shown < STICKER_WALL.length ? `Muat Lagi 🎞️ (${shown}/${STICKER_WALL.length})` : "Udah semua — 146 stiker! 🎉";
    moreBtn.disabled = shown >= STICKER_WALL.length;
  }
  wall.appendChild(moreBtn);
  moreBtn.addEventListener("click", renderMore);
  renderMore();
})();

/* ---- Hujan stiker dari mega pool ---- */
const MEGA_RAIN = (typeof STICKER_WALL !== "undefined")
  ? STICKER_WALL.filter(w => /\.(gif|webp)$/i.test(w.s)).slice(0, 60).map(w => w.s) : [];
function bearRainMega(n) {
  if (!MEGA_RAIN.length) return bearRain(n);
  const layer = $("rainLayer");
  for (let i = 0; i < n; i++) {
    const item = document.createElement("span");
    item.className = "rain-item";
    const size = 44 + Math.random() * 46;
    item.style.width = size + "px";
    item.style.left = Math.random() * 94 + "vw";
    item.style.animationDuration = (2.6 + Math.random() * 2.2) + "s";
    item.style.animationDelay = (Math.random() * 0.9) + "s";
    const img = document.createElement("img");
    img.src = MEGA_RAIN[Math.floor(Math.random() * MEGA_RAIN.length)];
    img.alt = "";
    item.appendChild(img);
    layer.appendChild(item);
    item.addEventListener("animationend", () => item.remove());
  }
}

/* ---- Strip film ---- */
(function () {
  const track = $("filmTrack"); if (!track) return;
  const imgs = PHOTOS.slice(0, 24).map(p => `<img src="${p[0]}" alt="" loading="lazy" />`).join("");
  track.innerHTML = imgs + imgs;
})();

/* ---- Galeri: filter, favorit, foto hari ini, before/after ---- */
const FAV_KEY = "sc_favs";
const favSet = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]"));
function photoCategory(src, caption) {
  const c = (src + " " + caption).toLowerCase();
  if (c.includes("kucing") || c.includes("anak bulu") || c.includes("foto85") || c.includes("foto86") || c.includes("foto87")) return "kucing";
  if (c.includes("kita") || c.includes("berdua") || c.includes("berdua") || caption.includes("kita")) return "berdua";
  if (c.includes("sidang") || c.includes("s.psi") || c.includes("gelar") || c.includes("kampus") || c.includes("psikolog")) return "sidang";
  if (c.includes("wingstop") || c.includes("seragam") || c.includes("kerja") || c.includes("name tag") || c.includes("shift") || c.includes("stok")) return "kerja";
  if (c.includes("mall") || c.includes("jalan") || c.includes("braga") || c.includes("es krim") || c.includes("minimarket") || c.includes("alfamart") || c.includes("mixue") || c.includes("bus") || c.includes("stasiun") || c.includes("tenda") || c.includes("bakso")) return "jalan";
  return "candid";
}
(function () {
  const gal = $("gallery"); if (!gal) return;
  // tombol favorit di tiap polaroid
  gal.querySelectorAll(".polaroid").forEach(card => {
    const img = card.querySelector("img");
    const src = img.getAttribute("src");
    card.dataset.cat = photoCategory(src, card.querySelector("figcaption").textContent);
    const fav = document.createElement("button");
    fav.className = "fav-heart"; fav.type = "button";
    fav.textContent = favSet.has(src) ? "❤️" : "🤍";
    fav.setAttribute("aria-label", "Tandai favorit");
    fav.addEventListener("click", (e) => {
      e.stopPropagation();
      if (favSet.has(src)) { favSet.delete(src); fav.textContent = "🤍"; }
      else { favSet.add(src); fav.textContent = "❤️"; burstHearts(4); }
      localStorage.setItem(FAV_KEY, JSON.stringify([...favSet]));
    });
    card.appendChild(fav);
  });
  // filter
  $("galleryFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]"); if (!btn) return;
    document.querySelectorAll(".gf-btn[data-filter]").forEach(b => b.classList.toggle("active", b === btn));
    const f = btn.dataset.filter;
    gal.querySelectorAll(".polaroid").forEach(card => {
      const src = card.querySelector("img").getAttribute("src");
      const show = f === "semua" || (f === "favorit" ? favSet.has(src) : card.dataset.cat === f);
      card.style.display = show ? "" : "none";
    });
  });
  $("galleryShuffle").addEventListener("click", () => {
    const cards = [...gal.children];
    shuffle(cards).forEach(c => gal.appendChild(c));
    popSound();
  });
  // foto hari ini (seeded tanggal)
  const now = new Date();
  const seed = now.getFullYear() * 372 + (now.getMonth() + 1) * 31 + now.getDate();
  const pick = PHOTOS[seed % PHOTOS.length];
  $("fotdImg").src = pick[0];
  $("fotdCaption").textContent = pick[1];
  // before/after
  const range = $("baRange");
  if (range) range.addEventListener("input", () => {
    $("baBefore").style.clipPath = `inset(0 ${100 - range.value}% 0 0)`;
  });
  // lightbox: unduh + favorit
  const dl = $("lightboxDownload"), lf = $("lightboxFav");
  function syncLb() {
    const src = $("lightboxImg").getAttribute("src");
    if (dl) dl.href = src;
    if (lf) lf.textContent = favSet.has(src) ? "❤️ Sudah Favorit" : "🤍 Jadikan Favorit";
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest(".polaroid") || e.target.closest("#lightboxPrev") || e.target.closest("#lightboxNext")) setTimeout(syncLb, 60);
  });
  if (lf) lf.addEventListener("click", () => {
    const src = $("lightboxImg").getAttribute("src");
    if (favSet.has(src)) favSet.delete(src); else favSet.add(src);
    localStorage.setItem(FAV_KEY, JSON.stringify([...favSet]));
    syncLb();
  });
})();

/* ---- Memory Match ---- */
(function () {
  const grid = $("memoryGrid"); if (!grid) return;
  let first = null, lock = false, matched = 0;
  function build() {
    matched = 0; first = null;
    const picks = shuffle(PHOTOS.slice(1)).slice(0, 6);
    const deck = shuffle([...picks, ...picks]);
    grid.innerHTML = "";
    deck.forEach(p => {
      const b = document.createElement("button");
      b.className = "memory-card"; b.textContent = "🤎"; b.dataset.src = p[0];
      b.addEventListener("click", () => flip(b));
      grid.appendChild(b);
    });
    $("memoryMsg").textContent = "Ketuk kartunya buat membalik. 6 pasang menunggu!";
  }
  function flip(b) {
    if (lock || b.classList.contains("matched") || b.innerHTML !== "🤎") return;
    b.innerHTML = `<img src="${b.dataset.src}" alt="" />`;
    popSound();
    if (!first) { first = b; return; }
    if (first.dataset.src === b.dataset.src) {
      first.classList.add("matched"); b.classList.add("matched");
      matched++; first = null;
      if (matched === 6) { $("memoryMsg").textContent = "🎉 Semua pasangan ketemu! Ingatanmu tentang kita sekuat ingatanku."; markDone("memo"); burstHearts(12); }
    } else {
      lock = true; const f = first; first = null;
      setTimeout(() => { f.innerHTML = "🤎"; b.innerHTML = "🤎"; lock = false; }, 700);
    }
  }
  $("memoryReset").addEventListener("click", build);
  build();
})();

/* ---- Whack-a-Bear ---- */
(function () {
  const grid = $("whackGrid"); if (!grid) return;
  const holes = [];
  for (let i = 0; i < 9; i++) {
    const h = document.createElement("div");
    h.className = "whack-hole";
    h.addEventListener("click", () => {
      if (h.dataset.up === "1") {
        h.dataset.up = "0"; h.innerHTML = "💫"; score++;
        $("whackMsg").textContent = "Skor: " + score + " — aduh, Bubu pusing tapi senang.";
        popSound();
        setTimeout(() => h.innerHTML = "", 250);
      }
    });
    grid.appendChild(h); holes.push(h);
  }
  let score = 0, playing = false;
  $("whackBtn").addEventListener("click", () => {
    if (playing) return;
    playing = true; score = 0;
    $("whackMsg").textContent = "Skor: 0 — mulai!";
    const iv = setInterval(() => {
      holes.forEach(h => { if (h.dataset.up !== "1") h.innerHTML = ""; });
      const h = holes[Math.floor(Math.random() * holes.length)];
      h.dataset.up = "1";
      h.innerHTML = `<img src="bubu/bubu-halo.gif" alt="" />`;
      setTimeout(() => { h.dataset.up = "0"; if (h.innerHTML) h.innerHTML = ""; }, 750);
    }, 850);
    setTimeout(() => {
      clearInterval(iv); playing = false;
      $("whackMsg").textContent = `⏰ Selesai! Skor akhir: ${score}. ${score >= 12 ? "Refleks kilat! Lencana buat kamu." : "Lumayan! Bubu masih berani muncul lagi kok."}`;
      if (score >= 12) markDone("whack");
    }, 20000);
  });
})();

/* ---- Tangkap Hati ---- */
(function () {
  const area = $("catchArea"); if (!area) return;
  let score = 0, timer = null;
  function spawn() {
    const s = document.createElement("button");
    s.className = "falling-star"; s.textContent = "💗";
    s.style.left = (4 + Math.random() * 88) + "%";
    s.style.animationDuration = (1.4 + Math.random() * 1.2) + "s";
    s.addEventListener("click", () => {
      score++; s.remove(); popSound();
      $("catchMsg").textContent = "Skor: " + score + "/15";
      if (score >= 15) { stop(); $("catchMsg").textContent = "🎉 15 hati tertangkap! Sama kayak hatiku — tertangkap kamu, nggak bisa kabur."; burstHearts(14); }
    });
    s.addEventListener("animationend", () => s.remove());
    area.appendChild(s);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  $("catchBtn").addEventListener("click", () => {
    stop(); score = 0; area.innerHTML = "";
    $("catchMsg").textContent = "Skor: 0/15 — tangkap!";
    timer = setInterval(spawn, 550);
    setTimeout(() => { if (score < 15) { stop(); $("catchMsg").textContent = "Waktu habis — skor " + score + "/15. Hatinya licin, kayak kamu pas digombalin."; } }, 22000);
  });
})();

/* ---- Tic-Tac-Toe ---- */
(function () {
  const grid = $("tttGrid"); if (!grid) return;
  let board, over;
  function build() {
    board = Array(9).fill(""); over = false;
    grid.innerHTML = "";
    board.forEach((_, i) => {
      const b = document.createElement("button");
      b.className = "ttt-cell"; b.addEventListener("click", () => play(i, b));
      grid.appendChild(b);
    });
    $("tttMsg").textContent = "Giliran kamu, sayang.";
  }
  function win(bd) {
    const L = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (const l of L) if (bd[l[0]] && bd[l[0]] === bd[l[1]] && bd[l[1]] === bd[l[2]]) return bd[l[0]];
    return bd.every(x => x) ? "draw" : null;
  }
  function play(i, b) {
    if (over || board[i]) return;
    board[i] = "❤️"; b.textContent = "❤️"; popSound();
    let w = win(board);
    if (!w) {
      const empty = board.map((v, j) => v ? null : j).filter(x => x !== null);
      if (empty.length) {
        const j = empty[Math.floor(Math.random() * empty.length)];
        board[j] = "🤎"; grid.children[j].textContent = "🤎";
      }
      w = win(board);
    }
    if (w) {
      over = true;
      $("tttMsg").textContent = w === "❤️" ? "🎉 Kamu menang! Hadiah: ciuman virtual dari Bubu (dan janji ciuman asli)." : w === "draw" ? "Seri! Kita memang seimbang — cocok." : "Bubu menang kali ini. Dia minta revanche sambil peluk. 🤗";
      if (w === "❤️") { markDone("ttt"); burstHearts(10); }
    }
  }
  $("tttReset").addEventListener("click", build);
  build();
})();

/* ---- Tebak Angka ---- */
(function () {
  const btn = $("guessBtn"); if (!btn) return;
  let target = 1 + Math.floor(Math.random() * 50), tries = 0;
  btn.addEventListener("click", () => {
    const v = +$("guessInput").value;
    if (!v || v < 1 || v > 50) { $("guessMsg").textContent = "Isi angka 1–50 dulu ya."; return; }
    tries++;
    if (v === target) {
      $("guessMsg").textContent = `🎉 BENAR! Angkanya ${target}, ketebak dalam ${tries} percobaan. Kamu memang bisa baca pikiranku. Angka baru udah aku pikirin lagi!`;
      target = 1 + Math.floor(Math.random() * 50); tries = 0; burstHearts(8);
    } else {
      $("guessMsg").textContent = v < target ? `Percobaan ${tries}: kurang gede — kayak sayangku yang terus membesar.` : `Percobaan ${tries}: kegedean — turunin dikit, sayang.`;
    }
    popSound();
  });
})();

/* ---- Hangman Romantis ---- */
(function () {
  const wordEl = $("hangWord"); if (!wordEl) return;
  const BANK = ["SAYANG", "MIAMOR", "PELUK", "RINDU", "BUBU", "DUDU", "CINTA", "BRAGA", "BAKSO", "KITA"];
  let word, guessed, lives;
  function build() {
    word = BANK[Math.floor(Math.random() * BANK.length)];
    guessed = new Set(); lives = 6; render();
    $("hangMsg").textContent = "Nyawa: 6 ❤️ — tebak katanya!";
  }
  function render() {
    wordEl.textContent = word.split("").map(ch => guessed.has(ch) ? ch : "_").join(" ");
    const keys = $("hangKeys"); keys.innerHTML = "";
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(ch => {
      const b = document.createElement("button");
      b.textContent = ch; b.disabled = guessed.has(ch);
      b.addEventListener("click", () => {
        guessed.add(ch);
        if (!word.includes(ch)) lives--;
        render(); check();
      });
      keys.appendChild(b);
    });
  }
  function check() {
    if (word.split("").every(ch => guessed.has(ch))) {
      $("hangMsg").textContent = `🎉 Katanya "${word}" — ketebak! Otak + hati kamu memang sinkron.`; burstHearts(8);
    } else if (lives <= 0) {
      $("hangMsg").textContent = `Nyawa habis — katanya "${word}". Nggak apa-apa, aku tetap sayang. Kata baru?`;
    } else {
      $("hangMsg").textContent = `Nyawa: ${lives} ❤️`;
    }
  }
  $("hangReset").addEventListener("click", build);
  build();
})();

/* ---- Word Search Cinta ---- */
(function () {
  const grid = $("wsGrid"); if (!grid) return;
  const TARGETS = ["CINTA", "SAYANG", "RINDU", "PELUK", "BUBU"];
  let solution = {}, found = new Set(), picking = [];
  function build() {
    found = new Set(); picking = []; solution = {};
    const N = 8, cells = Array.from({ length: N * N }, () => "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)]);
    TARGETS.forEach(w => {
      const horiz = Math.random() < 0.5;
      let placed = false, guard = 0;
      while (!placed && guard++ < 60) {
        const r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * (horiz ? N - w.length + 1 : N));
        const rr = horiz ? r : Math.floor(Math.random() * (N - w.length + 1)), cc = horiz ? c : Math.floor(Math.random() * N);
        let ok = true;
        for (let i = 0; i < w.length; i++) {
          const idx = (horiz ? rr : rr + i) * N + (horiz ? cc + i : cc);
          if (solution[idx] && solution[idx] !== w[i]) { ok = false; break; }
        }
        if (!ok) continue;
        for (let i = 0; i < w.length; i++) {
          const idx = (horiz ? rr : rr + i) * N + (horiz ? cc + i : cc);
          cells[idx] = w[i]; solution[idx] = w[i];
        }
        placed = true;
      }
    });
    grid.innerHTML = "";
    cells.forEach((ch, i) => {
      const b = document.createElement("button");
      b.className = "ws-cell"; b.textContent = ch; b.dataset.i = i;
      b.addEventListener("click", () => tap(b, ch));
      grid.appendChild(b);
    });
    $("wsMsg").textContent = "Ketuk huruf-hurufnya berurutan: " + TARGETS.join(", ");
  }
  function tap(b, ch) {
    if (b.classList.contains("hit")) return;
    picking.push({ b, ch });
    b.style.background = "var(--mentega)";
    const s = picking.map(p => p.ch).join("");
    const hit = TARGETS.find(w => w === s);
    if (hit) {
      picking.forEach(p => { p.b.classList.add("hit"); p.b.style.background = ""; });
      found.add(hit); picking = []; popSound();
      $("wsMsg").textContent = found.size === TARGETS.length ? "🎉 Semua kata ketemu! Kamu memang jago nyari — apalagi nyari aku di keramaian." : `Ketemu: ${[...found].join(", ")} — sisa ${TARGETS.length - found.size} kata.`;
      if (found.size === TARGETS.length) burstHearts(10);
    } else if (!TARGETS.some(w => w.startsWith(s))) {
      picking.forEach(p => p.b.style.background = "");
      picking = [];
    }
  }
  $("wsReset").addEventListener("click", build);
  build();
})();

/* ---- Reaksi Kangen ---- */
(function () {
  const box = $("reactBox"); if (!box) return;
  let state = "idle", t0 = 0, timeout = null;
  box.addEventListener("click", () => {
    if (state === "idle") {
      state = "wait"; box.textContent = "Tunggu pink… jangan diketuk dulu!"; box.classList.remove("go");
      timeout = setTimeout(() => {
        state = "go"; box.classList.add("go"); box.textContent = "KETUK SEKARANG! 💗"; t0 = performance.now();
      }, 1200 + Math.random() * 2500);
    } else if (state === "wait") {
      clearTimeout(timeout); state = "idle";
      box.textContent = "Kepagian! Itu tandanya kangennya udah nggak sabar. Coba lagi.";
    } else if (state === "go") {
      const ms = Math.round(performance.now() - t0);
      state = "idle"; box.classList.remove("go");
      box.textContent = `⚡ ${ms} ms!`;
      $("reactMsg").textContent = ms < 250 ? "Secepat itu?! Kangenmu memang level kilat. Aku juga, tahu." : ms < 450 ? "Cepat! Kangen yang terlatih dengan baik." : "Pelan-pelan aja, sayang. Kangen nggak harus balapan — yang penting sampai.";
    }
  });
})();

/* ---- Dadu Kencan ---- */
(function () {
  const btn = $("diceBtn"); if (!btn) return;
  const A = ["Jajan", "Jalan sore", "Nonton", "Masak", "Berburu", "Foto-foto"];
  const B = ["di Braga", "di mall", "di rumah aja", "keliling kota", "di taman", "di kafe kecil"];
  const D = ["🎲", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
  btn.addEventListener("click", () => {
    const a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6);
    $("diceShow").textContent = D[a] + " " + D[b];
    $("diceResult").textContent = `Takdir dadu: ${A[a - 1]} ${B[b - 1]} — total angka ${a + b}, tanggal mainnya kita atur ya. 🎲`;
    popSound();
  });
})();

/* ---- Mesin Capit ---- */
(function () {
  const btn = $("clawBtn"); if (!btn) return;
  const prizes = ["🧸 Boneka beruang mini — namanya Dudu Jr.", "🍫 Cokelat virtual — kalorinya nol, manisnya full.", "💌 Surat mini: \"Kamu hebat. Udah, itu aja. — F\"", "🌹 Mawar digital — nggak layu, kayak sayangku.", "🧋 Boba imajiner — less sugar, extra sayang.", "🎟️ Tiket kencan — berlaku kapan pun kamu mau."];
  btn.addEventListener("click", () => {
    const stage = $("clawStage");
    stage.classList.add("grab");
    setTimeout(() => {
      stage.classList.remove("grab");
      $("clawMsg").textContent = "🎉 Kena! Kamu dapat: " + prizes[Math.floor(Math.random() * prizes.length)];
      popSound(); burstHearts(6);
    }, 500);
  });
})();

/* ---- Pabrik Kata-Kata ---- */
(function () {
  const wire = (btnId, textId, fn) => {
    const b = $(btnId); if (!b) return;
    b.addEventListener("click", () => { fn(); popSound(); });
  };
  wire("compBtn", "compText", () => $("compText").textContent = wordBag("pujian"));
  wire("nickBtn", "nickText", () => $("nickText").textContent = "Mulai sekarang, panggilan barumu dari aku: \"" + WORDS.namaPanggilan[Math.floor(Math.random() * WORDS.namaPanggilan.length)] + "\" — khusus hari ini, besok bisa ganti lagi saking banyaknya stok sayang.");
  wire("pantunBtn", "pantunText", () => $("pantunText").innerText = wordBag("pantun"));
  wire("pickupBtn", "pickupText", () => $("pickupText").textContent = wordBag("pickup"));
  wire("affBtn", "affText", () => $("affText").textContent = wordBag("afirmasi"));
  wire("fortuneBtn", "fortuneText", () => $("fortuneText").textContent = wordBag("fortune"));
  wire("promiseDayBtn", "promiseDayText", () => $("promiseDayText").textContent = wordBag("janji"));
  wire("convBtn", "convText", () => $("convText").textContent = wordBag("obrolan"));
  wire("randPhotoBtn", null, () => {
    const p = PHOTOS[Math.floor(Math.random() * PHOTOS.length)];
    const img = $("randPhotoImg");
    img.src = p[0]; img.hidden = false;
    $("randPhotoText").textContent = p[1];
  });
  wire("randGifBtn", null, () => {
    const g = BUBU_ALL[Math.floor(Math.random() * BUBU_ALL.length)];
    const img = $("randGifImg");
    img.src = g; img.hidden = false;
    $("randGifText").textContent = wordBag("pujian");
  });
})();

/* ---- Mensiversary + kunjungan + surat pelan ---- */
(function () {
  const el = $("mensiText");
  if (el) {
    const now = new Date();
    let months = (now.getFullYear() - ANNIVERSARY.year) * 12 + (now.getMonth() + 1 - ANNIVERSARY.month);
    if (now.getDate() < ANNIVERSARY.day) months--;
    const next = new Date(now.getFullYear(), now.getMonth(), ANNIVERSARY.day);
    if (next <= now) next.setMonth(next.getMonth() + 1);
    const days = Math.ceil((next - now) / 86400000);
    el.textContent = `💞 Kita sudah ${months} kali mensiversary (tiap tanggal 23), dan yang berikutnya tinggal ${days} hari lagi. Siap-siap dirayakan kecil-kecilan, seperti biasa.`;
  }
  const visits = (+localStorage.getItem("sc_visits") || 0) + 1;
  localStorage.setItem("sc_visits", visits);
  const vc = $("visitCount");
  if (vc) vc.textContent = `Halaman ini sudah kamu buka ${visits} kali di perangkat ini — dan setiap kalinya, aku senang. 🤎`;
  const sl = $("slowLetterBtn");
  if (sl) sl.addEventListener("click", () => {
    const words = "Mi Amor, kalau surat ini dibaca pelan-pelan, itu karena sayangku ke kamu memang nggak pernah terburu-buru. Dia datang pelan, menetap, dan nggak berencana pergi. — Farhan".split(" ");
    const el2 = $("slowLetterText");
    el2.textContent = ""; sl.disabled = true;
    let i = 0;
    const iv = setInterval(() => {
      el2.textContent += (i ? " " : "") + words[i];
      if (++i >= words.length) { clearInterval(iv); sl.disabled = false; burstHearts(8); }
    }, 180);
  });
})();

/* ---- Bucket list (persist) ---- */
(function () {
  const box = $("bucketList"); if (!box) return;
  const items = ["Makan bakso berdua di tempat favorit", "Foto di Braga pas sore", "Nonton film sambil berbagi selimut", "Jalan pagi + sarapan bubur", "Karaoke lagu lama sampai serak", "Piknik di taman bawa bekal sendiri", "Masak bareng tanpa resep", "Lihat bintang sambil cerita masa depan"];
  const state = JSON.parse(localStorage.getItem("sc_bucket") || "{}");
  items.forEach((label, i) => {
    const l = document.createElement("label");
    if (state[i]) l.classList.add("done");
    l.innerHTML = `<input type="checkbox" ${state[i] ? "checked" : ""} /> ${escapeHtml(label)}`;
    l.querySelector("input").addEventListener("change", (e) => {
      state[i] = e.target.checked;
      l.classList.toggle("done", e.target.checked);
      localStorage.setItem("sc_bucket", JSON.stringify(state));
      if (e.target.checked) popSound();
    });
    box.appendChild(l);
  });
})();

/* ---- Player mini lengket + utilitas global ---- */
(function () {
  const sp = $("stickyPlayer");
  function syncSticky() {
    if (!sp) return;
    sp.hidden = window.scrollY < 650 || document.body.classList.contains("shot-mode");
    $("stickyTitle").textContent = "♪ " + trackLabel();
    $("stickyToggle").textContent = isPlaying() ? "⏸" : "▶";
    const fill = $("scrollProgressFill");
    const h = document.documentElement;
    const pct = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100;
    fill.style.width = pct + "%";
    $("topBtn").classList.toggle("show", window.scrollY > 700);
  }
  window.addEventListener("scroll", syncSticky, { passive: true });
  if (sp) {
    $("stickyToggle").addEventListener("click", () => { togglePlay(); setTimeout(syncSticky, 60); });
    $("stickyNext").addEventListener("click", () => { nextTrack(false); setTimeout(syncSticky, 60); });
  }
  $("topBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  // judul tab berubah saat ditinggal
  const origTitle = document.title;
  document.addEventListener("visibilitychange", () => {
    document.title = document.hidden ? "balik lagi yaa 🥺 — Mi Amor" : origTitle;
  });
  // toggle utilitas
  $("fontToggle").addEventListener("click", () => document.body.classList.toggle("bigfont"));
  $("motionToggle").addEventListener("click", () => document.body.classList.toggle("reduced-motion"));
  $("petalToggle").addEventListener("click", (e) => {
    const off = document.body.classList.toggle("no-petals");
    e.target.textContent = off ? "🌸 Hujan Kelopak: OFF" : "🌸 Hujan Kelopak: ON";
    document.querySelectorAll(".petal").forEach(p => p.style.display = off ? "none" : "");
  });
  function modeRain(cls, txt, n) {
    const layer = $("rainLayer");
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = cls; s.textContent = txt;
      s.style.left = Math.random() * 96 + "vw";
      s.style.fontSize = (14 + Math.random() * 16) + "px";
      s.style.animationDuration = (1.8 + Math.random() * 2) + "s";
      layer.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    }
  }
  $("rainModeBtn").addEventListener("click", () => modeRain("mode-rain-item", "💧", 26));
  $("snowModeBtn").addEventListener("click", () => modeRain("mode-snow-item", "🤍", 26));
  $("shotModeBtn").addEventListener("click", () => {
    document.body.classList.add("shot-mode");
    $("shareCard").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.body.classList.remove("shot-mode"), 6000);
  });
  // goyangkan HP = hujan beruang (fallback: tombol hujan)
  let lastShake = 0;
  window.addEventListener("devicemotion", (e) => {
    const a = e.accelerationIncludingGravity;
    if (!a) return;
    const force = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0);
    if (force > 55 && Date.now() - lastShake > 2500) { lastShake = Date.now(); bearRainMega(10); }
  });
  // beruang footer acak tiap muat
  const bears = document.querySelectorAll(".footer-bear");
  if (bears.length > 1) {
    const keep = Math.floor(Math.random() * bears.length);
    bears.forEach((b, i) => { if (i !== keep) b.style.display = "none"; });
  }
  // tombol suara topbar = suara pop on/off
  const sb = $("soundBtn");
  if (sb) sb.addEventListener("click", () => {
    SOUND_ON = !SOUND_ON;
    sb.textContent = SOUND_ON ? "🔊" : "🔇";
    if (SOUND_ON) popSound();
  });
  syncSticky();
})();

// ============================================================
//  BAHASA BOTIL 🍼 — babytalk ala anak ~3 tahun (cadel), BUKAN alay.
//  Kosakata resmi Farhan & Bebi didahulukan, ekstensi cadel kedua.
//  Tanpa pemanjangan huruf. Mesinnya menukar teks tampil per kata,
//  menyimpan teks asli, dan memulihkannya persis saat dimatikan.
//  Angka, tanggal, nama (Shalmaria/Farhan/Mi Amor) tidak disentuh.
// ============================================================
const BOTIL_PHRASES = [
  ["terima kasih", "maaci"],
  ["sama-sama", "ama-ama"]
];
const BOTIL_WORDS = {
  // --- Kosakata resmi Farhan (persis dari kamus mereka) ---
  "kangen": "tanen",
  "semangat": "cemangat",
  "makan": "mam",
  "minum": "num",
  "susu": "tutu",
  "kamu": "kamo",
  "tidak": "ndak",
  "nggak": "ndak",
  "enggak": "ndak",
  // --- Ekstensi cadel anak kecil (singkat & sederhana) ---
  "sayang": "cayang",
  "sayangku": "cayangku",
  "tidur": "bobok",
  "peluk": "peyuk",
  "takut": "atut",
  "sakit": "tatit",
  "ini": "ni",
  "itu": "tu",
  "sama": "ama",
  "pergi": "pegi",
  "belum": "belom",
  "baru": "balu",
  "orang": "olang",
  "lucu": "ucu",
  "kasih": "kacih",
  "selamat": "celamat",
  "senyum": "cenyum",
  "sedih": "cedih",
  "senang": "cenang",
  "semua": "cemua",
  "selalu": "celalu",
  "semoga": "cemoga",
  "seperti": "ceperti",
  "sedikit": "cedikit",
  "siapa": "ciapa",
  "sini": "cini",
  "sana": "cana",
  "suka": "cuka",
  "sudah": "udah",
  "saja": "aja",
  "bisa": "bica",
  "masih": "macih",
  "pintar": "pintal",
  "pacar": "pacal",
  "kabar": "kabal",
  "hari": "hali",
  "cantik": "canti",
  "capek": "cape",
  "enak": "ena",
  "cium": "cup"
};
const BOTIL_PROTECT = ["Shalmaria Lastrima", "Shalmaria", "Mi Amor", "Farhan", "Bubu", "Dudu", "Yier", "Wingstop", "Mercu Buana", "S.Psi", "Braga"];
const BOTIL_KEYS = Object.keys(BOTIL_WORDS).sort(function (a, b) { return b.length - a.length; });
const BOTIL_RE = new RegExp("(^|[^A-Za-zÀ-ÿ])(" + BOTIL_KEYS.join("|") + ")(?![A-Za-zÀ-ÿ])", "gi");

function botilMatchCase(orig, repl) {
  if (orig.length > 1 && orig === orig.toUpperCase()) return repl.toUpperCase();
  if (orig.charAt(0) === orig.charAt(0).toUpperCase()) return repl.charAt(0).toUpperCase() + repl.slice(1);
  return repl;
}

function botilizeText(text, useBebi) {
  if (!text) return text;
  let out = text;
  // Di judul/sapaan/alamat surat, "Mi Amor" jadi panggilan botilnya: Bebi
  if (useBebi) out = out.replace(/Mi Amor/g, CONFIG.HER_BEBI);
  // Lindungi nama & istilah khusus pakai placeholder
  const masks = [];
  BOTIL_PROTECT.forEach(function (name, i) {
    if (out.indexOf(name) !== -1) {
      const ph = "\uE000" + i + "\uE001";
      masks.push([ph, name]);
      out = out.split(name).join(ph);
    }
  });
  // Frasa dulu, baru kata per kata
  BOTIL_PHRASES.forEach(function (pair) {
    const re = new RegExp("(^|[^A-Za-zÀ-ÿ])(" + pair[0] + ")(?![A-Za-zÀ-ÿ])", "gi");
    out = out.replace(re, function (m, pre, word) { return pre + botilMatchCase(word, pair[1]); });
  });
  out = out.replace(BOTIL_RE, function (m, pre, word) {
    return pre + botilMatchCase(word, BOTIL_WORDS[word.toLowerCase()]);
  });
  masks.forEach(function (pair) { out = out.split(pair[0]).join(pair[1]); });
  return out;
}

const botilOriginals = new Map();
let botilOnState = false;

function botilSkipNode(node) {
  const el = node.parentElement;
  if (!el) return true;
  if (el.closest("script, style, noscript, textarea, input, select, [data-nobotil]")) return true;
  return false;
}

function botilTransformNode(node) {
  if (botilSkipNode(node)) return;
  const current = node.nodeValue;
  if (!current || !current.trim()) return;
  let original;
  if (botilOriginals.has(node)) {
    original = botilOriginals.get(node);
    const expected = botilizeText(original, !!node.parentElement.closest("[data-bebi]"));
    if (current === expected) return; // gema dari transform sendiri
    original = current; // situs menulis teks baru: jadikan ini aslinya
    botilOriginals.set(node, original);
  } else {
    original = current;
    botilOriginals.set(node, original);
  }
  const out = botilizeText(original, !!node.parentElement.closest("[data-bebi]"));
  if (out !== current) node.nodeValue = out;
}

function botilWalk(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const nodes = [];
  let n;
  while ((n = walker.nextNode())) nodes.push(n);
  nodes.forEach(botilTransformNode);
}

function botilRestoreAll() {
  botilOriginals.forEach(function (orig, node) {
    if (node.isConnected && node.nodeValue !== orig) node.nodeValue = orig;
  });
  botilOriginals.clear();
}

const botilObserver = new MutationObserver(function (muts) {
  if (!botilOnState) return;
  muts.forEach(function (m) {
    if (m.type === "characterData") botilTransformNode(m.target);
    m.addedNodes.forEach(function (nd) {
      if (nd.nodeType === 3) botilTransformNode(nd);
      else if (nd.nodeType === 1) botilWalk(nd);
    });
  });
});

function syncLangUI() {
  const b = document.getElementById("langBotil");
  const s = document.getElementById("langBiasa");
  const t = document.getElementById("botilToggle");
  if (b) b.classList.toggle("active", botilOnState);
  if (s) s.classList.toggle("active", !botilOnState);
  if (t) t.classList.toggle("active", botilOnState);
}

function setBotilMode(on, save) {
  botilOnState = !!on;
  if (save !== false) {
    try { localStorage.setItem("sc_lang", botilOnState ? "botil" : "biasa"); } catch (e) { /* abaikan */ }
  }
  if (botilOnState) {
    botilWalk(document.body);
    botilObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
  } else {
    botilObserver.disconnect();
    botilRestoreAll();
  }
  syncLangUI();
}

(function initBotil() {
  const b = document.getElementById("langBotil");
  const s = document.getElementById("langBiasa");
  const t = document.getElementById("botilToggle");
  if (b) b.addEventListener("click", function () { setBotilMode(true); });
  if (s) s.addEventListener("click", function () { setBotilMode(false); });
  if (t) t.addEventListener("click", function () { setBotilMode(!botilOnState); });
  let saved = null;
  try { saved = localStorage.getItem("sc_lang"); } catch (e) { /* abaikan */ }
  if (saved === "botil") setBotilMode(true, false);
  else syncLangUI();
})();

// Buat dipakai generator/konten dinamis lain bila perlu
window.botilizeText = botilizeText;
window.setBotilMode = setBotilMode;
