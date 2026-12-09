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
    ["foto/foto115.jpg", "Lanyard REGULER, tapi kamu nggak pernah reguler di mataku — selalu spesial."],
    ["foto/foto116.jpg", "Seragam Wingstop lagi — mode andalan yang bikin aku jatuh cinta dari awal."],
    ["foto/foto117.jpg", "Di balik meja kasir Wingstop, senyumnya tetap nomor satu."],
    ["foto/foto118.jpg", "Selfie dari arsip spesial, baru dibuka hari ini. Kamu itu bukti bahwa ketulusan bisa dikemas dalam satu orang yang juga lembut. Paket langka, dan aku yang dapat."],
    ["foto/foto119.jpg", "Satu lagi koleksi pribadi yang akhirnya tampil. Kalau bekal makan siang bisa iri, tanaman kecil pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto120.jpg", "Dari folder rahasia, khusus buat halaman ini. Kamu tahu tidak, Bebi? Dudu nyisir bulu Bubu pelan-pelan — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu."],
    ["foto/foto121.jpg", "Selfie sederhana, efeknya ke aku tidak sederhana. Senyummu itu yang tidak dijual di mana pun: seperti lampu kecil di teras rumah. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto122.jpg", "Edisi arsip: senyum yang sama, sayang yang bertambah. HP-ku saja pakai mode hemat baterai. Hatiku ke kamu mode boros terus — sayangnya full, tidak pernah irit, tidak pernah lowbat."],
    ["foto/foto123.jpg", "Foto lama, rasa barunya tetap terasa. Aku bukan tukang parkir hati, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu."],
    ["foto/foto124.jpg", "Simpanan lama akhirnya naik panggung. Kalau kangen ini stiker, dia pasti stiker Bubu yang manyun menunggu — dan aku pengirimnya, berulang kali, setiap hari."],
    ["foto/foto125.jpg", "Candid versi rumahan, tetap bintang utama. Di tepi danau, dari semua yang bisa dilihat, mataku tetap pulang ke kamu. Kamu memang standar tertinggi di semua tempat."],
    ["foto/foto126.jpg", "Dari masa-masa awal, senyumnya sudah segini memikat. Kalau bantal bisa iri, lilin aroma pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto127.jpg", "Satu frame kecil dari hari-hari yang aku syukuri. Bubi, dengar ya: kamu itu tekun, berani, dan pintar dalam satu paket. Aku yang buka paketnya tiap hari, dan tidak pernah bosan."],
    ["foto/foto128.jpg", "Selfie ini dulu cuma aku yang lihat. Sekarang resmi dipamerkan. Senyummu itu yang makin lama makin berharga: seperti tutu hangat di malam dingin. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto129.jpg", "Pose santai, pesonanya tidak santai. Kalau rindu itu bisa ditimbang, timbangan di pasar tradisional pasti jebol tiap aku jauh dari kamu siang ini."],
    ["foto/foto130.jpg", "Arsip lama, kualitas gemasnya tidak menurun. Kalau rindu itu bisa ditimbang, timbangan di taman safari mini pasti jebol tiap aku jauh dari kamu hari ini."],
    ["foto/foto131.jpg", "Ditemukan di folder lama, langsung jadi favorit baru. Kangen itu seperti lagu yang terputar terus: makin ditunggu makin terasa lama. Obatnya cuma satu: kamu."],
    ["foto/foto132.jpg", "Selfie tanpa rencana, hasilnya selalu di luar rencana: terlalu manis. Senyum kamu itu seperti wedang ronde di hari panas: sederhana, tapi efek segarnya ke aku luar biasa."],
    ["foto/foto133.jpg", "Edisi simpanan: wajah yang tidak pernah gagal bikin aku senyum. Kalau botol minum bisa iri, helm pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto134.jpg", "Dari galeri pribadi Farhan, dipindahkan ke galeri ini. Kalau senyummu bisa dijual per porsi kayak pizza, aku rela antre paling depan tiap hari — dan tetap merasa kurang."],
    ["foto/foto135.jpg", "Foto ini buktinya: dari dulu pun sudah segini bersinarnya. Senyummu itu yang selalu ada pas dibutuhkan: seperti tutu hangat di malam dingin. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto136.jpg", "Satu lagi alasan kenapa folder ini tidak pernah aku hapus. Kalau rindu itu bisa ditimbang, timbangan di tepi danau pasti jebol tiap aku jauh dari kamu habis mam nanti."],
    ["foto/foto137.jpg", "Selfie hari biasa, pemiliknya luar biasa. Kalau rindu itu bisa ditimbang, timbangan di toko buku pasti jebol tiap aku jauh dari kamu besok pagi."],
    ["foto/foto138.jpg", "Selfie dari arsip spesial, baru dibuka hari ini. Peyuk ini khusus edisi capek: lebih erat, lebih lama, dan bonus usapan punggung pelan-pelan sampai kamu tenang."],
    ["foto/foto139.jpg", "Arsip mirror selfie pakai dress merah pita pas jalan-jalan — casing HP-nya kotak-kotak, bibirnya manyun, hasilnya manis."],
    ["foto/foto140.jpg", "Satu lagi koleksi pribadi yang akhirnya tampil. Kalau tas kecil bisa iri, selimut pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto141.jpg", "Dari folder rahasia, khusus buat halaman ini. Kamu itu bukti bahwa kesabaran bisa dikemas dalam satu orang yang juga ceria. Paket langka, dan aku yang dapat."],
    ["foto/foto142.jpg", "Selfie sederhana, efeknya ke aku tidak sederhana. Senyum kamu itu seperti matahari setelah hujan: tidak besar-besar amat, tapi seluruh suasana langsung berubah karenanya."],
    ["foto/foto143.jpg", "Edisi arsip: senyum yang sama, sayang yang bertambah. Senyummu punya jadwal tayang favoritku: pas kamu cerita hal yang kamu sukai. Semua episodenya aku tonton tanpa pernah skip."],
    ["foto/foto144.jpg", "Foto lama, rasa barunya tetap terasa. Kalau rindu itu bisa ditimbang, timbangan di rooftop gedung pasti jebol tiap aku jauh dari kamu hari ini."],
    ["foto/foto145.jpg", "Simpanan lama akhirnya naik panggung. Kalau rindu itu bisa ditimbang, timbangan di warung kopi pasti jebol tiap aku jauh dari kamu malam ini."],
    ["foto/foto146.jpg", "Candid versi rumahan, tetap bintang utama. Peyuk edisi khusus: dilengkapi keheningan yang nyaman. Simpan baik-baik, tidak ada tanggal kedaluwarsanya."],
    ["foto/foto147.jpg", "Dari masa-masa awal, senyumnya sudah segini memikat. Kalau pulpen bisa iri, jaket pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto148.jpg", "Satu frame kecil dari hari-hari yang aku syukuri. Dudu saja sampai nari kecil tiap Bubu lewat. Apalagi aku, yang tiap hari lihat kamu lewat di hidupku."],
    ["foto/foto149.jpg", "Selfie ini dulu cuma aku yang lihat. Sekarang resmi dipamerkan. Senyummu itu yang selalu ada pas dibutuhkan: seperti lampu kecil di teras rumah. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto150.jpg", "Pose santai, pesonanya tidak santai. Senyummu punya jadwal tayang favoritku: pas bangun tidur masih bingung. Semua episodenya aku tonton tanpa pernah skip."],
    ["foto/foto151.jpg", "Arsip lama, kualitas gemasnya tidak menurun. Aku tidak jago berpantun — tapi demi kamu aku latihan tiap hari. Hasilnya ya situs ini: bukti latihan yang tidak pernah selesai."],
    ["foto/foto152.jpg", "Ditemukan di folder lama, langsung jadi favorit baru. Bubu kalau kangen Dudu, dia ngitung jam sampai Dudu pulang. Aku kalau kangen kamu: semua itu, plus buka situs ini."],
    ["foto/foto153.jpg", "Selfie tanpa rencana, hasilnya selalu di luar rencana: terlalu manis. Peyuk virtual terkirim nanti malam: kekuatan sedang. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali."],
    ["foto/foto154.jpg", "Edisi simpanan: wajah yang tidak pernah gagal bikin aku senyum. Kamu tahu tidak, Bebi? Dudu ngasih bunga liar ke Bubu — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu."],
    ["foto/foto155.jpg", "Dari galeri pribadi Farhan, dipindahkan ke galeri ini. Kata orang, tidak ada yang sempurna. Berarti orang-orang itu belum pernah lihat kamu lagi ketawa lepas."],
    ["foto/foto156.jpg", "Foto ini buktinya: dari dulu pun sudah segini bersinarnya. Senyum kamu itu seperti lampu taman pas senja: tidak besar-besar amat, tapi seluruh suasana langsung berubah karenanya."],
    ["foto/foto157.jpg", "Satu lagi alasan kenapa folder ini tidak pernah aku hapus. Aku tidak perlu bintang jatuh buat tahu masa depanku. Cukup lihat siapa yang ada di sebelahku sekarang: kamu. Jelas sudah."],
    ["foto/foto158.jpg", "Selfie hari biasa, pemiliknya luar biasa. Aku bukan sopir antar-jemput, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu."],
    ["foto/foto159.jpg", "Selfie dari arsip spesial, baru dibuka hari ini. Bubu kalau kangen Dudu, dia lihat foto Dudu terus senyum sendiri. Aku kalau kangen kamu: semua itu, plus buka situs ini."],
    ["foto/foto160.jpg", "Satu lagi koleksi pribadi yang akhirnya tampil. Peyuk virtual terkirim akhir pekan ini: kekuatan kuat. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali."],
    ["foto/foto161.jpg", "Dari folder rahasia, khusus buat halaman ini. Kalau kunci motor bisa iri, payung pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto162.jpg", "Selfie sederhana, efeknya ke aku tidak sederhana. Senyum kamu itu seperti es kelapa muda di hari panas: sederhana, tapi efek segarnya ke aku luar biasa."],
    ["foto/foto163.jpg", "Edisi arsip: senyum yang sama, sayang yang bertambah. Senyummu itu yang cuma ada satu di dunia: seperti lagu lama yang tiba-tiba terputar. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto164.jpg", "Foto lama, rasa barunya tetap terasa. Bubu kalau kaget saja Dudu langsung luluh. Kamu? Kamu tidak usah ngapa-ngapain — aku sudah luluh duluan sebelum kamu mulai."],
    ["foto/foto165.jpg", "Simpanan lama akhirnya naik panggung. Aku bukan chef pribadi, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu."],
    ["foto/foto166.jpg", "Candid versi rumahan, tetap bintang utama. Kalau kangen ini stiker, dia pasti stiker Bubu yang lihat ke arah pintu — dan aku pengirimnya, berulang kali, setiap hari."],
    ["foto/foto167.jpg", "Dari masa-masa awal, senyumnya sudah segini memikat. Pipimu pas manja itu melanggar aturan fisika: harusnya orang biasa saja tidak bisa segemas itu. Kamu pengecualian resminya."],
    ["foto/foto168.jpg", "Satu frame kecil dari hari-hari yang aku syukuri. Kalau stiker bisa iri, jam tangan pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto169.jpg", "Selfie ini dulu cuma aku yang lihat. Sekarang resmi dipamerkan. Kata orang, tidak ada yang sempurna. Berarti orang-orang itu belum pernah lihat kamu lagi ngemil santai."],
    ["foto/foto170.jpg", "Pose santai, pesonanya tidak santai. Senyummu itu yang tidak dijual di mana pun: seperti tutu hangat di malam dingin. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto171.jpg", "Arsip lama, kualitas gemasnya tidak menurun. Kalau rindu itu bisa ditimbang, timbangan di kebun teh pasti jebol tiap aku jauh dari kamu pagi ini."],
    ["foto/foto172.jpg", "Ditemukan di folder lama, langsung jadi favorit baru. Kalau rindu itu bisa ditimbang, timbangan di pinggir pantai pasti jebol tiap aku jauh dari kamu sebelum bobok."],
    ["foto/foto173.jpg", "Selfie tanpa rencana, hasilnya selalu di luar rencana: terlalu manis. Kalau kangen ini stiker, dia pasti stiker Bubu yang pegang HP terus — dan aku pengirimnya, berulang kali, setiap hari."],
    ["foto/foto174.jpg", "Edisi simpanan: wajah yang tidak pernah gagal bikin aku senyum. Dudu saja sampai lupa mau ngapain tiap Bubu lewat. Apalagi aku, yang tiap hari lihat kamu lewat di hidupku."],
    ["foto/foto175.jpg", "Dari galeri pribadi Farhan, dipindahkan ke galeri ini. Kalau charger bisa iri, kaos kaki pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto176.jpg", "Foto ini buktinya: dari dulu pun sudah segini bersinarnya. Bubu senyum, Dudu meleleh. Kamu senyum, aku meleleh. Rumus ini berlaku universal dan sudah teruji di dua spesies berbeda."],
    ["foto/foto177.jpg", "Satu lagi alasan kenapa folder ini tidak pernah aku hapus. Senyummu itu yang tidak pernah rusak oleh waktu: seperti lampu kecil di teras rumah. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto178.jpg", "Selfie hari biasa, pemiliknya luar biasa. Kalau rindu itu bisa ditimbang, timbangan di teras rumah pasti jebol tiap aku jauh dari kamu sekarang juga."],
    ["foto/foto179.jpg", "Selfie dari arsip spesial, baru dibuka hari ini. Aku bukan ahli penghangat kaki, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu."],
    ["foto/foto180.jpg", "Satu lagi koleksi pribadi yang akhirnya tampil. Peyuk virtual terkirim pas hujan turun: kekuatan maksimal. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali."],
    ["foto/foto181.jpg", "Dari folder rahasia, khusus buat halaman ini. Kata orang, tidak ada yang sempurna. Berarti orang-orang itu belum pernah lihat kamu lagi serius baca."],
    ["foto/foto182.jpg", "Selfie sederhana, efeknya ke aku tidak sederhana. Kalau kalung bisa iri, buku catatan pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto183.jpg", "Edisi arsip: senyum yang sama, sayang yang bertambah. Senyum kamu itu seperti lampu sein yang akhirnya nyala: tidak besar-besar amat, tapi seluruh suasana langsung berubah karenanya."],
    ["foto/foto184.jpg", "Foto lama, rasa barunya tetap terasa. Senyummu punya jadwal tayang favoritku: pas aku berhasil membuatmu tertawa. Semua episodenya aku tonton tanpa pernah skip."],
    ["foto/foto185.jpg", "Simpanan lama akhirnya naik panggung. Kalau rindu itu bisa ditimbang, timbangan di taman bermain pasti jebol tiap aku jauh dari kamu pas hujan turun."],
    ["foto/foto186.jpg", "Candid versi rumahan, tetap bintang utama. Kalau rindu itu bisa ditimbang, timbangan di rumah makan padang pasti jebol tiap aku jauh dari kamu habis mam nanti."],
    ["foto/foto187.jpg", "Dari masa-masa awal, senyumnya sudah segini memikat. Peyuk virtual terkirim habis mam nanti: kekuatan kuat. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali."],
    ["foto/foto188.jpg", "Satu frame kecil dari hari-hari yang aku syukuri. Bubi, dengar ya: kamu itu gemas, tenang, dan manis dalam satu paket. Aku yang buka paketnya tiap hari, dan tidak pernah bosan."],
    ["foto/foto189.jpg", "Selfie ini dulu cuma aku yang lihat. Sekarang resmi dipamerkan. Bubi, dengar ya: kamu itu ceria, humoris, dan jujur dalam satu paket. Aku yang buka paketnya tiap hari, dan tidak pernah bosan."],
    ["foto/foto190.jpg", "Pose santai, pesonanya tidak santai. Senyum kamu itu seperti lilin kecil di ruangan gelap: tidak besar-besar amat, tapi seluruh suasana langsung berubah karenanya."],
    ["foto/foto191.jpg", "Arsip lama, kualitas gemasnya tidak menurun. Senyummu punya jadwal tayang favoritku: pas lihat makanan datang. Semua episodenya aku tonton tanpa pernah skip."],
    ["foto/foto192.jpg", "Ditemukan di folder lama, langsung jadi favorit baru. Kalau rindu itu bisa ditimbang, timbangan di rumah makan padang pasti jebol tiap aku jauh dari kamu besok pagi."],
    ["foto/foto193.jpg", "Selfie tanpa rencana, hasilnya selalu di luar rencana: terlalu manis. Kangen itu seperti hujan yang tidak reda-reda: makin ditunggu makin terasa lama. Obatnya cuma satu: kamu."],
    ["foto/foto194.jpg", "Edisi simpanan: wajah yang tidak pernah gagal bikin aku senyum. Peyuk edisi khusus: dilengkapi usapan punggung pelan. Simpan baik-baik, tidak ada tanggal kedaluwarsanya."],
    ["foto/foto195.jpg", "Dari galeri pribadi Farhan, dipindahkan ke galeri ini. Kalau ada piala buat orang paling sabar, panitia pasti capek — soalnya tiap tahun juaranya kamu lagi, kamu lagi."],
    ["foto/foto196.jpg", "Foto ini buktinya: dari dulu pun sudah segini bersinarnya. Kamu itu bukti bahwa kebaikan hati bisa dikemas dalam satu orang yang juga bijak. Paket langka, dan aku yang dapat."],
    ["foto/foto197.jpg", "Satu lagi alasan kenapa folder ini tidak pernah aku hapus. Senyummu itu yang tidak pernah rusak oleh waktu: seperti tutu hangat di malam dingin. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto198.jpg", "Selfie hari biasa, pemiliknya luar biasa. Orang bilang jangan bermain api. Untung kamu bukan api — kamu lampu tidur: aman, hangat, dan bikin betah."],
    ["foto/foto199.jpg", "Selfie dari arsip spesial, baru dibuka hari ini. Aku bukan penyedia bahu resmi, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu."],
    ["foto/foto200.jpg", "Satu lagi koleksi pribadi yang akhirnya tampil. Bubu kalau kangen Dudu, dia meluk guling erat-erat. Aku kalau kangen kamu: semua itu, plus buka situs ini."],
    ["foto/foto201.jpg", "Dari folder rahasia, khusus buat halaman ini. Peyuk edisi khusus: dilengkapi janji tidak akan pergi ke mana-mana. Simpan baik-baik, tidak ada tanggal kedaluwarsanya."],
    ["foto/foto202.jpg", "Selfie sederhana, efeknya ke aku tidak sederhana. Kata orang, tidak ada yang sempurna. Berarti orang-orang itu belum pernah lihat kamu baru bangun tidur."],
    ["foto/foto203.jpg", "Edisi arsip: senyum yang sama, sayang yang bertambah. Di rumah makan padang, dari semua yang bisa dilihat, mataku tetap pulang ke kamu. Kamu memang standar tertinggi di semua tempat."],
    ["foto/foto204.jpg", "Foto lama, rasa barunya tetap terasa. Senyummu itu yang makin lama makin berharga: seperti lampu kecil di teras rumah. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto205.jpg", "Simpanan lama akhirnya naik panggung. Kalau rindu itu bisa ditimbang, timbangan di kaki gunung pasti jebol tiap aku jauh dari kamu nanti malam."],
    ["foto/foto206.jpg", "Candid versi rumahan, tetap bintang utama. Aku bukan petugas pengantar tutu, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu."],
    ["foto/foto207.jpg", "Dari masa-masa awal, senyumnya sudah segini memikat. Bubu kalau kangen Dudu, dia duduk di dekat pintu. Aku kalau kangen kamu: semua itu, plus buka situs ini."],
    ["foto/foto208.jpg", "Dimsum date pas jalan-jalan: kukusan boleh banyak, yang paling aku tunggu tetap senyumnya."],
    ["foto/foto209.jpg", "Satu frame kecil dari hari-hari yang aku syukuri. Kamu itu bukti bahwa ketulusan bisa dikemas dalam satu orang yang juga lembut. Paket langka, dan aku yang dapat."],
    ["foto/foto210.jpg", "Selfie ini dulu cuma aku yang lihat. Sekarang resmi dipamerkan. Kalau bekal makan siang bisa iri, tanaman kecil pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto211.jpg", "Pose santai, pesonanya tidak santai. Kamu tahu tidak, Bebi? Dudu nyisir bulu Bubu pelan-pelan — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu."],
    ["foto/foto212.jpg", "Mirror selfie dulu sebelum lanjut jalan-jalan — modelnya tetap orang yang sama, fotografernya cermin. 🪞"],
    ["foto/foto213.jpg", "Arsip lama, kualitas gemasnya tidak menurun. Senyummu itu yang tidak dijual di mana pun: seperti lampu kecil di teras rumah. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto214.jpg", "Ditemukan di folder lama, langsung jadi favorit baru. HP-ku saja pakai mode hemat baterai. Hatiku ke kamu mode boros terus — sayangnya full, tidak pernah irit, tidak pernah lowbat."],
    ["foto/foto215.jpg", "Selfie tanpa rencana, hasilnya selalu di luar rencana: terlalu manis. Aku bukan tukang parkir hati, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu."],
    ["foto/foto216.jpg", "Edisi simpanan: wajah yang tidak pernah gagal bikin aku senyum. Kalau kangen ini stiker, dia pasti stiker Bubu yang manyun menunggu — dan aku pengirimnya, berulang kali, setiap hari."],
    ["foto/foto217.jpg", "Tangannya melambai menutup kamera pas jalan-jalan — piring hijau sudah kosong, gelas hijau masih setia menemani."],
    ["foto/foto218.jpg", "Dari galeri pribadi Farhan, dipindahkan ke galeri ini. Di tepi danau, dari semua yang bisa dilihat, mataku tetap pulang ke kamu. Kamu memang standar tertinggi di semua tempat."],
    ["foto/foto219.jpg", "Foto ini buktinya: dari dulu pun sudah segini bersinarnya. Kalau bantal bisa iri, lilin aroma pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto220.jpg", "Satu lagi alasan kenapa folder ini tidak pernah aku hapus. Bubi, dengar ya: kamu itu tekun, berani, dan pintar dalam satu paket. Aku yang buka paketnya tiap hari, dan tidak pernah bosan."],
    ["foto/foto221.jpg", "Shift boleh panjang, senyumnya tidak pernah pendek."],
    ["foto/foto222.jpg", "Selfie hari biasa, pemiliknya luar biasa. Senyummu itu yang makin lama makin berharga: seperti tutu hangat di malam dingin. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto223.jpg", "Selfie dari arsip spesial, baru dibuka hari ini. Kalau rindu itu bisa ditimbang, timbangan di pasar tradisional pasti jebol tiap aku jauh dari kamu siang ini."],
    ["foto/foto224.jpg", "Satu lagi koleksi pribadi yang akhirnya tampil. Kalau rindu itu bisa ditimbang, timbangan di taman safari mini pasti jebol tiap aku jauh dari kamu hari ini."],
    ["foto/foto225.jpg", "Dari folder rahasia, khusus buat halaman ini. Kangen itu seperti lagu yang terputar terus: makin ditunggu makin terasa lama. Obatnya cuma satu: kamu."],
    ["foto/foto226.jpg", "Topi stroberi raksasa pas lagi di rumah — fashion week kalah telak."],
    ["foto/foto227.jpg", "Selfie sederhana, efeknya ke aku tidak sederhana. Senyum kamu itu seperti wedang ronde di hari panas: sederhana, tapi efek segarnya ke aku luar biasa."],
    ["foto/foto228.jpg", "Edisi arsip: senyum yang sama, sayang yang bertambah. Kalau botol minum bisa iri, helm pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto229.jpg", "Foto lama, rasa barunya tetap terasa. Kalau senyummu bisa dijual per porsi kayak pizza, aku rela antre paling depan tiap hari — dan tetap merasa kurang."],
    ["foto/foto230.jpg", "Simpanan lama akhirnya naik panggung. Senyummu itu yang selalu ada pas dibutuhkan: seperti tutu hangat di malam dingin. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto231.jpg", "Candid versi rumahan, tetap bintang utama. Kalau rindu itu bisa ditimbang, timbangan di tepi danau pasti jebol tiap aku jauh dari kamu habis mam nanti."],
    ["foto/foto232.jpg", "Dari masa-masa awal, senyumnya sudah segini memikat. Kalau rindu itu bisa ditimbang, timbangan di toko buku pasti jebol tiap aku jauh dari kamu besok pagi."],
    ["foto/foto233.jpg", "Satu frame kecil dari hari-hari yang aku syukuri. Peyuk ini khusus edisi capek: lebih erat, lebih lama, dan bonus usapan punggung pelan-pelan sampai kamu tenang."],
    ["foto/foto234.jpg", "Selfie ini dulu cuma aku yang lihat. Sekarang resmi dipamerkan. Kalau tas kecil bisa iri, selimut pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto235.jpg", "Pose santai, pesonanya tidak santai. Kamu itu bukti bahwa kesabaran bisa dikemas dalam satu orang yang juga ceria. Paket langka, dan aku yang dapat."],
    ["foto/foto236.jpg", "Pegang kunci, siap jalan. Ke mana pun, asal berangkatnya dari senyum ini."],
    ["foto/foto237.jpg", "Arsip lama, kualitas gemasnya tidak menurun. Senyum kamu itu seperti matahari setelah hujan: tidak besar-besar amat, tapi seluruh suasana langsung berubah karenanya."],
    ["foto/foto238.jpg", "Ditemukan di folder lama, langsung jadi favorit baru. Senyummu punya jadwal tayang favoritku: pas kamu cerita hal yang kamu sukai. Semua episodenya aku tonton tanpa pernah skip."],
    ["foto/foto239.jpg", "Selfie tanpa rencana, hasilnya selalu di luar rencana: terlalu manis. Kalau rindu itu bisa ditimbang, timbangan di rooftop gedung pasti jebol tiap aku jauh dari kamu hari ini."],
    ["foto/foto240.jpg", "Bareng sahabat baiknya — lingkaran kecil yang isinya orang-orang tersayang."],
    ["foto/foto241.jpg", "Seragam hijau-putih ini saksi awal semuanya. Wingstop, terima kasih sudah mempertemukan dua orang ini."],
    ["foto/foto242.jpg", "Lagi kerja pun sempat-sempatnya segemas ini. Tidak adil buat rekan satu shift."],
    ["foto/foto243.jpg", "Makan rame-rame bareng teman-teman pas jalan-jalan. Meja penuh, hati penuh."],
    ["foto/foto244.jpg", "Edisi simpanan: wajah yang tidak pernah gagal bikin aku senyum. Kalau rindu itu bisa ditimbang, timbangan di warung kopi pasti jebol tiap aku jauh dari kamu malam ini."],
    ["foto/foto245.jpg", "Dari galeri pribadi Farhan, dipindahkan ke galeri ini. Peyuk edisi khusus: dilengkapi keheningan yang nyaman. Simpan baik-baik, tidak ada tanggal kedaluwarsanya."],
    ["foto/foto246.jpg", "Foto ini buktinya: dari dulu pun sudah segini bersinarnya. Kalau pulpen bisa iri, jaket pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto247.jpg", "Satu lagi alasan kenapa folder ini tidak pernah aku hapus. Dudu saja sampai nari kecil tiap Bubu lewat. Apalagi aku, yang tiap hari lihat kamu lewat di hidupku."],
    ["foto/foto248.jpg", "Selfie hari biasa, pemiliknya luar biasa. Senyummu itu yang selalu ada pas dibutuhkan: seperti lampu kecil di teras rumah. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto249.jpg", "Selfie dari arsip spesial, baru dibuka hari ini. Senyummu punya jadwal tayang favoritku: pas bangun tidur masih bingung. Semua episodenya aku tonton tanpa pernah skip."],
    ["foto/foto250.jpg", "Satu lagi koleksi pribadi yang akhirnya tampil. Aku tidak jago berpantun — tapi demi kamu aku latihan tiap hari. Hasilnya ya situs ini: bukti latihan yang tidak pernah selesai."],
    ["foto/foto251.jpg", "Dari folder rahasia, khusus buat halaman ini. Bubu kalau kangen Dudu, dia ngitung jam sampai Dudu pulang. Aku kalau kangen kamu: semua itu, plus buka situs ini."],
    ["foto/foto252.jpg", "Selfie sederhana, efeknya ke aku tidak sederhana. Peyuk virtual terkirim nanti malam: kekuatan sedang. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali."],
    ["foto/foto253.jpg", "Edisi arsip: senyum yang sama, sayang yang bertambah. Kamu tahu tidak, Bebi? Dudu ngasih bunga liar ke Bubu — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu."],
    ["foto/foto254.jpg", "Foto lama, rasa barunya tetap terasa. Kata orang, tidak ada yang sempurna. Berarti orang-orang itu belum pernah lihat kamu lagi ketawa lepas."],
    ["foto/foto255.jpg", "Simpanan lama akhirnya naik panggung. Senyum kamu itu seperti lampu taman pas senja: tidak besar-besar amat, tapi seluruh suasana langsung berubah karenanya."],
    ["foto/foto256.jpg", "Candid versi rumahan, tetap bintang utama. Aku tidak perlu bintang jatuh buat tahu masa depanku. Cukup lihat siapa yang ada di sebelahku sekarang: kamu. Jelas sudah."],
    ["foto/foto257.jpg", "Dari masa-masa awal, senyumnya sudah segini memikat. Aku bukan sopir antar-jemput, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu."],
    ["foto/foto258.jpg", "Satu frame kecil dari hari-hari yang aku syukuri. Bubu kalau kangen Dudu, dia lihat foto Dudu terus senyum sendiri. Aku kalau kangen kamu: semua itu, plus buka situs ini."],
    ["foto/foto259.jpg", "Selfie ini dulu cuma aku yang lihat. Sekarang resmi dipamerkan. Peyuk virtual terkirim akhir pekan ini: kekuatan kuat. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali."],
    ["foto/foto260.jpg", "Pose santai, pesonanya tidak santai. Kalau kunci motor bisa iri, payung pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto261.jpg", "Tertidur pulas di bantal bunga. Jangan dibangunkan — biar mimpi indahnya lanjut dulu."],
    ["foto/foto262.jpg", "Arsip lama, kualitas gemasnya tidak menurun. Senyum kamu itu seperti es kelapa muda di hari panas: sederhana, tapi efek segarnya ke aku luar biasa."],
    ["foto/foto263.jpg", "Name tag boleh kecil, yang pakai name tag-nya yang bersinar paling besar."],
    ["foto/foto264.jpg", "Wingstop uniform check: rapi. Cantik check: dobel."],
    ["foto/foto265.jpg", "Foto di sela shift — capeknya tidak kelihatan, manisnya yang kelihatan."],
    ["foto/foto266.jpg", "Selfie jarak dekat di pinggir jalan pas jalan-jalan malam — lampu jalan kalah terang, seperti biasa."],
    ["foto/foto267.jpg", "Ditemukan di folder lama, langsung jadi favorit baru. Senyummu itu yang cuma ada satu di dunia: seperti lagu lama yang tiba-tiba terputar. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto268.jpg", "Selfie tanpa rencana, hasilnya selalu di luar rencana: terlalu manis. Bubu kalau kaget saja Dudu langsung luluh. Kamu? Kamu tidak usah ngapa-ngapain — aku sudah luluh duluan sebelum kamu mulai."],
    ["foto/foto269.jpg", "Edisi simpanan: wajah yang tidak pernah gagal bikin aku senyum. Aku bukan chef pribadi, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu."],
    ["foto/foto270.jpg", "Dari galeri pribadi Farhan, dipindahkan ke galeri ini. Kalau kangen ini stiker, dia pasti stiker Bubu yang lihat ke arah pintu — dan aku pengirimnya, berulang kali, setiap hari."],
    ["foto/foto271.jpg", "Foto ini buktinya: dari dulu pun sudah segini bersinarnya. Pipimu pas manja itu melanggar aturan fisika: harusnya orang biasa saja tidak bisa segemas itu. Kamu pengecualian resminya."],
    ["foto/foto272.jpg", "Satu lagi alasan kenapa folder ini tidak pernah aku hapus. Kalau stiker bisa iri, jam tangan pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto273.jpg", "Selfie hari biasa, pemiliknya luar biasa. Kata orang, tidak ada yang sempurna. Berarti orang-orang itu belum pernah lihat kamu lagi ngemil santai."],
    ["foto/foto274.jpg", "Selfie dari arsip spesial, baru dibuka hari ini. Senyummu itu yang tidak dijual di mana pun: seperti tutu hangat di malam dingin. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto275.jpg", "Satu lagi koleksi pribadi yang akhirnya tampil. Kalau rindu itu bisa ditimbang, timbangan di kebun teh pasti jebol tiap aku jauh dari kamu pagi ini."],
    ["foto/foto276.jpg", "Dari folder rahasia, khusus buat halaman ini. Kalau rindu itu bisa ditimbang, timbangan di pinggir pantai pasti jebol tiap aku jauh dari kamu sebelum bobok."],
    ["foto/foto277.jpg", "Selfie sederhana, efeknya ke aku tidak sederhana. Kalau kangen ini stiker, dia pasti stiker Bubu yang pegang HP terus — dan aku pengirimnya, berulang kali, setiap hari."],
    ["foto/foto278.jpg", "Edisi arsip: senyum yang sama, sayang yang bertambah. Dudu saja sampai lupa mau ngapain tiap Bubu lewat. Apalagi aku, yang tiap hari lihat kamu lewat di hidupku."],
    ["foto/foto279.jpg", "Foto lama, rasa barunya tetap terasa. Kalau charger bisa iri, kaos kaki pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto280.jpg", "Simpanan lama akhirnya naik panggung. Bubu senyum, Dudu meleleh. Kamu senyum, aku meleleh. Rumus ini berlaku universal dan sudah teruji di dua spesies berbeda."],
    ["foto/foto281.jpg", "Candid versi rumahan, tetap bintang utama. Senyummu itu yang tidak pernah rusak oleh waktu: seperti lampu kecil di teras rumah. Dan dia cuma muncul dari satu orang: kamu."],
    ["foto/foto282.jpg", "Dari masa-masa awal, senyumnya sudah segini memikat. Kalau rindu itu bisa ditimbang, timbangan di teras rumah pasti jebol tiap aku jauh dari kamu sekarang juga."],
    ["foto/foto283.jpg", "Satu frame kecil dari hari-hari yang aku syukuri. Aku bukan ahli penghangat kaki, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu."],
    ["foto/foto284.jpg", "Selfie ini dulu cuma aku yang lihat. Sekarang resmi dipamerkan. Peyuk virtual terkirim pas hujan turun: kekuatan maksimal. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali."],
    ["foto/foto285.jpg", "Pose santai, pesonanya tidak santai. Kata orang, tidak ada yang sempurna. Berarti orang-orang itu belum pernah lihat kamu lagi serius baca."],
    ["foto/foto286.jpg", "Helm masih nempel, baru sampai. Penumpang favoritku sudah tiba dengan selamat."],
    ["foto/foto287.jpg", "Arsip lama, kualitas gemasnya tidak menurun. Kalau kalung bisa iri, buku catatan pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka."],
    ["foto/foto288.jpg", "Lagi ngemil pas jalan-jalan, candid dari dekat. Fokus ke camilan, tetap fotogenik."],
    ["foto/foto289.jpg", "Jalan-jalan malam edisi arsip: lampu kota kalah terang sama dia."],
    ["foto/foto290.jpg", "Berdiri di ambang pintu kaca pas jalan-jalan malam — tangan di pipi, lampu kota jadi latarnya."],
    ["foto/foto291.jpg", "Ditemukan di folder lama, langsung jadi favorit baru. Senyum kamu itu seperti lampu sein yang akhirnya nyala: tidak besar-besar amat, tapi seluruh suasana langsung berubah karenanya."],
    ["foto/foto292.jpg", "Selfie tanpa rencana, hasilnya selalu di luar rencana: terlalu manis. Senyummu punya jadwal tayang favoritku: pas aku berhasil membuatmu tertawa. Semua episodenya aku tonton tanpa pernah skip."],
    ["foto/foto293.jpg", "Peluk boneka bebek kesayangan — saingan terberatku soal dipeluk dia."],
    ["foto/foto294.jpg", "Boneka bebek lagi, kali ini dua-duanya lihat kamera. Keluarga kecil versi boneka."],
    ["foto/foto295.jpg", "Edisi simpanan: wajah yang tidak pernah gagal bikin aku senyum. Kalau rindu itu bisa ditimbang, timbangan di taman bermain pasti jebol tiap aku jauh dari kamu pas hujan turun."],
    ["foto/foto296.jpg", "Dari galeri pribadi Farhan, dipindahkan ke galeri ini. Kalau rindu itu bisa ditimbang, timbangan di rumah makan padang pasti jebol tiap aku jauh dari kamu habis mam nanti."],
    ["foto/foto297.jpg", "Foto ini buktinya: dari dulu pun sudah segini bersinarnya. Peyuk virtual terkirim habis mam nanti: kekuatan kuat. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali."],
    ["foto/foto298.jpg", "Satu lagi alasan kenapa folder ini tidak pernah aku hapus. Bubi, dengar ya: kamu itu gemas, tenang, dan manis dalam satu paket. Aku yang buka paketnya tiap hari, dan tidak pernah bosan."],
    ["foto/foto299.jpg", "Boneka babi pink jadi teman selfie. Yang di sebelahnya jauh lebih gemas, tentu saja."],
    ["foto/foto300.jpg", "Satu lagi bareng boneka pink — koleksi peluknya memang banyak, aku yang paling setia."],
    ["foto/foto301.jpg", "Selfie hari biasa, pemiliknya luar biasa. Bubi, dengar ya: kamu itu ceria, humoris, dan jujur dalam satu paket. Aku yang buka paketnya tiap hari, dan tidak pernah bosan."],
    ["foto/foto302.jpg", "Es krim di minimarket pas jalan-jalan — meja merah ini saksi banyak tawa yang tidak terlupakan."],
    ["foto/foto303.jpg", "Selfie dari arsip spesial, baru dibuka hari ini. Senyum kamu itu seperti lilin kecil di ruangan gelap: tidak besar-besar amat, tapi seluruh suasana langsung berubah karenanya."],
    ["foto/foto304.jpg", "Satu lagi koleksi pribadi yang akhirnya tampil. Senyummu punya jadwal tayang favoritku: pas lihat makanan datang. Semua episodenya aku tonton tanpa pernah skip."],
    ["foto/foto305.jpg", "Dari folder rahasia, khusus buat halaman ini. Kalau rindu itu bisa ditimbang, timbangan di rumah makan padang pasti jebol tiap aku jauh dari kamu besok pagi."],
    ["foto/foto306.jpg", "Selfie sederhana, efeknya ke aku tidak sederhana. Kangen itu seperti hujan yang tidak reda-reda: makin ditunggu makin terasa lama. Obatnya cuma satu: kamu."],
    ["foto/foto307.jpg", "Senyum scrunch jarak dekat pas jalan-jalan — belum pesan apa-apa, bahagianya sudah datang duluan."],
    ["foto/foto308.jpg", "Jalan-jalan kuliner selalu berakhir sama: dia kenyang, aku senang."],
    ["foto/foto309.jpg", "Close-up senyum tipis pas jalan-jalan — blus abu, cahaya lembut, dan aku yang tidak pernah bosan lihatnya."],
    ["foto/foto310.jpg", "Kecapekan, rebah di meja. Istirahat ya, Bebi — dunia bisa menunggu sebentar."],
    ["foto/foto311.jpg", "Sesi mam enak pas jalan-jalan. Fokusnya dia ke makanan, fokusku ke dia."],
    ["foto/foto312.jpg", "Candid kuliner pas jalan-jalan: ekspresi serius memilih menu adalah ekspresi favoritku nomor dua."],
    ["foto/foto313.jpg", "Jalan-jalan tidak lengkap tanpa mam enak — dan tanpa foto candid seperti ini."],
    ["foto/foto314.jpg", "Pas jalan-jalan dia fokus ke piringnya, aku fokus ke orang di balik piring itu."],
    ["foto/foto315.jpg", "Mata terpejam, mulut terbuka di tengah cerita pas jalan-jalan — tusuk sate di depan jadi mikrofon dadakan."],
    ["foto/foto316.jpg", "Edisi efek api pas jalan-jalan — dia menyendok sate dengan tenang, seolah tidak ada kobaran di sekelilingnya. 🔥"],
    ["foto/foto317.jpg", "Dari samping pas jalan-jalan: jepit oranye di rambut, kantong jajanan baru dibungkus — misi kuliner malam ini dinyatakan berhasil."],
    ["foto/foto318.jpg", "Jalan-jalan kuliner: dia pesan, aku yang bayar, dua-duanya bahagia."],
    ["foto/foto319.jpg", "Jalan-jalan edisi dimsum — dia pilih menunya, aku pilih momennya."],
    ["foto/foto320.jpg", "Tiga kukusan dimsum dan satu Bebi pas jalan-jalan. Meja ini lengkap sudah."],
    ["foto/foto321.jpg", "Pas jalan-jalan, dimsum selalu jadi ide bagus. Apalagi yang makan segemas ini."],
    ["foto/foto322.jpg", "Tiga kukusan berjajar di nampan, matanya terpejam senyum pas jalan-jalan — definisi damai versi dimsum."],
    ["foto/foto323.jpg", "Senyum santai ke kamera, tiga kukusan menunggu di nampan pas jalan-jalan — giliran makan tinggal hitungan detik."],
    ["foto/foto324.jpg", "Sumpitnya ngangkat mie tinggi-tinggi pas jalan-jalan — porsi hotplate segini habis juga sama dia. 🍜"],
    ["foto/foto325.jpg", "Sumpit melayang di atas dua piring mie pas jalan-jalan — detik sebelum serangan pertama dimulai. 🥢"],
    ["foto/foto326.jpg", "Dua piring hitam isi mie dan pangsit pas jalan-jalan — mejanya kayu, lampunya terang, orangnya favoritku."],
    ["foto/foto327.jpg", "Duduk menunggu pesanan pas jalan-jalan, pose santai di kursi kecil."],
    ["foto/foto328.jpg", "Masih menunggu pas jalan-jalan — yang ditunggu makanannya, yang menunggu tetap manis."],
    ["foto/foto329.jpg", "Sweater cokelat, masker menggantung di telinga, HP di pangkuan pas jalan-jalan — nunggu pesanan tidak pernah semanis ini."],
    ["foto/foto330.jpg", "Tempatnya sederhana, piring mie dan pangsitnya mewah rasa pas jalan-jalan — botol air besar jadi saksi dia lahap sekali."],
    ["foto/foto331.jpg", "Satu meja pas jalan-jalan, dua porsi, dan satu orang yang selalu aku lihat diam-diam dari seberang."],
    ["foto/foto332.jpg", "Kaleng biru di depan, dia di belakangnya pas jalan-jalan. Iklan minuman pun kalah segar."],
    ["foto/foto333.jpg", "Versi lain kaleng biru pas jalan-jalan — sengaja disimpan, momennya terlalu lucu buat dibuang."],
    ["foto/foto334.jpg", "Menoleh dulu dari kukusan bambunya pas jalan-jalan — dimsum menunggu, tapi pose tetap nomor satu."],
    ["foto/foto335.jpg", "Dua piring hijau di meja hijau pas jalan-jalan — nasinya tinggal sisa-sisa, tandanya enak beneran."],
    ["foto/foto336.jpg", "Dua mangkuk kuah oranye di meja kayu pas jalan-jalan — dia seruput dari mangkuknya, aku seruput pemandangannya."],
    ["foto/foto337.jpg", "Sendok berhenti di mulut, mangkuk kuah oranye di depan pas jalan-jalan — jeda tiga detik sebelum lanjut lagi."],
    ["foto/foto338.jpg", "Ramen date pas jalan-jalan: kuahnya hangat, yang di seberang meja lebih hangat."],
    ["foto/foto339.jpg", "Jalan-jalan edisi ramen — dia seruput pelan-pelan, aku meleleh pelan-pelan."],
    ["foto/foto340.jpg", "Mangkuk ramen besar, es jeruk, dan dia pas jalan-jalan. Resep malam yang sempurna."],
    ["foto/foto341.jpg", "Pas jalan-jalan hujan-hujan, ramen dan dia: dua penghangat resmi."],
    ["foto/foto342.jpg", "Gelas jus tinggal esnya, tisu naik ke bibir pas jalan-jalan — sesi ramen memasuki babak penutup."],
    ["foto/foto343.jpg", "Tisu menutup mulut dan hidung pas jalan-jalan — mata membulat ke kamera, efek kuah ramen terasa."],
    ["foto/foto344.jpg", "Tisu di hidung, mata menyipit ketawa pas jalan-jalan — antara kepedesan dan bahagia memang beda tipis."],
    ["foto/foto345.jpg", "Tisu di hidung, mata terpejam ketawa pas jalan-jalan — kuah ramen boleh panas, tawanya lebih hangat."],
    ["foto/foto346.jpg", "Close-up lap mulut pakai tisu pas jalan-jalan — menatap kamera, mangkuk besar masih setia di depan."],
    ["foto/foto347.jpg", "Tisu digenggam dekat dagu pas jalan-jalan — mangkuk oranye besar di depan, tatapannya lurus ke lensa."],
    ["foto/foto348.jpg", "Agak blur, tisu di tangan dekat mulut pas jalan-jalan — mangkuk besarnya tetap fokus, orangnya keburu gerak."],
    ["foto/foto349.jpg", "Dagu di atas kepalan bertisu, melirik ke samping pas jalan-jalan — gelas jusnya tinggal separuh, ceritanya belum habis."],
    ["foto/foto350.jpg", "Dagu bertumpu di kepalan tangan pas jalan-jalan — menatap mangkuknya sendiri, seperti mengucapkan selamat tinggal pada ramen."],
    ["foto/foto351.jpg", "Senyum menatap mangkuk yang tinggal sedikit pas jalan-jalan — seruputan terakhir selalu yang paling berkesan."],
    ["foto/foto352.jpg", "Menunduk tenang ke mangkuk pas jalan-jalan — sumpit hitam melintang di depan, seperti garis finish yang belum mau dilewati."],
    ["foto/foto353.jpg", "Menatap lurus ke kamera dari balik dua mangkuk pas jalan-jalan — senyum tipis yang selalu menang lawan kuah pedas."],
    ["foto/foto354.jpg", "Senyum penutup sesi ramen pas jalan-jalan — dua mangkuk hampir kosong, satu hati penuh."],
    ["foto/foto355.jpg", "Mata terpejam, senyum kenyang pas jalan-jalan — tidak ada keterangan lain yang dibutuhkan foto ini."],
    ["foto/foto356.jpg", "Gelas tinggi sudah kosong di barisan depan pas jalan-jalan — dia masih setia menatap sisa ramennya."],
    ["foto/foto357.jpg", "Lagi pesan di loket pas jalan-jalan malam. Antre boleh lama, asal sama dia."],
    ["foto/foto358.jpg", "Masih di loket yang sama pas jalan-jalan — candid dari samping, tetap favoritku."],
    ["foto/foto359.jpg", "Profil dari samping pas menunggu pesanan pas jalan-jalan. Diam-diam aku foto, seperti biasa."],
    ["foto/foto360.jpg", "Jalan-jalan edisi es krim: dia pegang cone-nya seperti piala. Memang juara sih."],
    ["foto/foto361.jpg", "Es krim matcha di tangan, senyum di wajah. Jalan-jalan sederhana yang selalu berhasil."],
    ["foto/foto362.jpg", "Di Mixue pas jalan-jalan, yang paling manis bukan es krimnya."],
    ["foto/foto363.jpg", "Cone matcha diangkat menutupi sebelah wajah pas jalan-jalan di Mixue — satu mata mengintip, satu hati meleleh. 🍦"],
    ["foto/foto364.jpg", "Manyun maksimal dari jarak dekat pas jalan-jalan di Mixue — tulisan ORDER di belakang sampai ikut terbalik melihatnya."],
    ["foto/foto365.jpg", "Di Mixue pas jalan-jalan, yang dipegang malah ayam goreng — tangan di pipi, senyumnya tetap es krim-level manis."],
    ["foto/foto366.jpg", "Senyum miring dari balik gelas kosong pas jalan-jalan di Mixue — nampan merahnya sudah kosong, manisnya belum."],
    ["foto/foto367.jpg", "Senyum lebar di dalam Mixue pas jalan-jalan — papan menu warna-warni di belakang kalah ceria."],
    ["foto/foto368.jpg", "Senyum lebar di bawah tulisan ORDER pas jalan-jalan — pesanan hari itu: satu es krim, satu foto sebagus ini."],
    ["foto/foto369.jpg", "Jalan-jalan boleh ke mana saja, pulangnya tetap ke hati yang sama."],
    ["foto/foto370.jpg", "Dompet terbuka di depan konter pas jalan-jalan malam — giliran bayar pun tetap fotogenik, memang beda."],
    ["foto/foto371.jpg", "Edisi jalan-jalan keluar rumah: angin boleh berantakan, senyumnya jangan."],
    ["foto/foto372.jpg", "Berdiri di depan konter luar pas jalan-jalan malam — layar menu menyala terang, motor berbaris di belakangnya."],
    ["foto/foto373.jpg", "Foto jalan-jalan ini diambil diam-diam, seperti biasa. Hasilnya selalu begini: terlalu manis buat disimpan sendiri."],
    ["foto/foto374.jpg", "Lagi cerita sambil menjaga piring ayamnya pas jalan-jalan — tangan di atas piring, mata ke kamera, waspada tingkat tinggi."],
    ["foto/foto375.jpg", "Dari sesi jalan-jalan yang tidak pernah gagal bikin aku bahagia."],
    ["foto/foto376.jpg", "Profil samping pas jalan-jalan: tangan sibuk dengan nasi dan lauk, dunia di sekelilingnya ramai sendiri."],
    ["foto/foto377.jpg", "Kepala miring, lirikan iseng ke kamera pas jalan-jalan — kardigan navy ini lagi-lagi jadi andalan tiap keluar."],
    ["foto/foto378.jpg", "Melirik ke atas dengan lidah menjulur iseng pas jalan-jalan — candid lima detik yang jadi favorit baru."],
    ["foto/foto379.jpg", "Profil blur lagi asyik ngobrol pas jalan-jalan — mulutnya bergerak terus, aku mendengarkan sambil motret."],
    ["foto/foto380.jpg", "Mata terpejam, kepala mendongak pas jalan-jalan — pose menikmati makanan tanpa perlu melihatnya."],
    ["foto/foto381.jpg", "Selfie dari bawah pas jalan-jalan — dagu bertumpu di tangan, lampu gantung berbaris di atap besi."],
    ["foto/foto382.jpg", "Selfie super dekat sampai agak blur pas jalan-jalan — lampu langit-langitnya ikut jadi garis cahaya. Dekat sekali memang."],
    ["foto/foto383.jpg", "Selfie dekat dengan bibir manyun pas jalan-jalan — lampu atap berbaris di belakang seperti lampu panggungnya."],
    ["foto/foto384.jpg", "Seragam ini yang dulu bikin aku sering pura-pura beli. Sekarang tidak perlu pura-pura lagi."],
    ["foto/foto385.jpg", "Sweater cokelat, frame miring, senyum miring juga pas jalan-jalan — foto miring-miring begini malah jadi favorit."],
    ["foto/foto386.jpg", "Di Warung Bubur — hampir jadi Warung Bubu, kurang satu huruf doang. Pas jalan-jalan malam."],
    ["foto/foto387.jpg", "Warung Bubur lagi pas jalan-jalan, kali ini manyun. Tetap saja tempat ini beruntung dikunjungi dia."],
    ["foto/foto388.jpg", "Baju kotak-kotak, botol teh di tangan, bibir manyun pas jalan-jalan — paket lengkap yang tidak pernah gagal bikin aku senyum."],
    ["foto/foto389.jpg", "Ketawa menoleh ke samping pas jalan-jalan — botol teh digenggam, mangkuk menunggu, tawanya menular ke yang motret."],
    ["foto/foto390.jpg", "Profil agak blur menoleh ke kanan pas jalan-jalan — meja batu kosong, motor lewat, dia tetap yang paling jelas di ingatan."],
    ["foto/foto391.jpg", "Dadah-dadah ke kamera pas jalan-jalan — mangkuk di meja sudah menunggu, dia menyapa yang motret dulu."],
    ["foto/foto392.jpg", "Di bawah dekor cone raksasa Mixue pas jalan-jalan, dia menatap ke atas sambil senyum — es krim paling manis malam itu bukan yang di etalase."],
    ["foto/foto393.jpg", "Jalan-jalan edisi arsip: hari itu sederhana, yang penting sama kamu."],
    ["foto/foto394.jpg", "Nongkrong malam di depan Mixue, dua gelas di meja merah — yang satu buat dia, yang satu lagi nemenin aku lihat dia. 🧋"],
    ["foto/foto395.jpg", "Candid dari seberang meja pas lagi jalan-jalan. Fotografernya tetap orang yang sama."],
    ["foto/foto396.jpg", "Sweater pink, pagar merah, lirikan ke samping pas jalan-jalan malam — candid begini yang bikin galeri penuh."],
    ["foto/foto397.jpg", "Satu lagi bukti: diajak jalan-jalan ke mana pun, dia selalu jadi pemandangan terbaiknya."],
    ["foto/foto398.jpg", "Versi hitam putih pas jalan-jalan — klasik, seperti cerita kita: tidak lekang waktu."],
    ["foto/foto399.jpg", "Hitam putih lagi di tempat yang sama. Tanpa warna pun, dia tetap paling berwarna."],
    ["foto/foto400.jpg", "Edisi monokrom pas jalan-jalan: duduk manis di dekat jendela es krim raksasa."],
    ["foto/foto401.jpg", "Monokrom versi dekat — tatapan ini yang bikin aku susah pindah ke lain hati."],
    ["foto/foto402.jpg", "Yang ini berwarna lagi — duduk di kursi merah pas jalan-jalan malam."],
    ["foto/foto403.jpg", "Hitam putih penutup seri: tangan di kepala, pose model majalah."],
    ["foto/foto404.jpg", "Duduk bersila santai di kursi plastik pas jalan-jalan malam — tangan di pangkuan, senyumnya pelan saja, cukup."],
    ["foto/foto405.jpg", "Jalan-jalan versi hemat: duduk, pesan minum, lihat dia. Bahagia versi lengkap."],
    ["foto/foto406.jpg", "Ekspresi kaget gemas pas jalan-jalan malam — pagar merah Mixue jadi saksi aku motret terlalu dekat."],
    ["foto/foto407.jpg", "Versi berwarna dari seri yang sama — senyumnya akhirnya tampil penuh."],
    ["foto/foto408.jpg", "Topi Pikachu + seragam Wingstop. Perpaduan kerja keras dan main-main yang seimbang."],
    ["foto/foto409.jpg", "Pikachu masih di kepala, seragam Wingstop masih rapi. Siap shift, siap gemas."],
    ["foto/foto410.jpg", "Topi Pikachu di atas seragam Wingstop, dari dekat — kuningnya kalah cerah dari senyumnya."],
    ["foto/foto411.jpg", "Close-up topi Pikachu di sela shift Wingstop. Yang di bawah topi itu yang bikin topinya terlihat bagus."],
    ["foto/foto412.jpg", "Fokus ke tangan dan piring hitamnya pas jalan-jalan — wajahnya di luar frame, lahapnya tetap kelihatan."],
    ["foto/foto413.jpg", "Piring hitam tinggal sisa parutan pas jalan-jalan — tisunya menggumpal, perutnya kenyang, buktinya sah."],
    ["foto/foto414.jpg", "Menunduk ke piring yang hampir tandas pas jalan-jalan — tisu tergulung di piring jadi bukti pertempuran selesai."],
    ["foto/foto415.jpg", "Close-up profil menatap sisa makanan di piring pas jalan-jalan — bangku kayu kecil di belakang, fokusnya besar di depan."],
    ["foto/foto416.jpg", "Di tempat kerja, profesional. Di mataku, tetap Bebi yang paling gemas."],
    ["foto/foto417.jpg", "Istirahat shift sebentar, senyumnya tetap full baterai."],
    ["foto/foto418.jpg", "Kita, dari arsip lama. Sudah dari dulu kita memang sefrekuensi ini."],
    ["foto/foto419.jpg", "Foto kita berdua edisi simpanan — akhirnya tampil juga."],
    ["foto/foto420.jpg", "Duduk di trotoar malam pas jalan-jalan — tas hijau besar di samping, mobil gelap di depan, dia menunduk santai saja."],
    ["foto/foto421.jpg", "Malam hari pas jalan-jalan, dia duduk santai — dan aku sibuk mengagumi dari seberang."],
    ["foto/foto422.jpg", "Di lapangan rumput pas jalan-jalan — duduk santai, tangan di pipi, gemas maksimal."],
    ["foto/foto423.jpg", "Lapangan rumput lagi pas jalan-jalan: pose pegang kepala, ekspresi andalan."],
    ["foto/foto424.jpg", "Satu lagi dari lapangan yang sama pas jalan-jalan — sengaja, versinya terlalu bagus buat dipilih satu."],
    ["foto/foto425.jpg", "Di rumput hijau, sweater cokelat, senyum tipis. Paket jalan-jalan yang sempurna."],
    ["foto/foto426.jpg", "Versi lebar lapangan rumput pas jalan-jalan — dia kecil di frame, besar di hatiku."],
    ["foto/foto427.jpg", "Mata membulat, sendok berhenti di bibir pas jalan-jalan — satu frame, banyak gemasnya."],
    ["foto/foto428.jpg", "Selfie miring bersandar dinding anyaman bambu pas jalan-jalan — angle-nya miring, senyumnya lurus ke hati."],
    ["foto/foto429.jpg", "Sendok mampir di bibir pas jalan-jalan — pose iseng begini saja fotogenik, memang tidak adil buat yang motret."],
    ["foto/foto430.jpg", "Kita lagi, selalu kita. Dari dulu sampai sekarang, formatnya tidak berubah."],
    ["foto/foto431.jpg", "Sebagian wajahku boleh tertutup, yang penting kita satu frame."],
    ["foto/foto432.jpg", "Selfie malam pas jalan-jalan: dia gigit bungkus camilan kuning, aku kebagian separuh frame. Adil. 📸"],
    ["foto/foto433.jpg", "Kita di satu foto lama: bukti awal-awal pun sudah senyaman ini."],
    ["foto/foto434.jpg", "Kita ngemil berdua tengah malam pas jalan-jalan — dia menggigit bungkus camilannya, lampu jalan jadi penerang seadanya."],
    ["foto/foto435.jpg", "Siang bolong pas jalan-jalan: es kopi segelas besar di meja hijau, motor parkir di belakang, dia tetap pusat fotonya. 🧋"],
    ["foto/foto436.jpg", "Tangannya terulur ke kamera pas jalan-jalan — ceritanya mau ngambil HP, hasilnya malah foto sebagus ini."],
    ["foto/foto437.jpg", "Dua tangan bertumpu terulur di meja pas jalan-jalan malam — wajahnya serius, hasilnya tetap manis."],
    ["foto/foto438.jpg", "Momen struk belanja terhampar di meja pas jalan-jalan — satu tangan menunjuk bon, satu tangan menepuk jidat. Klasik."],
    ["foto/foto439.jpg", "Dua tangan di pipi, mengintip dari sela jari pas jalan-jalan — sembunyi begitu saja tetap ketahuan cantiknya."],
    ["foto/foto440.jpg", "Dua tangan menopang dagu pas jalan-jalan — muka ngantuk begini tetap saja jadi foto favoritku malam itu."],
    ["foto/foto441.jpg", "Pose tangan melambai dari meja makan pas jalan-jalan malam — ramai di belakang, fokusku tetap satu: Bebi."],
    ["foto/foto442.jpg", "Blus merah pita, tangan bersilang di meja pas jalan-jalan malam — senyum segini cukup buat jadi hidangan penutupku."],
    ["foto/foto443.jpg", "Kepala miring menatap ke atas pas jalan-jalan — HP tergeletak di meja, perhatiannya buat yang motret."],
    ["foto/foto444.jpg", "Ketawa sampai tutup muka pas jalan-jalan — di meja ada HP dan kunci motor, di depan aku ada pemandangan terbaik."],
    ["foto/foto445.jpg", "Profil di tepi jalan yang basah pas jalan-jalan malam — kardigan magenta, rambut rapi, pikirannya entah ke mana."],
    ["foto/foto446.jpg", "Selfie malam di pinggir jalan pas jalan-jalan. Gelap-gelapan pun tetap bersinar."],
    ["foto/foto447.jpg", "Di mall pas jalan-jalan, atrium boleh megah — bintang utamanya tetap dia."],
    ["foto/foto448.jpg", "Jalan-jalan ke mall: dia lihat-lihat, aku lihat dia. Adil."],
    ["foto/foto449.jpg", "Edisi mall: lampu-lampu atrium kalah saing sama yang di sebelahku."],
    ["foto/foto450.jpg", "Selfie di mall pas jalan-jalan — miring sedikit tidak apa-apa, sudah diluruskan pakai sayang."],
    ["foto/foto451.jpg", "Dari sudut bawah di dalam mall pas jalan-jalan — plafon kayu berpetak, senyumnya turun tepat ke kamera."],
    ["foto/foto452.jpg", "Dari tangkapan layar lama, dibersihkan khusus buat galeri ini. Duduk manis di dekat pagar merah pas jalan-jalan malam."]
  ]
};

// Maskot Bubu Dudu yang dipakai di berbagai tempat
const BUBU = {
  rain: ["bubu/bubu-peluk.gif", "bubu/bubu-cium2.gif", "bubu/bubu-halo.gif", "bubu/bubu-santai.gif", "bubu/bubu-pocky.gif", "bubu/bubu-cium3.gif", "bubu/bubu-lucu.gif", "bubu/bubu-kue.gif"],
  hunt: ["bubu/bubu-makan.gif", "bubu/bubu-main.gif", "bubu/bubu-boba.gif", "bubu/bubu-santai.gif", "bubu/bubu-insomnia.gif", "bubu/bubu-kue.gif", "bubu/bubu-lucu.gif", "bubu/bubu-ngantuk.gif", "bubu/bubu-intip.gif", "bubu/bubu-makan2.gif"],
  wrong: ["bubu/khawatir-alpha.webp", "bubu/sedih-alpha.webp", "bubu/datar-alpha.webp"]
};

/* ---- Penyelamat gambar stiker: gagal muat -> muat ulang sekali -> ganti stiker cadangan transparan ---- */
document.addEventListener("error", function (e) {
  const t = e.target;
  if (!t || t.tagName !== "IMG") return;
  const src = t.getAttribute("src") || "";
  if (src.indexOf("bubu/") === -1 || src.indexOf("love-alpha") !== -1) return;
  if (!t.dataset.heal) {
    t.dataset.heal = "1";
    t.src = src.split("?")[0] + "?r=" + Date.now();
  } else if (!t.dataset.healed) {
    t.dataset.healed = "1";
    t.src = "bubu/love-alpha.webp";
  }
}, true);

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
  { max: 10, title: "Selamat Pagi, Bebi", message: "Selamat pagi cintaku, semangat aktifitas hari ini ya." },
  { max: 15, title: "Selamat Siang, Bebi", message: "Selamat siang, jangan lupa makan ya. Sisa hari ini semoga lancar-lancar aja." },
  { max: 18, title: "Selamat Sore, Bebi", message: "Sore-sore gini enaknya rebahan bentar, tarik napas, ngecas energi buat nanti malam." },
  { max: 22, title: "Selamat Malam, Bebi", message: "Selamat malam, Bebi, makasih ya udah ngelewatin hari ini dengan baik." },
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
  "Belum tepat, Bebi. Petunjuknya: tanggal spesial kita (DDMM) 💌",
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
          hint.textContent = "KETEMU! 💌 Amplopnya ketemu! Suratnya nunggu di bagian Surat di bawah — ketuk amplopnya buat buka ya…";
          bearRain(12);
          spawnConfetti(40);
          setTimeout(function () {
            const env = document.getElementById("envelope");
            if (env) {
              env.classList.add("found");
              env.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          }, 900);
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
  if (letterOpened) {
    if (letterEl) letterEl.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  letterOpened = true;
  if (envelopeEl) {
    envelopeEl.classList.add("opening");
    const lbl = envelopeEl.querySelector(".envelope-label");
    if (lbl) lbl.textContent = "Suratnya udah kebuka 💌";
  }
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
  "Bad day bukan bad life, Bebi. Besok kita coba lagi, bareng-bareng.",
  "Kamu pernah nangis sambil tetap ngerjain semuanya sampai selesai. Itu bukan lemah — itu definisi tangguh.",
  "Fokus ke satu hal kecil yang bisa kamu selesaikan hari ini. Sisanya nyusul. Aku nemenin.",
  "Jangan bandingin prosesmu sama highlight orang lain. Cerita kamu ditulis dengan tinta yang lebih bagus.",
  "Kalau capek, tidur. Kalau sedih, cerita. Kalau ragu, ingat aku percaya sama kamu 100%.",
  "Gelar S.Psi itu bukan garis finish, itu bukti start kamu sekuat apa. Gas lagi, aku di belakangmu.",
  "Kamu nggak sendirian. Ulangi: nggak sendirian. Ada aku, selalu, di setiap babnya."
,
    "Tidak apa-apa kalau hari ini cuma bisa satu langkah kecil. Satu langkah tetap namanya maju — dan aku bangga di setiap langkahnya.",
    "Bubu saja berani nari di depan banyak beruang — kamu jauh lebih berani dari Bubu. Gas, Bebi.",
    "Kalau semangatmu lagi turun, pinjam semangatku dulu. Stokku banyak khusus buat kamu, tidak pernah habis, tidak pakai jaminan.",
    "Kamu sudah pernah capek tapi tidak pernah menyerah di tengah jalan — versi kuatmu itu nyata, dan dia masih ada di dalam kamu hari ini.",
    "Kamu sudah pernah nangis tapi tetap menyelesaikan semuanya — versi kuatmu itu nyata, dan dia masih ada di dalam kamu hari ini.",
    "Hari ini mungkin berat — tapi kamu tidak menghadapinya sendirian. Ada aku, selalu di barisan paling depan pendukungmu.",
    "Bubu saja berani minta tutu walau lagi ngambek — kamu jauh lebih berani dari Bubu. Gas, Bebi.",
    "Kamu sudah pernah gemetar tapi tetap maju pas sidang — versi kuatmu itu nyata, dan dia masih ada di dalam kamu hari ini.",
    "Bubu saja berani coba naik sepeda lagi setelah jatuh — kamu jauh lebih berani dari Bubu. Gas, Bebi.",
    "Dengar ya, Bebi: orang yang menyelesaikan skripsi sambil tetap tersenyum itu bukan orang biasa. Itu kamu. Jangan pernah lupa itu, terutama habis mam nanti.",
    "Dengar ya, Bebi: orang yang kerja sambil tetap peduli ke semua orang itu bukan orang biasa. Itu kamu. Jangan pernah lupa itu, terutama nanti malam.",
    "Kalau hari ini terasa seperti mendaki, ingat: kamu tidak mendaki sendirian. Aku di belakangmu, membawa bekal semangat — kita sampai puncak bareng-bareng.",
    "Kamu boleh pelan, boleh berhenti sebentar, boleh menangis dulu. Yang tidak boleh cuma satu: berhenti percaya pada dirimu sendiri. Sisanya, aku temani semuanya.",
    "Dengar ya, Bebi: orang yang berani sidang dengan gemetar itu bukan orang biasa. Itu kamu. Jangan pernah lupa itu, terutama akhir pekan ini.",
    "Kalau hari ini terasa seperti mendaki, ingat: kamu tidak mendaki sendirian. Aku di belakangmu, membawa daftar alasan kenapa kamu bisa — kita sampai puncak bareng-bareng.",
    "Dengar ya, Bebi: orang yang menyelesaikan skripsi sambil tetap tersenyum itu bukan orang biasa. Itu kamu. Jangan pernah lupa itu, terutama besok pagi.",
    "Dengar ya, Bebi: orang yang berani sidang dengan gemetar itu bukan orang biasa. Itu kamu. Jangan pernah lupa itu, terutama habis mam nanti.",
    "Kamu pernah berdiri di depan penguji dengan hati berdebar dan tetap menyelesaikan sidangmu. Ingat versi dirimu yang itu — dia masih kamu, dan dia jauh lebih kuat dari yang kamu kira habis mam nanti ini.",
    "Kalau semangat itu tutu, stokmu mungkin lagi menipis hari ini — tidak apa-apa, Dudu cabang manusia lagi di jalan membawakan yang baru. Tahan sebentar ya, yang terbaik sedang menuju ke kamu.",
    "Tidak semua orang berani meminta bantuan pas butuh. Kamu berani semuanya. Itu bukan hal kecil, Bebi — itu bahan bakar orang-orang besar.",
    "Hujan boleh memperlambat harimu, tapi tidak satu pun dari mereka yang bisa menghentikanmu. Kamu sudah membuktikannya berkali-kali — hari ini cuma satu bukti lagi.",
    "Tidak semua orang berani mengakui capek lalu tetap lanjut. Kamu berani semuanya. Itu bukan hal kecil, Bebi — itu bahan bakar orang-orang besar.",
    "Tidak semua orang berani memulai dari nol. Kamu berani semuanya. Itu bukan hal kecil, Bebi — itu bahan bakar orang-orang besar.",
    "Tidak semua orang berani bermimpi di tengah keadaan biasa. Kamu berani semuanya. Itu bukan hal kecil, Bebi — itu bahan bakar orang-orang besar.",
    "Kamu pernah berdiri di depan penguji dengan hati berdebar dan tetap menyelesaikan sidangmu. Ingat versi dirimu yang itu — dia masih kamu, dan dia jauh lebih kuat dari yang kamu kira sebelum bobok ini."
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
,
    "Karena caramu peduli ke orang tanpa pamer — detail kecil yang membuatku jatuh cinta berulang kali.",
    "Karena kamu adalah orang yang berani bermimpi dan berani bekerja — dan aku beruntung jadi saksinya setiap hari.",
    "Karena kamu adalah orang yang selalu pulang dengan cerita — dan aku beruntung jadi saksinya setiap hari.",
    "Karena kamu adalah orang yang membuat hal biasa jadi istimewa — dan aku beruntung jadi saksinya setiap hari.",
    "Karena bahkan pas kamu kaget pun, kamu tetap orang favoritku. Tidak ada mood yang bisa mengubah itu.",
    "Karena sejak 23 November 2023 sampai hari ini, tidak ada satu hari pun aku menyesal memilihmu.",
    "Karena sejak foto pertama kita sampai hari ini, tidak ada satu hari pun aku menyesal memilihmu.",
    "Karena kamu adalah orang yang tetap lembut di hari yang kasar — dan aku beruntung jadi saksinya setiap hari.",
    "Karena caramu tertawa sampai mata menyipit — detail kecil yang membuatku jatuh cinta berulang kali.",
    "Karena caramu serius pas lagi fokus — detail kecil yang membuatku jatuh cinta berulang kali.",
    "Karena kamu membuatku ingin bekerja lebih giat — tanpa pernah memintanya dengan kata-kata. Kehadiranmu saja cukup.",
    "Karena dari semua versi hidup yang bisa aku jalani, versi yang ada kamunya adalah yang paling aku syukuri — dan aku akan memilihnya lagi di setiap kesempatan.",
    "Karena suara langkahmu di rumah — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena caramu menghafal hal-hal kecil tentangku — detail kecil yang membuatku jatuh cinta berulang kali.",
    "Karena caramu mengerutkan hidung pas tertawa — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena caramu bilang 'bentar ya' — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena senyum kecil pas bangun tidur — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena tatapan fokusmu pas membaca — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena tawa pendekmu pas dengar hal lucu — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena caramu melipat lengan baju — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena manyun tiga detikmu — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena caramu memilih stiker sebelum kirim chat — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena bisikanmu pas cerita rahasia — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena kedipan pelanmu pas ngantuk — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena gaya jalan cepatmu pas lagi semangat — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena caramu menyimpan camilan buat nanti — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena caramu menepuk bahu orang yang sedih — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena caramu memegang gelas dengan dua tangan — hal yang mungkin lewat begitu saja buat orang lain, tapi buatku itu adegan favorit yang kuputar ulang sebelum tidur.",
    "Karena kamu mencintai dengan cara yang tanpa drama — cara yang membuatku ingin membalasnya dengan kualitas yang sama, setiap hari.",
    "Karena kamu mencintai dengan cara yang penuh perhatian kecil — cara yang membuatku ingin membalasnya dengan kualitas yang sama, setiap hari.",
    "Karena bahkan tatapan fokusmu pas membaca pun bisa membuatku beruntung punya kamu. Kalau hal sekecil itu saja efeknya sebesar ini, bayangkan keseluruhan dirimu.",
    "Karena kamu mencintai dengan cara yang terasa di tindakan, bukan cuma kata — cara yang membuatku ingin membalasnya dengan kualitas yang sama, setiap hari.",
    "Karena di tengah dunia yang berisik, kamu adalah tenangku — dan di tengah hari yang biasa, kamu adalah alasan aku pulang dengan senyum.",
    "Karena bahkan manyun tiga detikmu pun bisa membuatku beruntung punya kamu. Kalau hal sekecil itu saja efeknya sebesar ini, bayangkan keseluruhan dirimu.",
    "Karena di tengah dunia yang berisik, kamu adalah tenangku — dan di tengah hari yang biasa, kamu adalah kejutan manisku.",
    "Karena bahkan kedipan pelanmu pas ngantuk pun bisa membuatku beruntung punya kamu. Kalau hal sekecil itu saja efeknya sebesar ini, bayangkan keseluruhan dirimu.",
    "Karena bahkan senyum kecil pas bangun tidur pun bisa membuatku beruntung punya kamu. Kalau hal sekecil itu saja efeknya sebesar ini, bayangkan keseluruhan dirimu.",
    "Karena bahkan caramu merapikan rambut pun bisa membuatku beruntung punya kamu. Kalau hal sekecil itu saja efeknya sebesar ini, bayangkan keseluruhan dirimu.",
    "Karena bahkan caramu memegang gelas dengan dua tangan pun bisa membuatku beruntung punya kamu. Kalau hal sekecil itu saja efeknya sebesar ini, bayangkan keseluruhan dirimu.",
    "Karena di tengah dunia yang berisik, kamu adalah tenangku — dan di tengah hari yang biasa, kamu adalah perayaan kecilku."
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
// Jaga aria-hidden selalu sinkron dengan status .open pada overlay rahasia,
// supaya pembaca layar & fokus keyboard tidak pernah masuk ke modal yang tertutup.
(function syncOverlayAria() {
  ["secretOverlay", "promiseOverlay"].forEach(function (id) {
    const ov = document.getElementById(id);
    if (!ov) return;
    const sync = () => ov.setAttribute("aria-hidden", ov.classList.contains("open") ? "false" : "true");
    new MutationObserver(sync).observe(ov, { attributes: true, attributeFilter: ["class"] });
    sync();
  });
})();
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
  ,
    "Aku sudah keliling kedai kopi dan galeri seni, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Kamu itu bukti bahwa ketulusan bisa dikemas dalam satu orang yang juga lembut. Paket langka, dan aku yang dapat.",
    "Pipimu pas manja itu melanggar aturan fisika: harusnya orang biasa saja tidak bisa segemas itu. Kamu pengecualian resminya.",
    "Kalau cantik itu dosa kecil, kamu sudah harus sidang tiap hari. Untung hakimnya aku — dan aku selalu membebaskanmu, dengan syarat peyuk satu.",
    "Bubi, dengar ya: kamu itu rendah hati, baik hati, dan berani dalam satu paket. Aku yang buka paketnya tiap hari, dan tidak pernah bosan.",
    "Di tepi danau, dari semua yang bisa dilihat, mataku tetap pulang ke kamu. Kamu memang standar tertinggi di semua tempat.",
    "Dudu saja sampai lupa mau ngapain tiap Bubu lewat. Apalagi aku, yang tiap hari lihat kamu lewat di hidupku.",
    "Aku sudah keliling kafe kecil di pojok jalan dan kafe kecil di pojok jalan, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Senyum kamu itu seperti wedang ronde di hari panas: sederhana, tapi efek segarnya ke aku luar biasa.",
    "Kata orang, tidak ada yang sempurna. Berarti orang-orang itu belum pernah lihat kamu lagi serius baca.",
    "Kalau tas kecil bisa iri, selimut pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka.",
    "Bubi, dengar ya: kamu itu gemas, tenang, dan manis dalam satu paket. Aku yang buka paketnya tiap hari, dan tidak pernah bosan.",
    "Kalau pulpen bisa iri, jaket pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka.",
    "Aku sudah keliling taman safari mini dan perpustakaan, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Kalau ada piala buat orang paling sabar, panitia pasti capek — soalnya tiap tahun juaranya kamu lagi, kamu lagi.",
    "Aku sudah keliling warung tenda dan dermaga, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Kamu tahu tidak, Bebi? Dudu ngasih bunga liar ke Bubu — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kata orang, tidak ada yang sempurna. Berarti orang-orang itu belum pernah lihat kamu baru bangun tidur.",
    "Aku sudah keliling Dago dan pinggir pantai, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Kalau kunci motor bisa iri, payung pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka.",
    "Aku sudah keliling food court mall dan halte bus, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Kalau bekal makan siang bisa iri, tanaman kecil pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka.",
    "Kamu tahu tidak, Bebi? Bubu ngumpet di balik gorden, kakinya kelihatan — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kalau stiker bisa iri, jam tangan pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka.",
    "Kalau bantal bisa iri, lilin aroma pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka.",
    "Aku sudah keliling kebun binatang dan jembatan tua, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Kamu tahu tidak, Bebi? Bubu ketawa sampai perutnya goyang — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Bubu cerita panjang lebar, Dudu dengerin sambil angguk-angguk — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Dudu main gitar, Bubu yang nyanyi fals tapi pede — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Bubu lari kecil ngejar kupu-kupu, Dudu jagain dari belakang — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Dudu jawab suratnya pakai gambar hati yang miring — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Aku sudah keliling kaki gunung dan stasiun, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Kamu tahu tidak, Bebi? Bubu pakai pita pink, Dudu meleleh lihatnya — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Bubu nangis kecil, Dudu langsung ngusap air matanya — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Bubu bangun kesiangan, rambutnya berantakan ke mana-mana — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kalau charger bisa iri, kaos kaki pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka.",
    "Kamu tahu tidak, Bebi? Dudu ngantuk berat tapi tetap nemenin Bubu cerita — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Bubu nulis surat kecil terus diselipin di tas Dudu — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Bubu manyun karena hujan, Dudu ajak main cipratan air — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Bubu dan Dudu piknik bawa bekal tutu dan roti — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kalau botol minum bisa iri, helm pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka.",
    "Kamu tahu tidak, Bebi? Bubu pakai baju hujan kuning, Dudu pegang payungnya — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu itu bukti bahwa kerja keras bisa dikemas dalam satu orang yang juga baik hati. Paket langka, dan aku yang dapat.",
    "Aku sudah keliling tepi sawah dan teras rumah, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Aku sudah keliling angkringan dan pasar malam, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Kamu tahu tidak, Bebi? Dudu minta maaf sambil bawa permen dua — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Bubu ngambek, pipinya menggembung dua kali lipat — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Bubu lagi manyun karena tutunya habis — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kalau kalung bisa iri, buku catatan pun iri sama kamu — soalnya kamu yang paling sering aku pikirkan, bukan mereka.",
    "Aku sudah keliling rooftop gedung dan rumah makan padang, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Aku sudah keliling toko buku dan museum, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Aku sudah keliling Lembang dan balkon kos, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "Kamu tahu tidak, Bebi? Bubu nari-nari kecil pas dengar lagu favoritnya — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Aku sudah keliling warung bakso langganan kita dan taman bermain, tetap saja yang paling indah bukan tempatnya — yang paling indah itu yang jalan di sebelahku: kamu.",
    "anggukanmu pas setuju — hal sekecil itu saja aku perhatikan. Bayangkan betapa seriusnya aku memperhatikan hal-hal besar tentangmu. Kamu memang layak diperhatikan sedetail itu.",
    "Kamu itu bukti bahwa kesabaran bisa dikemas dalam satu orang yang juga ceria. Paket langka, dan aku yang dapat.",
    "Bubi, dengar ya: kamu itu ceria, humoris, dan jujur dalam satu paket. Aku yang buka paketnya tiap hari, dan tidak pernah bosan.",
    "Di dunia yang isinya miliaran orang, aku diberi satu yang humoris seperti kamu. Statistiknya kecil sekali — keberuntunganku besar sekali. Aku tidak akan menyia-nyiakannya.",
    "Kamu tahu tidak, Bebi? Dudu ngelap ingus Bubu pas lagi pilek — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "cara kamu bilang 'sudah mam' — hal sekecil itu saja aku perhatikan. Bayangkan betapa seriusnya aku memperhatikan hal-hal besar tentangmu. Kamu memang layak diperhatikan sedetail itu.",
    "Kalau ada yang bertanya kenapa aku bangga padamu, aku akan mulai dari caramu berjuang tanpa drama — dan aku akan butuh waktu lama buat selesai menjawab.",
    "Kamu itu seperti tutu hangat: yang cuma ada satu di dunia. Dan semua orang yang mengenalmu pasti setuju, mereka cuma tidak seberuntung aku buat mengatakannya tiap hari.",
    "Kamu itu seperti selimut kesayangan: yang makin lama makin berharga. Dan semua orang yang mengenalmu pasti setuju, mereka cuma tidak seberuntung aku buat mengatakannya tiap hari.",
    "Dudu saja sampai nari kecil tiap Bubu lewat. Apalagi aku, yang tiap hari lihat kamu lewat di hidupku.",
    "Kata orang, tidak ada yang sempurna. Berarti orang-orang itu belum pernah lihat kamu lagi fokus kerja.",
    "Kamu tahu tidak, Bebi? Dudu nggendong Bubu yang kakinya capek jalan — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu itu bukti bahwa kebaikan hati bisa dikemas dalam satu orang yang juga bijak. Paket langka, dan aku yang dapat.",
    "Kata orang, tidak ada yang sempurna. Berarti orang-orang itu belum pernah lihat kamu lagi ketawa lepas.",
    "Di rumah makan padang, dari semua yang bisa dilihat, mataku tetap pulang ke kamu. Kamu memang standar tertinggi di semua tempat.",
    "Kalau ada yang bertanya kenapa aku bangga padamu, aku akan mulai dari caramu tertawa di tengah capek — dan aku akan butuh waktu lama buat selesai menjawab.",
    "senyum kecil pas bangun tidur — hal sekecil itu saja aku perhatikan. Bayangkan betapa seriusnya aku memperhatikan hal-hal besar tentangmu. Kamu memang layak diperhatikan sedetail itu.",
    "Senyum kamu itu seperti es kelapa muda di hari panas: sederhana, tapi efek segarnya ke aku luar biasa.",
    "Kamu itu seperti foto lama yang selalu bikin senyum: yang cuma ada satu di dunia. Dan semua orang yang mengenalmu pasti setuju, mereka cuma tidak seberuntung aku buat mengatakannya tiap hari.",
    "Kamu tahu tidak, Bebi? Dudu nyisir bulu Bubu pelan-pelan — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Dudu meyuk Bubu dari belakang pas lagi masak — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Di warung bakso langganan kita, dari semua yang bisa dilihat, mataku tetap pulang ke kamu. Kamu memang standar tertinggi di semua tempat.",
    "Kamu itu seperti selimut kesayangan: yang tidak pernah rusak oleh waktu. Dan semua orang yang mengenalmu pasti setuju, mereka cuma tidak seberuntung aku buat mengatakannya tiap hari.",
    "caramu memilih stiker sebelum kirim chat — hal sekecil itu saja aku perhatikan. Bayangkan betapa seriusnya aku memperhatikan hal-hal besar tentangmu. Kamu memang layak diperhatikan sedetail itu.",
    "caramu memegang gelas dengan dua tangan — hal sekecil itu saja aku perhatikan. Bayangkan betapa seriusnya aku memperhatikan hal-hal besar tentangmu. Kamu memang layak diperhatikan sedetail itu.",
    "kedipan pelanmu pas ngantuk — hal sekecil itu saja aku perhatikan. Bayangkan betapa seriusnya aku memperhatikan hal-hal besar tentangmu. Kamu memang layak diperhatikan sedetail itu.",
    "Kamu tahu tidak, Bebi? Dudu selalu sisain gigitan terakhir buat Bubu — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kamu tahu tidak, Bebi? Bubu peluk Dudu dari samping pas lagi jalan — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "Kata orang, tidak ada yang sempurna. Berarti orang-orang itu belum pernah lihat kamu lagi ngemil santai.",
    "Kalau ada yang bertanya kenapa aku bangga padamu, aku akan mulai dari caramu tetap baik ke semua orang — dan aku akan butuh waktu lama buat selesai menjawab.",
    "Kamu tahu tidak, Bebi? Dudu ngelap sepatu Bubu yang kena becek — dan aku langsung ingat kamu. Kamu versi nyata dari semua hal gemas itu.",
    "suara langkahmu di rumah — hal sekecil itu saja aku perhatikan. Bayangkan betapa seriusnya aku memperhatikan hal-hal besar tentangmu. Kamu memang layak diperhatikan sedetail itu.",
    "Kamu itu seperti foto lama yang selalu bikin senyum: yang tidak pernah rusak oleh waktu. Dan semua orang yang mengenalmu pasti setuju, mereka cuma tidak seberuntung aku buat mengatakannya tiap hari.",
    "Bubi, dengar ya: kamu itu tekun, berani, dan pintar dalam satu paket. Aku yang buka paketnya tiap hari, dan tidak pernah bosan.",
    "gaya jalan cepatmu pas lagi semangat — hal sekecil itu saja aku perhatikan. Bayangkan betapa seriusnya aku memperhatikan hal-hal besar tentangmu. Kamu memang layak diperhatikan sedetail itu.",
    "tatapan fokusmu pas membaca — hal sekecil itu saja aku perhatikan. Bayangkan betapa seriusnya aku memperhatikan hal-hal besar tentangmu. Kamu memang layak diperhatikan sedetail itu."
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
  ,
    "Burung kecil hinggap di kayu,\nberkicau merdu di pagi yang biru.\nJarak jauh tidak membuatku jemu,\nsayangku malah makin menggebu.",
    "Layangan terbang melayang-layang,\ndilihat anak-anak dari seberang.\nLihat kamu aku senang,\nsenangnya awet sampai sekarang.",
    "Beli bakso kuahnya bening terang,\ndimakan hangat pas hujan datang.\nKamu datang membawa terang,\ngelap di hatiku langsung hilang.",
    "Anak beruang memanjat bambu,\nmemanjat tinggi mengejar kupu-kupu.\nKalau kamu tanya kenapa aku menunggu,\njawabnya sederhana: karena itu kamu.",
    "Burung kecil hinggap di kayu,\nberkicau merdu di pagi yang biru.\nDunia boleh berubah selalu,\nperasaanku tidak ikut berlalu.",
    "Hujan turun rintik sekali,\nmembasahi jalan di sore hari.\nKalau dunia terasa sepi,\ningat aku selalu di sisi.",
    "Ke kebun memetik pisang,\npisangnya ranum dimakan sekarang.\nKalau kamu lagi berjuang,\naku mendukungmu paling depan, bukan dari belakang.",
    "Burung kecil hinggap di kayu,\nberkicau merdu di pagi yang biru.\nPeyukmu hangat seperti tutu,\neh maksudku seperti selimut baru.",
    "Buah mangga buah pepaya,\ndibelah dua dimakan berdua.\nKalau kamu tanya kenapa,\njawabnya: karena kamu memang istimewa.",
    "Burung kecil terbang ke awan,\nmembawa pesan dari kejauhan.\nKamu hebat, kamu andalan,\nhari ini pun kamu jadi kebanggaan.",
    "Anak beruang memanjat bambu,\nmemanjat tinggi mengejar kupu-kupu.\nHati ini tidak pernah ragu,\nsejak dulu isinya cuma kamu.",
    "Bunga melati mekar di pagi hari,\nwanginya sampai ke tepi kali.\nLihat kamu aku berseri-seri,\nhariku cerah sejak pagi tadi.",
    "Anak beruang berenang-renang,\nberenang riang ke seberang.\nSenyummu membuatku tenang,\nlebih manjur dari teh hangat di malam yang panjang.",
    "Pergi ke Braga membeli sepatu,\nsepatu baru warnanya biru.\nKalau rindu datang mengganggu,\ningat saja aku menunggu kamu.",
    "Anak beruang memanjat bambu,\nmemanjat tinggi mengejar kupu-kupu.\nDari semua yang pernah kutemu,\npilihanku tetap pulang ke kamu.",
    "Ke pasar membeli ikan,\nikannya segar baru ditangkap nelayan.\nKalau hidup terasa berat beban,\nbagi dua denganku, jangan sendirian.",
    "Beli bakso kuahnya bening terang,\ndimakan hangat pas hujan datang.\nSudah jelas dan sudah terang,\nkamulah orang yang paling kusayang.",
    "Ke kebun memetik pisang,\npisangnya ranum dimakan sekarang.\nBubu dipeluk Dudu dengan sayang,\nbegitu caraku memikirkanmu setiap petang.",
    "Makan sate di malam yang terang,\nsatenya enak bumbunya kacang.\nRinduku tidak pernah berkurang,\ntiap hari malah makin berkembang.",
    "Jalan-jalan ke Kota Tua,\nmembeli batik warnanya cerah.\nSenyummu mengalahkan bunga,\nmekar paling indah di antara semua.",
    "Layangan terbang melayang-layang,\ndilihat anak-anak dari seberang.\nKalau kamu lagi berjuang,\naku mendukungmu paling depan, bukan dari belakang.",
    "Anak beruang memanjat bambu,\nmemanjat tinggi mengejar kupu-kupu.\nBubu sayang Dudu selalu,\nbegitu juga aku ke kamu.",
    "Anak panda bermain bola,\nbolanya menggelinding ke tepi rawa.\nSenyummu mengalahkan bunga,\nmekar paling indah di antara semua.",
    "Burung kecil terbang ke awan,\nmembawa pesan dari kejauhan.\nJarak boleh memisahkan pandangan,\ntapi tidak pernah memisahkan perasaan.",
    "Hujan turun rintik sekali,\nmembasahi jalan di sore hari.\nKamu datang seperti matahari,\nmenghangatkan yang dingin di hati.",
    "Beli donat di perjalanan,\ndonatnya lembut isi cokelat pilihan.\nKalau kamu butuh teman,\naku selalu siap jadi yang pertama datang.",
    "Anak panda berlari-lari,\nmengejar kupu-kupu di taman yang rapi.\nSudah kuputuskan dalam hati,\nkamu yang terakhir sampai nanti.",
    "Anak ayam turun ke halaman,\nbermain riang mencari makan.\nKamu hebat, kamu andalan,\nhari ini pun kamu jadi kebanggaan.",
    "Anak panda berlari-lari,\nmengejar kupu-kupu di taman yang rapi.\nDudu setia pada Bubu seorang diri,\naku pun begitu, tidak akan berpaling lagi.",
    "Beli donat di perjalanan,\ndonatnya lembut isi cokelat pilihan.\nKamu hebat, kamu andalan,\nhari ini pun kamu jadi kebanggaan.",
    "Makan sate di malam yang terang,\nsatenya enak bumbunya kacang.\nSudah jelas dan sudah terang,\nkamulah orang yang paling kusayang.",
    "Hujan turun membasahi jalan,\nanak-anak bermain genangan.\nSenyummu obat keletihan,\ntawamu penghilang semua beban.",
    "Buah mangga buah pepaya,\ndibelah dua dimakan berdua.\nSenyummu mengalahkan bunga,\nmekar paling indah di antara semua.",
    "Ke pasar membeli roti,\nrotinya hangat baru diangkat tadi.\nDudu setia pada Bubu seorang diri,\naku pun begitu, tidak akan berpaling lagi.",
    "Burung kecil terbang ke awan,\nmembawa pesan dari kejauhan.\nDari dulu sampai masa depan,\npilihanku tetap kamu, tidak ada saingan.",
    "Beli tutu di warung ibu,\ntutu hangat rasa madu.\nSenyummu itu candu,\nsekali lihat ingin mengulang selalu.",
    "Beli tutu di warung ibu,\ntutu hangat rasa madu.\nBubu sayang Dudu selalu,\nbegitu juga aku ke kamu.",
    "Burung nuri terbang tinggi,\nhinggap sebentar di pohon jati.\nDudu setia pada Bubu seorang diri,\naku pun begitu, tidak akan berpaling lagi.",
    "Burung kecil hinggap di kayu,\nberkicau merdu di pagi yang biru.\nSenyummu itu candu,\nsekali lihat ingin mengulang selalu.",
    "Anak bebek berenang di kali,\nberenang riang berputar-putar lagi.\nKamu datang seperti matahari,\nmenghangatkan yang dingin di hati.",
    "Ke taman melihat bunga,\nbunga melati bunga dahlia.\nDunia ini luas terasa,\ntapi rumahku cuma di dekat kamu saja.",
    "Buah mangga buah pepaya,\ndibelah dua dimakan berdua.\nHari ini dan selamanya,\naku di sini, tidak ke mana-mana.",
    "Beli es cendol di pinggir jalan raya,\nesnya segar pelepas dahaga.\nBanyak bintang di angkasa,\nyang paling terang tetap kamu saja.",
    "Bunga melati mekar di pagi hari,\nwanginya sampai ke tepi kali.\nKamu datang seperti matahari,\nmenghangatkan yang dingin di hati.",
    "Anak ayam turun ke halaman,\nbermain riang mencari makan.\nSenyummu obat keletihan,\ntawamu penghilang semua beban.",
    "Burung kecil terbang ke awan,\nmembawa pesan dari kejauhan.\nKalau hidup terasa berat beban,\nbagi dua denganku, jangan sendirian.",
    "Ke kebun memetik jambu,\njambunya manis berwarna biru.\nJarak jauh tidak membuatku jemu,\nsayangku malah makin menggebu.",
    "Buah mangga buah pepaya,\ndibelah dua dimakan berdua.\nKamu tertawa aku bahagia,\nsesederhana itu rumusnya.",
    "Anak panda bermain bola,\nbolanya menggelinding ke tepi rawa.\nJarak tidak jadi perkara,\nhati kita tetap menyatu juga.",
    "Layangan terbang kena angin lalu,\nputus talinya jatuh ke batu.\nJarak jauh tidak membuatku jemu,\nsayangku malah makin menggebu.",
    "Layangan terbang melayang-layang,\ndilihat anak-anak dari seberang.\nSudah jelas dan sudah terang,\nkamulah orang yang paling kusayang.",
    "Burung terbang ke angkasa,\nmembawa kabar dari yang di sana.\nBubu dan Dudu selalu berdua,\nkita juga — sampai tua.",
    "Ke taman melihat bunga,\nbunga melati bunga dahlia.\nBanyak bintang di angkasa,\nyang paling terang tetap kamu saja.",
    "Jalan-jalan ke Kota Tua,\nmembeli batik warnanya cerah.\nHari ini dan selamanya,\naku di sini, tidak ke mana-mana.",
    "Anak kucing mengejar benang satu,\nbenangnya kusut warnanya abu-abu.\nPeyukmu hangat seperti tutu,\neh maksudku seperti selimut baru.",
    "Hujan turun membasahi jalan,\nanak-anak bermain genangan.\nBubu tenang di peyukan Dudu semalaman,\naku pun tenang kalau kamu ada dalam jangkauan.",
    "Buah mangga buah pepaya,\ndibelah dua dimakan berdua.\nBubu dan Dudu selalu berdua,\nkita juga — sampai tua.",
    "Burung nuri terbang tinggi,\nhinggap sebentar di pohon jati.\nKamu datang seperti matahari,\nmenghangatkan yang dingin di hati.",
    "Makan sate di malam yang terang,\nsatenya enak bumbunya kacang.\nLihat kamu aku senang,\nsenangnya awet sampai sekarang.",
    "Burung terbang ke angkasa,\nmembawa kabar dari yang di sana.\nJarak tidak jadi perkara,\nhati kita tetap menyatu juga.",
    "Beli tutu di warung ibu,\ntutu hangat rasa madu.\nKalau rindu datang mengganggu,\ningat saja aku menunggu kamu.",
    "Hujan turun rintik sekali,\nmembasahi jalan di sore hari.\nSudah kuputuskan dalam hati,\nkamu yang terakhir sampai nanti.",
    "Hujan turun rintik sekali,\nmembasahi jalan di sore hari.\nKalau kamu sedih hari ini,\nbahuku siap jadi tempat bersandar lagi.",
    "Burung nuri terbang tinggi,\nhinggap sebentar di pohon jati.\nKalau kamu sedih hari ini,\nbahuku siap jadi tempat bersandar lagi.",
    "Burung kecil terbang ke awan,\nmembawa pesan dari kejauhan.\nSenyummu obat keletihan,\ntawamu penghilang semua beban.",
    "Burung kecil hinggap di kayu,\nberkicau merdu di pagi yang biru.\nKalau kamu tanya kenapa aku menunggu,\njawabnya sederhana: karena itu kamu.",
    "Bunga melati mekar di pagi hari,\nwanginya sampai ke tepi kali.\nKalau dunia terasa sepi,\ningat aku selalu di sisi.",
    "Beli donat di perjalanan,\ndonatnya lembut isi cokelat pilihan.\nBubu tenang di peyukan Dudu semalaman,\naku pun tenang kalau kamu ada dalam jangkauan.",
    "Anak panda duduk di taman,\nmenunggu temannya datang kemudian.\nJanjiku bukan sekadar ucapan,\nakan kubuktikan dalam perbuatan.",
    "Burung kecil hinggap di kayu,\nberkicau merdu di pagi yang biru.\nKalau rindu datang mengganggu,\ningat saja aku menunggu kamu.",
    "Bintang kecil berkelap-kelip terang,\nmenemani malam yang panjang.\nSenyummu membuatku tenang,\nlebih manjur dari teh hangat di malam yang panjang.",
    "Anak kucing mengejar benang satu,\nbenangnya kusut warnanya abu-abu.\nJarak jauh tidak membuatku jemu,\nsayangku malah makin menggebu.",
    "Beli es cendol di pinggir jalan raya,\nesnya segar pelepas dahaga.\nKalau kamu tanya kenapa,\njawabnya: karena kamu memang istimewa.",
    "Jalan-jalan ke Kota Tua,\nmembeli batik warnanya cerah.\nKalau kamu tanya kenapa,\njawabnya: karena kamu memang istimewa.",
    "Ke kebun memetik pisang,\npisangnya ranum dimakan sekarang.\nRinduku tidak pernah berkurang,\ntiap hari malah makin berkembang.",
    "Ke pasar membeli ikan,\nikannya segar baru ditangkap nelayan.\nKamu hebat, kamu andalan,\nhari ini pun kamu jadi kebanggaan.",
    "Anak ayam turun ke halaman,\nbermain riang mencari makan.\nJarak boleh memisahkan pandangan,\ntapi tidak pernah memisahkan perasaan.",
    "Beli tutu di warung ibu,\ntutu hangat rasa madu.\nDari semua yang pernah kutemu,\npilihanku tetap pulang ke kamu.",
    "Burung nuri terbang tinggi,\nhinggap sebentar di pohon jati.\nJanjiku cuma satu ini,\nmenemanimu sampai rambut memutih nanti.",
    "Makan sate di malam yang terang,\nsatenya enak bumbunya kacang.\nKamu datang membawa terang,\ngelap di hatiku langsung hilang.",
    "Layangan terbang kena angin lalu,\nputus talinya jatuh ke batu.\nBubu sayang Dudu selalu,\nbegitu juga aku ke kamu.",
    "Ke pasar membeli ikan,\nikannya segar baru ditangkap nelayan.\nJanjiku bukan sekadar ucapan,\nakan kubuktikan dalam perbuatan.",
    "Bintang kecil berkelap-kelip terang,\nmenemani malam yang panjang.\nKalau kamu lagi berjuang,\naku mendukungmu paling depan, bukan dari belakang.",
    "Anak beruang berenang-renang,\nberenang riang ke seberang.\nKalau malam terasa panjang,\ningat ada yang sayang kamu tanpa jeda dan tanpa kurang.",
    "Anak beruang berenang-renang,\nberenang riang ke seberang.\nLihat kamu aku senang,\nsenangnya awet sampai sekarang.",
    "Makan sate di malam yang terang,\nsatenya enak bumbunya kacang.\nKalau malam terasa panjang,\ningat ada yang sayang kamu tanpa jeda dan tanpa kurang.",
    "Burung kecil hinggap di kayu,\nberkicau merdu di pagi yang biru.\nHati ini tidak pernah ragu,\nsejak dulu isinya cuma kamu.",
    "Anak kucing tidur di ranjang,\ntidurnya pulas sampai siang.\nLihat kamu aku senang,\nsenangnya awet sampai sekarang.",
    "Layangan terbang melayang-layang,\ndilihat anak-anak dari seberang.\nKalau malam terasa panjang,\ningat ada yang sayang kamu tanpa jeda dan tanpa kurang.",
    "Beli donat di perjalanan,\ndonatnya lembut isi cokelat pilihan.\nSenyummu obat keletihan,\ntawamu penghilang semua beban.",
    "Beli es cendol di pinggir jalan raya,\nesnya segar pelepas dahaga.\nDunia ini luas terasa,\ntapi rumahku cuma di dekat kamu saja.",
    "Anak kucing tidur di ranjang,\ntidurnya pulas sampai siang.\nSudah jelas dan sudah terang,\nkamulah orang yang paling kusayang.",
    "Jalan-jalan ke Kota Tua,\nmembeli batik warnanya cerah.\nKamu tertawa aku bahagia,\nsesederhana itu rumusnya.",
    "Beli donat di toko roti,\ndonatnya manis isi stroberi.\nKalau dunia terasa sepi,\ningat aku selalu di sisi.",
    "Anak beruang berenang-renang,\nberenang riang ke seberang.\nBubu dipeluk Dudu dengan sayang,\nbegitu caraku memikirkanmu setiap petang.",
    "Burung nuri terbang tinggi,\nhinggap sebentar di pohon jati.\nLihat kamu aku berseri-seri,\nhariku cerah sejak pagi tadi.",
    "Beli es cendol di pinggir jalan raya,\nesnya segar pelepas dahaga.\nJarak tidak jadi perkara,\nhati kita tetap menyatu juga.",
    "Anak beruang memanjat bambu,\nmemanjat tinggi mengejar kupu-kupu.\nPeyukmu hangat seperti tutu,\neh maksudku seperti selimut baru.",
    "Burung nuri terbang tinggi,\nhinggap sebentar di pohon jati.\nRinduku tidak pernah pergi,\ntiap jauh darimu dia kembali lagi.",
    "Anak panda bermain bola,\nbolanya menggelinding ke tepi rawa.\nDunia ini luas terasa,\ntapi rumahku cuma di dekat kamu saja.",
    "Ke taman melihat bunga,\nbunga melati bunga dahlia.\nKamu tertawa aku bahagia,\nsesederhana itu rumusnya.",
    "Bintang kecil berkelap-kelip terang,\nmenemani malam yang panjang.\nSudah jelas dan sudah terang,\nkamulah orang yang paling kusayang.",
    "Makan sate di malam yang terang,\nsatenya enak bumbunya kacang.\nSenyummu membuatku tenang,\nlebih manjur dari teh hangat di malam yang panjang.",
    "Ke taman melihat bunga,\nbunga melati bunga dahlia.\nKalau kamu tanya kenapa,\njawabnya: karena kamu memang istimewa.",
    "Burung terbang ke angkasa,\nmembawa kabar dari yang di sana.\nBanyak bintang di angkasa,\nyang paling terang tetap kamu saja.",
    "Bintang kecil berkelap-kelip terang,\nmenemani malam yang panjang.\nLihat kamu aku senang,\nsenangnya awet sampai sekarang.",
    "Anak kucing mengejar benang satu,\nbenangnya kusut warnanya abu-abu.\nSenyummu itu candu,\nsekali lihat ingin mengulang selalu.",
    "Burung terbang ke angkasa,\nmembawa kabar dari yang di sana.\nKalau kamu tanya kenapa,\njawabnya: karena kamu memang istimewa.",
    "Ke pasar membeli roti,\nrotinya hangat baru diangkat tadi.\nKalau dunia terasa sepi,\ningat aku selalu di sisi.",
    "Burung terbang ke angkasa,\nmembawa kabar dari yang di sana.\nSenyummu mengalahkan bunga,\nmekar paling indah di antara semua.",
    "Ke pasar membeli roti,\nrotinya hangat baru diangkat tadi.\nLihat kamu aku berseri-seri,\nhariku cerah sejak pagi tadi.",
    "Buah duku buah rambutan,\ndimakan santai di tepi jalan.\nDari dulu sampai masa depan,\npilihanku tetap kamu, tidak ada saingan.",
    "Burung nuri terbang tinggi,\nhinggap sebentar di pohon jati.\nKalau dunia terasa sepi,\ningat aku selalu di sisi.",
    "Anak kucing mengejar benang satu,\nbenangnya kusut warnanya abu-abu.\nHati ini tidak pernah ragu,\nsejak dulu isinya cuma kamu.",
    "Ke pasar membeli ikan,\nikannya segar baru ditangkap nelayan.\nKalau kamu butuh teman,\naku selalu siap jadi yang pertama datang.",
    "Anak panda bermain bola,\nbolanya menggelinding ke tepi rawa.\nBanyak bintang di angkasa,\nyang paling terang tetap kamu saja.",
    "Beli tutu di warung ibu,\ntutu hangat rasa madu.\nHati ini tidak pernah ragu,\nsejak dulu isinya cuma kamu.",
    "Beli bakso kuahnya bening terang,\ndimakan hangat pas hujan datang.\nLihat kamu aku senang,\nsenangnya awet sampai sekarang.",
    "Anak kucing tidur di ranjang,\ntidurnya pulas sampai siang.\nKalau kamu lagi berjuang,\naku mendukungmu paling depan, bukan dari belakang.",
    "Pergi ke Braga membeli sepatu,\nsepatu baru warnanya biru.\nDunia boleh berubah selalu,\nperasaanku tidak ikut berlalu.",
    "Buah duku buah rambutan,\ndimakan santai di tepi jalan.\nSenyummu obat keletihan,\ntawamu penghilang semua beban.",
    "Anak kucing mengejar benang satu,\nbenangnya kusut warnanya abu-abu.\nKalau rindu datang mengganggu,\ningat saja aku menunggu kamu.",
    "Layangan terbang melayang-layang,\ndilihat anak-anak dari seberang.\nBubu dipeluk Dudu dengan sayang,\nbegitu caraku memikirkanmu setiap petang.",
    "Anak kucing tidur di ranjang,\ntidurnya pulas sampai siang.\nKalau malam terasa panjang,\ningat ada yang sayang kamu tanpa jeda dan tanpa kurang.",
    "Anak bebek berenang di kali,\nberenang riang berputar-putar lagi.\nKalau dunia terasa sepi,\ningat aku selalu di sisi.",
    "Hujan turun membasahi jalan,\nanak-anak bermain genangan.\nKalau kamu butuh teman,\naku selalu siap jadi yang pertama datang.",
    "Burung kecil hinggap di kayu,\nberkicau merdu di pagi yang biru.\nBubu sayang Dudu selalu,\nbegitu juga aku ke kamu.",
    "Anak bebek berenang di kali,\nberenang riang berputar-putar lagi.\nDudu setia pada Bubu seorang diri,\naku pun begitu, tidak akan berpaling lagi.",
    "Ke pasar membeli roti,\nrotinya hangat baru diangkat tadi.\nRinduku tidak pernah pergi,\ntiap jauh darimu dia kembali lagi.",
    "Burung kecil terbang ke awan,\nmembawa pesan dari kejauhan.\nBubu tenang di peyukan Dudu semalaman,\naku pun tenang kalau kamu ada dalam jangkauan.",
    "Jalan-jalan ke Kota Tua,\nmembeli batik warnanya cerah.\nBubu dan Dudu selalu berdua,\nkita juga — sampai tua.",
    "Hujan turun membasahi jalan,\nanak-anak bermain genangan.\nKamu hebat, kamu andalan,\nhari ini pun kamu jadi kebanggaan.",
    "Ke taman melihat bunga,\nbunga melati bunga dahlia.\nBubu dan Dudu selalu berdua,\nkita juga — sampai tua.",
    "Buah duku buah rambutan,\ndimakan santai di tepi jalan.\nBubu tenang di peyukan Dudu semalaman,\naku pun tenang kalau kamu ada dalam jangkauan.",
    "Hujan turun rintik sekali,\nmembasahi jalan di sore hari.\nLihat kamu aku berseri-seri,\nhariku cerah sejak pagi tadi.",
    "Anak kucing mengejar benang satu,\nbenangnya kusut warnanya abu-abu.\nKalau kamu tanya kenapa aku menunggu,\njawabnya sederhana: karena itu kamu.",
    "Pergi ke Braga membeli sepatu,\nsepatu baru warnanya biru.\nHati ini tidak pernah ragu,\nsejak dulu isinya cuma kamu.",
    "Ke pasar membeli ikan,\nikannya segar baru ditangkap nelayan.\nDari dulu sampai masa depan,\npilihanku tetap kamu, tidak ada saingan.",
    "Beli es cendol di pinggir jalan raya,\nesnya segar pelepas dahaga.\nKamu tertawa aku bahagia,\nsesederhana itu rumusnya.",
    "Layangan terbang kena angin lalu,\nputus talinya jatuh ke batu.\nHati ini tidak pernah ragu,\nsejak dulu isinya cuma kamu.",
    "Anak panda bermain bola,\nbolanya menggelinding ke tepi rawa.\nBubu dan Dudu selalu berdua,\nkita juga — sampai tua.",
    "Beli donat di toko roti,\ndonatnya manis isi stroberi.\nRinduku tidak pernah pergi,\ntiap jauh darimu dia kembali lagi.",
    "Makan sate di malam yang terang,\nsatenya enak bumbunya kacang.\nKalau kamu lagi berjuang,\naku mendukungmu paling depan, bukan dari belakang.",
    "Anak panda bermain bola,\nbolanya menggelinding ke tepi rawa.\nKalau kamu tanya kenapa,\njawabnya: karena kamu memang istimewa.",
    "Buah duku buah rambutan,\ndimakan santai di tepi jalan.\nKamu hebat, kamu andalan,\nhari ini pun kamu jadi kebanggaan.",
    "Anak bebek berenang di kali,\nberenang riang berputar-putar lagi.\nRinduku tidak pernah pergi,\ntiap jauh darimu dia kembali lagi.",
    "Beli bakso kuahnya bening terang,\ndimakan hangat pas hujan datang.\nKalau malam terasa panjang,\ningat ada yang sayang kamu tanpa jeda dan tanpa kurang.",
    "Pergi ke Braga membeli sepatu,\nsepatu baru warnanya biru.\nKalau kamu tanya kenapa aku menunggu,\njawabnya sederhana: karena itu kamu.",
    "Anak kucing tidur di ranjang,\ntidurnya pulas sampai siang.\nKamu datang membawa terang,\ngelap di hatiku langsung hilang.",
    "Buah mangga buah pepaya,\ndibelah dua dimakan berdua.\nDunia ini luas terasa,\ntapi rumahku cuma di dekat kamu saja.",
    "Beli es cendol di pinggir jalan raya,\nesnya segar pelepas dahaga.\nSenyummu mengalahkan bunga,\nmekar paling indah di antara semua.",
    "Anak panda berlari-lari,\nmengejar kupu-kupu di taman yang rapi.\nJanjiku cuma satu ini,\nmenemanimu sampai rambut memutih nanti.",
    "Anak kucing mengejar benang satu,\nbenangnya kusut warnanya abu-abu.\nDunia boleh berubah selalu,\nperasaanku tidak ikut berlalu.",
    "Ke kebun memetik jambu,\njambunya manis berwarna biru.\nKalau rindu datang mengganggu,\ningat saja aku menunggu kamu.",
    "Ke kebun memetik pisang,\npisangnya ranum dimakan sekarang.\nLihat kamu aku senang,\nsenangnya awet sampai sekarang.",
    "Bunga melati mekar di pagi hari,\nwanginya sampai ke tepi kali.\nSudah kuputuskan dalam hati,\nkamu yang terakhir sampai nanti.",
    "Buah duku buah rambutan,\ndimakan santai di tepi jalan.\nKalau hidup terasa berat beban,\nbagi dua denganku, jangan sendirian.",
    "Ke pasar membeli roti,\nrotinya hangat baru diangkat tadi.\nSenyummu manis seperti stroberi,\nsekali coba ketagihan setiap hari.",
    "Layangan terbang melayang-layang,\ndilihat anak-anak dari seberang.\nRinduku tidak pernah berkurang,\ntiap hari malah makin berkembang.",
    "Ke kebun memetik jambu,\njambunya manis berwarna biru.\nHati ini tidak pernah ragu,\nsejak dulu isinya cuma kamu.",
    "Ke pasar membeli ikan,\nikannya segar baru ditangkap nelayan.\nJarak boleh memisahkan pandangan,\ntapi tidak pernah memisahkan perasaan.",
    "Anak ayam turun ke halaman,\nbermain riang mencari makan.\nBubu tenang di peyukan Dudu semalaman,\naku pun tenang kalau kamu ada dalam jangkauan.",
    "Bintang kecil berkelap-kelip terang,\nmenemani malam yang panjang.\nBubu dipeluk Dudu dengan sayang,\nbegitu caraku memikirkanmu setiap petang.",
    "Anak panda berlari-lari,\nmengejar kupu-kupu di taman yang rapi.\nSenyummu manis seperti stroberi,\nsekali coba ketagihan setiap hari.",
    "Makan sate di malam yang terang,\nsatenya enak bumbunya kacang.\nBubu dipeluk Dudu dengan sayang,\nbegitu caraku memikirkanmu setiap petang.",
    "Anak panda duduk di taman,\nmenunggu temannya datang kemudian.\nDari dulu sampai masa depan,\npilihanku tetap kamu, tidak ada saingan.",
    "Anak beruang memanjat bambu,\nmemanjat tinggi mengejar kupu-kupu.\nJarak jauh tidak membuatku jemu,\nsayangku malah makin menggebu.",
    "Jalan-jalan ke Kota Tua,\nmembeli batik warnanya cerah.\nBanyak bintang di angkasa,\nyang paling terang tetap kamu saja.",
    "Bunga melati mekar di pagi hari,\nwanginya sampai ke tepi kali.\nSenyummu manis seperti stroberi,\nsekali coba ketagihan setiap hari.",
    "Beli tutu di warung ibu,\ntutu hangat rasa madu.\nPeyukmu hangat seperti tutu,\neh maksudku seperti selimut baru.",
    "Anak panda duduk di taman,\nmenunggu temannya datang kemudian.\nKalau hidup terasa berat beban,\nbagi dua denganku, jangan sendirian.",
    "Layangan terbang melayang-layang,\ndilihat anak-anak dari seberang.\nSenyummu membuatku tenang,\nlebih manjur dari teh hangat di malam yang panjang.",
    "Bintang kecil berkelap-kelip terang,\nmenemani malam yang panjang.\nKamu datang membawa terang,\ngelap di hatiku langsung hilang.",
    "Buah duku buah rambutan,\ndimakan santai di tepi jalan.\nJarak boleh memisahkan pandangan,\ntapi tidak pernah memisahkan perasaan.",
    "Ke kebun memetik jambu,\njambunya manis berwarna biru.\nSenyummu itu candu,\nsekali lihat ingin mengulang selalu.",
    "Ke taman melihat bunga,\nbunga melati bunga dahlia.\nHari ini dan selamanya,\naku di sini, tidak ke mana-mana.",
    "Ke pasar membeli ikan,\nikannya segar baru ditangkap nelayan.\nSenyummu obat keletihan,\ntawamu penghilang semua beban.",
    "Anak beruang memanjat bambu,\nmemanjat tinggi mengejar kupu-kupu.\nDunia boleh berubah selalu,\nperasaanku tidak ikut berlalu.",
    "Beli donat di toko roti,\ndonatnya manis isi stroberi.\nDudu setia pada Bubu seorang diri,\naku pun begitu, tidak akan berpaling lagi.",
    "Burung terbang ke angkasa,\nmembawa kabar dari yang di sana.\nDunia ini luas terasa,\ntapi rumahku cuma di dekat kamu saja.",
    "Beli donat di toko roti,\ndonatnya manis isi stroberi.\nSudah kuputuskan dalam hati,\nkamu yang terakhir sampai nanti.",
    "Buah mangga buah pepaya,\ndibelah dua dimakan berdua.\nBanyak bintang di angkasa,\nyang paling terang tetap kamu saja.",
    "Ke pasar membeli roti,\nrotinya hangat baru diangkat tadi.\nKalau kamu sedih hari ini,\nbahuku siap jadi tempat bersandar lagi.",
    "Pergi ke Braga membeli sepatu,\nsepatu baru warnanya biru.\nBubu sayang Dudu selalu,\nbegitu juga aku ke kamu.",
    "Burung kecil terbang ke awan,\nmembawa pesan dari kejauhan.\nJanjiku bukan sekadar ucapan,\nakan kubuktikan dalam perbuatan.",
    "Layangan terbang melayang-layang,\ndilihat anak-anak dari seberang.\nKamu datang membawa terang,\ngelap di hatiku langsung hilang.",
    "Pergi ke Braga membeli sepatu,\nsepatu baru warnanya biru.\nJarak jauh tidak membuatku jemu,\nsayangku malah makin menggebu.",
    "Anak kucing tidur di ranjang,\ntidurnya pulas sampai siang.\nSenyummu membuatku tenang,\nlebih manjur dari teh hangat di malam yang panjang.",
    "Anak panda berlari-lari,\nmengejar kupu-kupu di taman yang rapi.\nRinduku tidak pernah pergi,\ntiap jauh darimu dia kembali lagi.",
    "Pergi ke Braga membeli sepatu,\nsepatu baru warnanya biru.\nPeyukmu hangat seperti tutu,\neh maksudku seperti selimut baru.",
    "Buah duku buah rambutan,\ndimakan santai di tepi jalan.\nJanjiku bukan sekadar ucapan,\nakan kubuktikan dalam perbuatan.",
    "Pergi ke Braga membeli sepatu,\nsepatu baru warnanya biru.\nSenyummu itu candu,\nsekali lihat ingin mengulang selalu.",
    "Anak panda duduk di taman,\nmenunggu temannya datang kemudian.\nBubu tenang di peyukan Dudu semalaman,\naku pun tenang kalau kamu ada dalam jangkauan.",
    "Hujan turun membasahi jalan,\nanak-anak bermain genangan.\nJanjiku bukan sekadar ucapan,\nakan kubuktikan dalam perbuatan.",
    "Anak panda duduk di taman,\nmenunggu temannya datang kemudian.\nKalau kamu butuh teman,\naku selalu siap jadi yang pertama datang."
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
  ,
    "Kamu itu seperti es cendol: sekali coba langsung ketagihan, dan aku tidak berniat rehabilitasi.",
    "Kamu tahu bedanya kamu sama kursi goyang? kursi goyang bikin santai, kamu bikin santai sekaligus deg-degan.",
    "Kalau kamu jadi boneka kecil, aku rela jadi orang yang selalu membawanya ke mana-mana — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kamu pasti capek ya, Bebi? Soalnya dari tadi kamu jalan-jalan di hatiku tanpa istirahat. Sini, duduk dulu di hatiku.",
    "Bapak kamu tukang roti ya? Soalnya kamu wangi tanpa perlu usaha.",
    "Eh — kamu punya tali ajaib ya di hati? Aku ketarik terus ke kamu, dan anehnya aku tidak mau lepas.",
    "Kamu tahu bedanya kamu sama payung? payung cuma berguna pas hujan, kamu berguna di semua cuaca hatiku.",
    "Bapak kamu tukang roti ya? Soalnya kamu selalu bikin suasana jadi hangat.",
    "Kamu tahu bedanya kamu sama lampu merah? lampu merah nyuruh berhenti, kamu malah bikin aku ingin jalan terus berdua.",
    "Kamu tahu bedanya kamu sama bantal? bantal cuma nyaman pas tidur, kamu nyaman di semua posisi hidupku.",
    "Bapak kamu penjaga taman ya? Soalnya kamu penuh cerita bagus.",
    "Kalau kamu jadi kalung, aku rela jadi penjaganya — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Bapak kamu tukang roti ya? Soalnya kamu penuh cerita bagus.",
    "Bebi — kamu punya lem super ya di hati? Aku ketarik terus ke kamu, dan anehnya aku tidak mau lepas.",
    "Kamu tahu bedanya kamu sama buku favorit? buku favorit selesai dibaca, ceritamu ingin aku baca ulang selamanya.",
    "Dudu tanya ke Bubu: kenapa kamu selalu di pikiranku? Bubu jawab: karena kamu yang mengundangku masuk dan mengunci pintunya dari dalam. Itu kita, Bebi.",
    "Kamu tahu bedanya kamu sama payung lipat? payung lipat masuk tas, kamu masuk ke semua rencanaku.",
    "Bapak kamu penjual parfum ya? Soalnya kamu penuh cerita bagus.",
    "Kalau kamu jadi kaos kaki, aku rela jadi pemiliknya yang paling setia — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Bapak kamu penjaga perpustakaan ya? Soalnya kamu manisnya alami, bukan buatan.",
    "Kamu tahu bedanya kamu sama peta? peta menunjukkan jalan, kamu adalah tujuannya.",
    "Kamu tahu bedanya kamu sama kunci motor? kunci motor membuka satu motor, kamu membuka semua pintu rencanaku.",
    "Kamu tahu bedanya kamu sama jam dinding? jam dinding menunjukkan waktu, kamu membuatku lupa waktu.",
    "Bapak kamu penjual parfum ya? Soalnya kamu tumbuh paling indah di antara semua.",
    "Kamu tahu bedanya kamu sama boneka? boneka cuma bisa dipeluk, kamu bisa dipeluk dan memeluk balik — paket lengkap.",
    "Kamu tahu bedanya kamu sama tombol snooze? snooze cuma menunda alarm, kamu menunda semua keinginanku buat menyerah.",
    "Kamu tahu bedanya kamu sama es teh? es teh habis diminum, manismu tidak habis-habis.",
    "Kamu tahu bedanya kamu sama kopi pagi? kopi pagi efeknya cuma sampai siang, efek kamu awet sampai mimpi.",
    "Kamu tahu bedanya kamu sama lagu favorit? lagu favorit bisa bosan didengar, kamu didengar seumur hidup pun tidak akan bosan.",
    "Kamu tahu bedanya kamu sama kompas? kompas menunjuk utara, hatiku menunjuk kamu dari segala arah.",
    "Kamu tahu bedanya kamu sama kacamata? kacamata membuatku melihat jelas, kamu membuatku melihat masa depan dengan jelas.",
    "Kamu tahu bedanya kamu sama cermin? cermin memantulkan wajah, kamu memantulkan versi terbaik dari diriku.",
    "Kamu tahu bedanya kamu sama lampu kamar? lampu kamar bisa mati pas listrik padam, terangmu tidak pernah padam.",
    "Kamu tahu bedanya kamu sama charger? charger mengisi baterai HP, kamu mengisi ulang semangatku yang habis.",
    "Kamu tahu bedanya kamu sama bintang? bintang cuma kelihatan malam, kamu bersinar di semua jam.",
    "Kamu tahu bedanya kamu sama kalender? kalender berhenti di Desember, sayangku ke kamu lanjut terus tanpa tahun baru.",
    "Kamu tahu bedanya kamu sama tiket kereta? tiket kereta ada masa berlakunya, tiketku ke hatimu berlaku seumur hidup.",
    "Kamu tahu bedanya kamu sama jendela? jendela membuka pemandangan, kamu membuka masa depanku.",
    "Bapak kamu petani bunga ya? Soalnya kamu penuh cerita bagus.",
    "Kamu tahu bedanya kamu sama remot TV? remot mengganti saluran, kamu mengganti hari biasa jadi hari favorit.",
    "Kamu tahu bedanya kamu sama lift? lift membawaku naik turun, kamu selalu membawaku naik — tidak pernah turun.",
    "Kamu tahu bedanya kamu sama WiFi tetangga? WiFi tetangga pakai kata sandi, hatiku ke kamu terbuka tanpa sandi apa pun.",
    "Kamu tahu bedanya kamu sama selimut? selimut menghangatkan badan, kamu menghangatkan seluruh hariku.",
    "Kamu tahu bedanya kamu sama tangga? tangga membawaku naik lantai, kamu membawaku naik kelas dalam hidup.",
    "Kalau kamu jadi bekal makan siang, aku rela jadi pemiliknya yang paling setia — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kamu tahu bedanya kamu sama kalender dinding? kalender dinding diganti tiap tahun, kamu tidak tergantikan selamanya.",
    "Kamu tahu bedanya kamu sama alarm pagi? alarm pagi bikin aku bangun dengan terpaksa, bayangan kamu bikin aku bangun dengan senyum.",
    "Bapak kamu penjaga taman ya? Soalnya kamu tumbuh paling indah di antara semua.",
    "Bapak kamu petani bunga ya? Soalnya kamu tumbuh paling indah di antara semua.",
    "Kamu itu seperti jus mangga: sekali coba langsung ketagihan, dan aku tidak berniat rehabilitasi.",
    "Kamu itu seperti cokelat panas: sekali coba langsung ketagihan, dan aku tidak berniat rehabilitasi.",
    "Kalau kamu jadi stiker, kamu pasti stiker yang paling sering dipakai semua orang. Kalau kamu jadi stiker Bubu, kamu yang edisi limited edition — dan aku kolektor satu-satunya yang punya lengkap.",
    "Kamu itu seperti air kelapa: sekali coba langsung ketagihan, dan aku tidak berniat rehabilitasi.",
    "Kamu itu seperti teh tarik: sekali coba langsung ketagihan, dan aku tidak berniat rehabilitasi.",
    "Kamu pasti punya utang ya sama aku? Utang penjelasan: kenapa kamu bisa sekuat ini tanpa terlihat berusaha. Aku tunggu penjelasannya sambil peyuk.",
    "Kamu itu seperti boba susu: sekali coba langsung ketagihan, dan aku tidak berniat rehabilitasi.",
    "Izin bertanya: kamu terbuat dari apa? Soalnya kehadiranmu mengandung obat penenang — dan aku sudah kecanduan semuanya.",
    "Kamu itu seperti lemon tea: sekali coba langsung ketagihan, dan aku tidak berniat rehabilitasi.",
    "Bapak kamu petani bunga ya? Soalnya kamu wangi tanpa perlu usaha.",
    "Kamu itu seperti wedang ronde: sekali coba langsung ketagihan, dan aku tidak berniat rehabilitasi.",
    "Dengar ya — kamu punya magnet ya di hati? Aku ketarik terus ke kamu, dan anehnya aku tidak mau lepas.",
    "Izin bertanya: kamu terbuat dari apa? Soalnya tawamu mengandung zat adiktif ringan — dan aku sudah kecanduan semuanya.",
    "Kamu pasti punya utang ya sama aku? Utang penjelasan: kenapa kamu bisa sehangat ini ke semua orang. Aku tunggu penjelasannya sambil peyuk.",
    "Bapak kamu tukang kebun ya? Soalnya kamu tumbuh paling indah di antara semua.",
    "Bapak kamu penjaga taman ya? Soalnya kamu selalu bikin suasana jadi hangat.",
    "Izin bertanya: kamu terbuat dari apa? Soalnya tatapanmu mengandung listrik statis — dan aku sudah kecanduan semuanya.",
    "Bapak kamu penjual parfum ya? Soalnya kamu selalu bikin suasana jadi hangat.",
    "Bapak kamu penjual parfum ya? Soalnya kamu manisnya alami, bukan buatan.",
    "Kamu pasti punya utang ya sama aku? Utang penjelasan: kenapa kamu bisa selucu ini pas lagi serius. Aku tunggu penjelasannya sambil peyuk.",
    "Bapak kamu tukang roti ya? Soalnya kamu manisnya alami, bukan buatan.",
    "Kamu pasti punya utang ya sama aku? Utang penjelasan: kenapa kamu bisa seindah ini pas baru bangun. Aku tunggu penjelasannya sambil peyuk.",
    "Bapak kamu penjaga perpustakaan ya? Soalnya kamu wangi tanpa perlu usaha.",
    "Izin bertanya: kamu terbuat dari apa? Soalnya senyummu mengandung gula alami — dan aku sudah kecanduan semuanya.",
    "Bapak kamu petani bunga ya? Soalnya kamu selalu bikin suasana jadi hangat.",
    "Bapak kamu petani bunga ya? Soalnya kamu manisnya alami, bukan buatan.",
    "Kalau kamu jadi tas kecil, aku rela jadi pemiliknya yang paling setia — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kalau kamu jadi lilin aroma, aku rela jadi pemiliknya yang paling setia — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kalau kamu jadi bekal makan siang, aku rela jadi orang yang selalu membawanya ke mana-mana — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kalau kamu jadi kunci motor, aku rela jadi penjaganya — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kalau kamu jadi jam tangan, aku rela jadi pemiliknya yang paling setia — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Bapak kamu penjual parfum ya? Soalnya kamu wangi tanpa perlu usaha.",
    "Kalau kamu jadi lilin aroma, aku rela jadi penjaganya — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kamu itu seperti matcha latte: sekali coba langsung ketagihan, dan aku tidak berniat rehabilitasi.",
    "Kalau kamu jadi kaos kaki, aku rela jadi penjaganya — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kalau kamu jadi sarung tangan, aku rela jadi penjaganya — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kalau kamu jadi botol minum, aku rela jadi pemiliknya yang paling setia — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kalau kamu jadi boneka kecil, aku rela jadi penjaganya — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kalau kamu jadi buku catatan, aku rela jadi pemiliknya yang paling setia — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kalau kamu jadi botol minum, aku rela jadi penjaganya — soalnya aku tidak mau jauh-jauh dari kamu.",
    "Kalau kamu jadi buku catatan, aku rela jadi penjaganya — soalnya aku tidak mau jauh-jauh dari kamu."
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
  ,
    "Dengar baik-baik, Bebi: kamu sudah melewati hari-hari yang dulu kamu kira tidak akan sanggup kamu lewati. Buktinya kamu di sini, masih berdiri, masih berani.",
    "Satu hal yang pasti malam ini: kamu dicintai dengan cara yang tidak pakai syarat. Bukan karena kamu sempurna, tapi karena kamu kamu.",
    "Kamu tidak harus sempurna. Kamu cuma harus jadi kamu — dan itu sudah versi terbaik yang dunia punya.",
    "Kalau hari ini terasa berat, ingat: beban seberat apa pun akan terasa lebih ringan kalau dipikul berdua. Bahuku sudah aku kosongkan khusus buatmu.",
    "Seperti Bubu yang tetap jujur walau tutunya habis, kamu juga akan baik-baik saja. Selalu ada tutu baru di ujung hari — dan ada aku yang membawanya.",
    "Hari ini aku memilih percaya: aku bisa, aku layak, aku cukup — persis seperti yang selalu Bebi bilang ke aku, dan seperti yang aku bilang ke Bebi sekarang.",
    "Kamu berhak istirahat tanpa merasa bersalah. Bahkan Dudu saja membiarkan Bubu bobok siang tanpa dibangunkan — karena yang sayang itu paham capek.",
    "Bahkan di hari terburukmu, kamu tetap pilihanku. Hari buruk tidak mengubah status itu — status itu permanen.",
    "Pengingat resmi: kamu diperjuangkan — bukan karena hasil kerjamu, tapi karena kamu adalah kamu. Titik, tidak ada koma.",
    "Satu kalimat buat ditempel di cermin: \"Aku kuat — dan ada satu orang yang akan mengingatkanku setiap aku lupa.\" Orang itu aku, dan aku tidak pernah lupa tugas itu.",
    "Kalau hari ini kamu merasa tidak terlihat, baca ini dua kali: perasaan itu lewat, faktanya tetap — kamu orang yang setia dan aku saksi utamanya.",
    "Kamu tidak perlu izin siapa pun buat bahagia. Tapi kalau tetap butuh izin, ini izin resminya, ditandatangani: Farhan, yang paling sayang kamu.",
    "Dudu tidak pernah membandingkan Bubu dengan beruang lain. Aku pun tidak akan membandingkanmu dengan siapa pun — kamu kategorimu sendiri, dan kamu juaranya.",
    "Versi kamu yang lagi pelan-pelan sama berharganya dengan versi kamu yang sudah sampai. Aku mencintai semua versinya, tanpa terkecuali.",
    "Pengingat resmi: kamu dipilih — bukan karena prestasimu, tapi karena kamu adalah kamu. Titik, tidak ada koma.",
    "Pengingat resmi: kamu dicintai — bukan karena apa kata orang, tapi karena kamu adalah kamu. Titik, tidak ada koma.",
    "Pengingat resmi: kamu berharga — bukan karena senyummu, tapi karena kamu adalah kamu. Titik, tidak ada koma.",
    "Kalau hari ini kamu merasa tertinggal, baca ini dua kali: perasaan itu lewat, faktanya tetap — kamu orang yang rendah hati dan aku saksi utamanya.",
    "Duduk yang manis, dengarkan ini: kamu tidak ditentukan oleh satu kesalahan kecil. Kamu ditentukan oleh caramu bangkit lagi — dan di situlah kamu selalu menang. Ditulis dengan tinta paling serius yang aku punya.",
    "Pesan ini datang tanpa agenda tersembunyi: kamu tidak ditentukan oleh hari terburukmu. Kamu ditentukan oleh caramu terus mencoba — dan di situlah kamu selalu menang. Dunia boleh berubah, yang ini tetap.",
    "Kalau Bubu berani tidur nyenyak walau di luar hujan deras, kamu juga berani menghadapi pagi ini ini. Ukuran badan boleh kecil, nyali kalian sama besarnya.",
    "Dengar baik-baik ya: kamu tidak ditentukan oleh rasa takutmu semalam. Kamu ditentukan oleh caramu bangkit lagi — dan di situlah kamu selalu menang. Satu-satunya hal yang tidak akan aku ubah pikiran soal itu.",
    "Di taman bunga, di bangku taman sore hari, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil menguatkan diri — dan aku bangga menjadi saksinya.",
    "Di perpustakaan, pas buka kulkas tengah malam, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil percaya proses — dan aku bangga menjadi saksinya.",
    "Duduk yang manis, dengarkan ini: kamu tidak ditentukan oleh komentar orang yang tidak tahu apa-apa. Kamu ditentukan oleh caramu bangkit lagi — dan di situlah kamu selalu menang. Tidak ada syarat dan ketentuan tersembunyi.",
    "Kalau Bubu berani nari walau ditonton banyak beruang, kamu juga berani menghadapi pagi ini ini. Ukuran badan boleh kecil, nyali kalian sama besarnya.",
    "Di jembatan tua, pas HP hampir habis baterai, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil menguatkan diri — dan aku bangga menjadi saksinya.",
    "Catat ini, Bebi: kamu tidak ditentukan oleh komentar orang yang tidak tahu apa-apa. Kamu ditentukan oleh caramu memilih pulang dan mulai lagi — dan di situlah kamu selalu menang. Ini bukan sekadar kata — ini kebiasaan yang aku jaga.",
    "Dengar baik-baik ya: kamu tidak ditentukan oleh komentar orang yang tidak tahu apa-apa. Kamu ditentukan oleh caramu memilih pulang dan mulai lagi — dan di situlah kamu selalu menang. Satu-satunya hal yang tidak akan aku ubah pikiran soal itu.",
    "Dengar baik-baik ya: kamu tidak ditentukan oleh satu kesalahan kecil. Kamu ditentukan oleh caramu tetap baik — dan di situlah kamu selalu menang. Boleh di-screenshot, boleh disimpan, boleh dipamerkan ke anak bulu.",
    "Di taman kota, di pagi yang buru-buru, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil menguatkan diri — dan aku bangga menjadi saksinya.",
    "Pesan ini datang tanpa agenda tersembunyi: kamu tidak ditentukan oleh rasa takutmu semalam. Kamu ditentukan oleh caramu memilih pulang dan mulai lagi — dan di situlah kamu selalu menang. Bubu saja mengangguk setuju membaca ini.",
    "Di jembatan tua, pas nunggu makanan datang, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil menguatkan diri — dan aku bangga menjadi saksinya.",
    "Kalau Bubu berani minta tutu lagi setelah ditolak, kamu juga berani menghadapi besok pagi ini. Ukuran badan boleh kecil, nyali kalian sama besarnya.",
    "Di tepi sawah, pas mati lampu, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil menguatkan diri — dan aku bangga menjadi saksinya.",
    "Satu hal yang pasti: kamu tidak ditentukan oleh komentar orang yang tidak tahu apa-apa. Kamu ditentukan oleh caramu memilih pulang dan mulai lagi — dan di situlah kamu selalu menang. Efek sampingnya: senyum yang susah hilang.",
    "Di jembatan tua, di bangku taman sore hari, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil mengatur napas — dan aku bangga menjadi saksinya.",
    "Di kedai kopi, di tengah macet, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil percaya proses — dan aku bangga menjadi saksinya.",
    "Catat ini, Bebi: kamu tidak ditentukan oleh satu kesalahan kecil. Kamu ditentukan oleh caramu terus mencoba — dan di situlah kamu selalu menang. Bubu saja mengangguk setuju membaca ini.",
    "Di warung kopi, di perjalanan pulang, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil mengatur napas — dan aku bangga menjadi saksinya.",
    "Tanpa basa-basi: kamu tidak ditentukan oleh satu kesalahan kecil. Kamu ditentukan oleh caramu bangkit lagi — dan di situlah kamu selalu menang. Kalau tidak percaya, tanya saja sama Dudu.",
    "Di taman bermain, pas lagu favorit terputar di radio, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil senyum — dan aku bangga menjadi saksinya.",
    "Sebentar, ini serius: kamu tidak ditentukan oleh komentar orang yang tidak tahu apa-apa. Kamu ditentukan oleh caramu terus mencoba — dan di situlah kamu selalu menang. Itu berlaku hari ini, besok, dan seterusnya.",
    "Duduk yang manis, dengarkan ini: kamu tidak ditentukan oleh hari terburukmu. Kamu ditentukan oleh caramu bangkit lagi — dan di situlah kamu selalu menang. Itu berlaku hari ini, besok, dan seterusnya.",
    "Di food court mall, di pagi yang buru-buru, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil percaya proses — dan aku bangga menjadi saksinya.",
    "Di food court mall, pas lampu merah, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil senyum — dan aku bangga menjadi saksinya.",
    "Di dermaga, pas menunggu hujan reda, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil percaya proses — dan aku bangga menjadi saksinya.",
    "Di bukit kecil, pas nunggu makanan datang, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil mengatur napas — dan aku bangga menjadi saksinya.",
    "Catat ini, Bebi: kamu tidak ditentukan oleh rasa takutmu semalam. Kamu ditentukan oleh caramu memilih pulang dan mulai lagi — dan di situlah kamu selalu menang. Percaya saja dulu, buktinya menyusul setiap hari.",
    "Di taman bunga, di tengah keramaian pasar malam, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil percaya proses — dan aku bangga menjadi saksinya.",
    "Di kafe kecil di pojok jalan, di perjalanan pulang, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil menguatkan diri — dan aku bangga menjadi saksinya.",
    "Di rooftop gedung, di bangku taman sore hari, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil percaya proses — dan aku bangga menjadi saksinya.",
    "Di kafe kecil di pojok jalan, habis hujan, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil mengatur napas — dan aku bangga menjadi saksinya.",
    "Pengumuman penting: kamu tidak ditentukan oleh komentar orang yang tidak tahu apa-apa. Kamu ditentukan oleh caramu tetap baik — dan di situlah kamu selalu menang. Tidak perlu dibalas sekarang — rasakan saja dulu.",
    "Di alun-alun, di tengah keramaian pasar malam, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil menguatkan diri — dan aku bangga menjadi saksinya.",
    "Jujur ya: kamu tidak ditentukan oleh hari terburukmu. Kamu ditentukan oleh caramu terus mencoba — dan di situlah kamu selalu menang. Ditulis dengan tinta paling serius yang aku punya.",
    "Jujur ya: kamu tidak ditentukan oleh satu kesalahan kecil. Kamu ditentukan oleh caramu memilih pulang dan mulai lagi — dan di situlah kamu selalu menang. Kalau tidak percaya, tanya saja sama Dudu.",
    "Jujur ya: kamu tidak ditentukan oleh hari terburukmu. Kamu ditentukan oleh caramu bangkit lagi — dan di situlah kamu selalu menang. Sudah terbukti di aku, setiap hari, tanpa gagal.",
    "Di alun-alun, di pagi yang buru-buru, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil senyum — dan aku bangga menjadi saksinya.",
    "Pesan ini datang tanpa agenda tersembunyi: kamu tidak ditentukan oleh hari terburukmu. Kamu ditentukan oleh caramu memilih pulang dan mulai lagi — dan di situlah kamu selalu menang. Dunia boleh berubah, yang ini tetap.",
    "Di warung kopi, pas nunggu makanan datang, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil senyum — dan aku bangga menjadi saksinya.",
    "Di tepi sawah, pas HP hampir habis baterai, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil percaya proses — dan aku bangga menjadi saksinya.",
    "Di taman bunga, pas mati lampu, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil senyum — dan aku bangga menjadi saksinya.",
    "Di halte bus, di tengah macet, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil menguatkan diri — dan aku bangga menjadi saksinya.",
    "Pengumuman penting: kamu tidak ditentukan oleh hari terburukmu. Kamu ditentukan oleh caramu memilih pulang dan mulai lagi — dan di situlah kamu selalu menang. Tidak perlu dibalas sekarang — rasakan saja dulu.",
    "Kalau Bubu berani minta tutu lagi setelah ditolak, kamu juga berani menghadapi habis mam nanti ini. Ukuran badan boleh kecil, nyali kalian sama besarnya.",
    "Pengumuman penting: kamu tidak ditentukan oleh satu kesalahan kecil. Kamu ditentukan oleh caramu bangkit lagi — dan di situlah kamu selalu menang. Ini bukan sekadar kata — ini kebiasaan yang aku jaga.",
    "Di rumah makan padang, pas nunggu makanan datang, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil mengatur napas — dan aku bangga menjadi saksinya.",
    "Pesan ini datang tanpa agenda tersembunyi: kamu tidak ditentukan oleh hari terburukmu. Kamu ditentukan oleh caramu tetap baik — dan di situlah kamu selalu menang. Ini berlaku juga pas kamu lagi ngambek — terutama pas lagi ngambek.",
    "Di warung kopi, habis hujan, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil percaya proses — dan aku bangga menjadi saksinya.",
    "Sambil kamu baca ini, bayangkan aku di sebelahmu: kamu tidak ditentukan oleh rasa takutmu semalam. Kamu ditentukan oleh caramu memilih pulang dan mulai lagi — dan di situlah kamu selalu menang. Dunia boleh berubah, yang ini tetap.",
    "Di pasar malam, habis hujan, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil senyum — dan aku bangga menjadi saksinya.",
    "Catat ini, Bebi: kamu tidak ditentukan oleh satu kesalahan kecil. Kamu ditentukan oleh caramu terus mencoba — dan di situlah kamu selalu menang. Ini berlaku juga pas kamu lagi ngambek — terutama pas lagi ngambek.",
    "Sambil kamu baca ini, bayangkan aku di sebelahmu: kamu tidak ditentukan oleh hari terburukmu. Kamu ditentukan oleh caramu memilih pulang dan mulai lagi — dan di situlah kamu selalu menang. Simpan pesan ini buat dibaca ulang pas kamu butuh.",
    "Di Dago, pas HP hampir habis baterai, ada banyak orang yang menyerah di tengah jalan. Kamu bukan salah satunya. Kamu yang tetap jalan sambil senyum — dan aku bangga menjadi saksinya."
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
  ,
    "🥠 Kue keberuntungan berkata: seseorang dengan inisial F sedang memikirkanmu detik ini juga.",
    "🥠 Kue keberuntungan berkata: jangan kaget kalau hari ini terasa lebih manis dari biasanya.",
    "🥠 Kue keberuntungan berkata: hari ini ada yang diam-diam merencanakan kejutan buatmu.",
    "🥠 Di dalam kue ini ada kertas kecil bertuliskan: \"Yang kamu tunggu tidak selama yang kamu takutkan.\" Simpan baik-baik.",
    "🥠 Di dalam kue ini ada kertas kecil bertuliskan: \"Hari baik dimulai dari senyummu pagi ini.\" Simpan baik-baik.",
    "🥠 Kue keberuntungan berkata: senyummu hari ini akan menyelamatkan hari seseorang — kemungkinan besar hariku.",
    "🥠 Kue keberuntungan berkata: tutu dan kebahagiaan sedang dalam perjalanan ke arahmu.",
    "🥠 Di dalam kue ini ada kertas kecil bertuliskan: \"Seseorang bangga padamu, dan dia akan mengatakannya langsung.\" Simpan baik-baik.",
    "🥠 Di dalam kue ini ada kertas kecil bertuliskan: \"Kamu dicintai lebih dari yang kamu kira.\" Simpan baik-baik.",
    "🥠 Di dalam kue ini ada kertas kecil bertuliskan: \"Peyukan besar sedang menuju ke arahmu.\" Simpan baik-baik.",
    "🥠 Isi kue keberuntunganmu malam ini: angka hoki 23, warna hoki pink pastel, dan satu nasihat: senyum dulu sebelum mulai.",
    "🥠 Kue ini berbunyi: \"minggu ini ada alasan baru buat kamu bangga pada dirimu.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Fortune cookie edisi Bubu: \"Tutu terakhir selalu buat yang paling disayang.\" Kue ini bijak sekali.",
    "🥠 Fortune cookie edisi Bubu: \"Dudu yang baik selalu menyiapkan tutu sebelum Bubu bangun — begitu juga orang yang sayang kamu.\" Kue ini bijak sekali.",
    "🥠 Kue ini berbunyi: \"seseorang sedang belajar memasak makanan favoritmu diam-diam.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Kue ini berbunyi: \"seseorang akan mengucapkan terima kasih yang tulus padamu.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Kue ini berbunyi: \"keputusan kecilmu hari ini akan berbuah besar nanti.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Kue ini berbunyi: \"hari ini cocok buat memulai hal yang lama tertunda.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Fortune cookie edisi Bubu: \"Jangan remehkan manyun — itu tanda ada yang peduli.\" Kue ini bijak sekali.",
    "🥠 Isi kue keberuntunganmu sebelum bobok: angka hoki tak terhingga, warna hoki kuning mentega, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Fortune cookie edisi Bubu: \"Peyukan yang ditunda akan terasa dua kali lebih erat.\" Kue ini bijak sekali.",
    "🥠 Isi kue keberuntunganmu habis mam nanti: angka hoki 100 persen, warna hoki kuning mentega, dan satu nasihat: percaya prosesmu sendiri.",
    "🥠 Fortune cookie edisi Bubu: \"Bubu yang sabar menunggu hujan reda akan melihat pelangi duluan.\" Kue ini bijak sekali.",
    "🥠 Isi kue keberuntunganmu malam ini: angka hoki 23, warna hoki kuning mentega, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Isi kue keberuntunganmu sebelum bobok: angka hoki 23, warna hoki kuning mentega, dan satu nasihat: percaya prosesmu sendiri.",
    "🥠 Kue ini berbunyi: \"seminggu ke depan ada tawa besar menunggumu.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Kue ini berbunyi: \"yang hilang akan diganti dengan yang lebih baik.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Isi kue keberuntunganmu sekarang juga: angka hoki tak terhingga, warna hoki cokelat susu, dan satu nasihat: percaya prosesmu sendiri.",
    "🥠 Isi kue keberuntunganmu pagi ini: angka hoki 100 persen, warna hoki pink pastel, dan satu nasihat: pegang tangan orang tersayangmu.",
    "🥠 Isi kue keberuntunganmu malam ini: angka hoki 23, warna hoki cokelat susu, dan satu nasihat: percaya prosesmu sendiri.",
    "🥠 Isi kue keberuntunganmu sore ini: angka hoki 100 persen, warna hoki cokelat susu, dan satu nasihat: senyum dulu sebelum mulai.",
    "🥠 Kue ini berbunyi: \"malam ini tidurmu akan nyenyak dan mimpimu manis.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Kue ini berbunyi: \"senyummu besok akan jadi penyelamat hari seseorang.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Isi kue keberuntunganmu hari ini: angka hoki 23, warna hoki krem, dan satu nasihat: senyum dulu sebelum mulai.",
    "🥠 Kue ini berbunyi: \"yang kamu semogakan pelan-pelan sedang bergerak ke arahmu.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Isi kue keberuntunganmu pas hujan turun: angka hoki tak terhingga, warna hoki pink pastel, dan satu nasihat: pegang tangan orang tersayangmu.",
    "🥠 Kue ini berbunyi: \"tutu hangat dan peyukan erat ada di masa depan dekatmu.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Isi kue keberuntunganmu pagi ini: angka hoki 100 persen, warna hoki kuning mentega, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Isi kue keberuntunganmu malam ini: angka hoki 100 persen, warna hoki krem, dan satu nasihat: pegang tangan orang tersayangmu.",
    "🥠 Isi kue keberuntunganmu besok pagi: angka hoki tak terhingga, warna hoki pink pastel, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Isi kue keberuntunganmu sebelum bobok: angka hoki tak terhingga, warna hoki krem, dan satu nasihat: percaya prosesmu sendiri.",
    "🥠 Isi kue keberuntunganmu akhir pekan ini: angka hoki tak terhingga, warna hoki cokelat susu, dan satu nasihat: pegang tangan orang tersayangmu.",
    "🥠 Isi kue keberuntunganmu pagi ini: angka hoki 2, warna hoki krem, dan satu nasihat: percaya prosesmu sendiri.",
    "🥠 Isi kue keberuntunganmu nanti malam: angka hoki tak terhingga, warna hoki cokelat susu, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Isi kue keberuntunganmu pas hujan turun: angka hoki 23, warna hoki krem, dan satu nasihat: pegang tangan orang tersayangmu.",
    "🥠 Kue ini berbunyi: \"kamu akan mendengar kabar yang membuatmu senyum lama.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Kue ini berbunyi: \"ada yang menyimpan fotomu sebagai favorit di HP-nya.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Isi kue keberuntunganmu pagi ini: angka hoki 100 persen, warna hoki pink pastel, dan satu nasihat: percaya prosesmu sendiri.",
    "🥠 Isi kue keberuntunganmu sore ini: angka hoki 2, warna hoki pink pastel, dan satu nasihat: percaya prosesmu sendiri.",
    "🥠 Isi kue keberuntunganmu malam ini: angka hoki 2, warna hoki krem, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Isi kue keberuntunganmu habis mam nanti: angka hoki 2, warna hoki cokelat susu, dan satu nasihat: pegang tangan orang tersayangmu.",
    "🥠 Kue ini berbunyi: \"ada keberuntungan kecil berbentuk perhatian dari orang terdekat.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Isi kue keberuntunganmu pas hujan turun: angka hoki tak terhingga, warna hoki krem, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Isi kue keberuntunganmu habis mam nanti: angka hoki 23, warna hoki krem, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Isi kue keberuntunganmu habis mam nanti: angka hoki tak terhingga, warna hoki pink pastel, dan satu nasihat: pegang tangan orang tersayangmu.",
    "🥠 Isi kue keberuntunganmu sebelum bobok: angka hoki 100 persen, warna hoki cokelat susu, dan satu nasihat: percaya prosesmu sendiri.",
    "🥠 Isi kue keberuntunganmu akhir pekan ini: angka hoki 2, warna hoki krem, dan satu nasihat: senyum dulu sebelum mulai.",
    "🥠 Kue ini berbunyi: \"satu pintu yang kamu kira tertutup ternyata cuma belum kamu dorong.\" Di bawahnya ada tulisan kecil: berlaku khusus buat Bebi, tidak bisa dipindahtangankan.",
    "🥠 Isi kue keberuntunganmu sebelum bobok: angka hoki 2, warna hoki pink pastel, dan satu nasihat: pegang tangan orang tersayangmu.",
    "🥠 Isi kue keberuntunganmu sore ini: angka hoki tak terhingga, warna hoki krem, dan satu nasihat: senyum dulu sebelum mulai.",
    "🥠 Isi kue keberuntunganmu sekarang juga: angka hoki 23, warna hoki kuning mentega, dan satu nasihat: pegang tangan orang tersayangmu.",
    "🥠 Isi kue keberuntunganmu sekarang juga: angka hoki 2, warna hoki pink pastel, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Isi kue keberuntunganmu pas hujan turun: angka hoki 23, warna hoki pink pastel, dan satu nasihat: percaya prosesmu sendiri.",
    "🥠 Isi kue keberuntunganmu akhir pekan ini: angka hoki 2, warna hoki cokelat susu, dan satu nasihat: percaya prosesmu sendiri.",
    "🥠 Isi kue keberuntunganmu habis mam nanti: angka hoki 2, warna hoki pink pastel, dan satu nasihat: senyum dulu sebelum mulai.",
    "🥠 Isi kue keberuntunganmu pas hujan turun: angka hoki 23, warna hoki cokelat susu, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Isi kue keberuntunganmu hari ini: angka hoki 100 persen, warna hoki krem, dan satu nasihat: percaya prosesmu sendiri.",
    "🥠 Isi kue keberuntunganmu siang ini: angka hoki 100 persen, warna hoki pink pastel, dan satu nasihat: senyum dulu sebelum mulai.",
    "🥠 Isi kue keberuntunganmu pas hujan turun: angka hoki tak terhingga, warna hoki pink pastel, dan satu nasihat: senyum dulu sebelum mulai.",
    "🥠 Isi kue keberuntunganmu akhir pekan ini: angka hoki 100 persen, warna hoki pink pastel, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Isi kue keberuntunganmu siang ini: angka hoki tak terhingga, warna hoki krem, dan satu nasihat: pegang tangan orang tersayangmu.",
    "🥠 Isi kue keberuntunganmu besok pagi: angka hoki 2, warna hoki kuning mentega, dan satu nasihat: pegang tangan orang tersayangmu.",
    "🥠 Isi kue keberuntunganmu hari ini: angka hoki 100 persen, warna hoki cokelat susu, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Isi kue keberuntunganmu akhir pekan ini: angka hoki 2, warna hoki cokelat susu, dan satu nasihat: mam dulu sebelum mikir berat.",
    "🥠 Isi kue keberuntunganmu akhir pekan ini: angka hoki 2, warna hoki krem, dan satu nasihat: pegang tangan orang tersayangmu."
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
  ,
    "Kalau suatu hari kamu lupa betapa berharganya kamu, aku janji akan mengingatkanmu — pakai pesan panjang sampai kamu ingat lagi.",
    "Aku janji: tiap kamu malu-malu, aku akan jadi Dudu-mu — yang datang tanpa disuruh, membawa peyukan paling erat.",
    "Janji nomor satu: aku akan selalu ngabarin kamu sebelum kamu khawatir.",
    "Aku berjanji akan belanja ke pasar sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai sebelum bobok, tanpa tanggal kedaluwarsa.",
    "Aku janji: tiap kamu ngantuk, aku akan jadi Dudu-mu — yang datang tanpa disuruh, membawa cerita paling lucu.",
    "Aku berjanji akan baca buku berdua sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai hari ini, tanpa tanggal kedaluwarsa.",
    "Aku berjanji akan main hujan-hujanan sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai habis mam nanti, tanpa tanggal kedaluwarsa.",
    "Janji nomor sejuta: aku akan selalu dengerin ceritamu sampai habis.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di rooftop gedung, yang di rooftop gedung — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Janji nomor satu: aku akan selalu nyisain gigitan terakhir buat kamu.",
    "Aku berjanji akan nyari camilan malam sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai besok pagi, tanpa tanggal kedaluwarsa.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di Dago, yang di kafe kecil di pojok jalan — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Aku janji: tiap kamu bahagia, aku akan jadi Dudu-mu — yang datang tanpa disuruh, membawa kesabaran paling panjang.",
    "Aku berjanji akan lipat baju sambil cerita sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai sekarang juga, tanpa tanggal kedaluwarsa.",
    "Aku janji: tiap kamu meleleh, aku akan jadi Dudu-mu — yang datang tanpa disuruh, membawa tutu hangat.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di warung kopi, yang di taman safari mini — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Janji nomor dua: aku akan selalu pulang ke kamu, sejauh apa pun aku pergi.",
    "Aku berjanji akan piknik di taman sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai akhir pekan ini, tanpa tanggal kedaluwarsa.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di rumah makan padang, yang di kebun teh — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di balkon kos, yang di warung bakso langganan kita — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di taman bunga, yang di food court mall — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Aku berjanji akan dengerin lagu lama sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai siang ini, tanpa tanggal kedaluwarsa.",
    "Aku berjanji akan nonton kartun beruang sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai sore ini, tanpa tanggal kedaluwarsa.",
    "Aku berjanji akan masak mie tengah malam sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai pas hujan turun, tanpa tanggal kedaluwarsa.",
    "Aku janji akan selalu merayakan kemenangan kecilmu seperti kemenangan besar — janji ini tidak butuh saksi, tapi Bubu dan Dudu jadi saksinya.",
    "Kalau suatu hari nanti kita sudah tua, aku janji tetap menggodamu seperti sekarang. Rambut boleh berubah, janji ini tidak.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di teras rumah, yang di alun-alun — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Janji kecil akhir pekan ini: aku akan membawakanmu makanan favoritmu tanpa diminta. Kecil-kecil begini yang akan aku tepati besar-besaran.",
    "Aku janji akan selalu menjawab ceritamu dengan perhatian penuh — janji ini tidak butuh saksi, tapi Bubu dan Dudu jadi saksinya.",
    "Janji kecil siang ini: aku akan mengingatkanmu mam tepat waktu. Kecil-kecil begini yang akan aku tepati besar-besaran.",
    "Aku janji akan selalu menjadi orang pertama yang kamu cari pas butuh sandaran — janji ini tidak butuh saksi, tapi Bubu dan Dudu jadi saksinya.",
    "Kalau suatu hari nanti kita sudah tua, aku janji tetap memegang tanganmu pas jalan. Rambut boleh berubah, janji ini tidak.",
    "Aku berjanji akan nonton film sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai pagi ini, tanpa tanggal kedaluwarsa.",
    "Janji kecil habis mam nanti: aku akan menemanimu bobok lewat pesan sampai kamu merem. Kecil-kecil begini yang akan aku tepati besar-besaran.",
    "Aku berjanji akan main game sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai besok pagi, tanpa tanggal kedaluwarsa.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di warung tenda, yang di pinggir pantai — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di Lembang, yang di bukit kecil — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Aku berjanji akan berkebun sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai sekarang juga, tanpa tanggal kedaluwarsa.",
    "Kalau suatu hari nanti kita sudah tua, aku janji tetap membawakanmu tutu hangat. Rambut boleh berubah, janji ini tidak.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di halte bus, yang di angkringan — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Aku berjanji akan main kartu sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai siang ini, tanpa tanggal kedaluwarsa.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di jembatan tua, yang di museum — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Kalau suatu hari kamu lupa betapa berharganya kamu, aku janji akan mengingatkanmu — pakai daftar alasan yang tidak ada habisnya sampai kamu ingat lagi.",
    "Kalau suatu hari nanti kita sudah tua, aku janji tetap memanggilmu Bebi di depan semua orang. Rambut boleh berubah, janji ini tidak.",
    "Janji kecil sore ini: aku akan mengirimimu stiker Bubu tiap kamu sedih. Kecil-kecil begini yang akan aku tepati besar-besaran.",
    "Aku janji akan selalu menyisihkan waktu di hari tersibukku buatmu — janji ini tidak butuh saksi, tapi Bubu dan Dudu jadi saksinya.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di tepi sawah, yang di kebun binatang — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Aku berjanji akan ke pasar malam sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai sore ini, tanpa tanggal kedaluwarsa.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di tepi danau, yang di warung kopi — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di taman bermain, yang di bangku taman — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Janji kecil besok pagi: aku akan menemanimu bobok lewat pesan sampai kamu merem. Kecil-kecil begini yang akan aku tepati besar-besaran.",
    "Aku berjanji akan jalan sore sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai pas hujan turun, tanpa tanggal kedaluwarsa.",
    "Aku berjanji akan nyari camilan malam sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai habis mam nanti, tanpa tanggal kedaluwarsa.",
    "Aku berjanji akan nyiram tanaman sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai nanti malam, tanpa tanggal kedaluwarsa.",
    "Aku berjanji akan gambar bareng sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai habis mam nanti, tanpa tanggal kedaluwarsa.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di dermaga, yang di pasar tradisional — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di kedai kopi, yang di balkon kos — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Aku berjanji akan masak bareng sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai hari ini, tanpa tanggal kedaluwarsa.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di kaki gunung, yang di taman bunga — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di pasar malam, yang di taman kota — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di rumah makan padang, yang di warung bakso langganan kita — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Janji kecil habis mam nanti: aku akan membawakanmu makanan favoritmu tanpa diminta. Kecil-kecil begini yang akan aku tepati besar-besaran.",
    "Aku berjanji akan masak mie tengah malam sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai habis mam nanti, tanpa tanggal kedaluwarsa.",
    "Janjiku sederhana: di semua versi masa depan yang aku bayangkan — yang di Dago, yang di toko buku — selalu ada kamu di sebelahku. Tidak ada versi tanpa kamu.",
    "Aku berjanji akan main hujan-hujanan sama kamu lebih sering, tertawa lebih keras, dan mengeluh lebih sedikit. Berlaku mulai sebelum bobok, tanpa tanggal kedaluwarsa.",
    "Aku berjanji: di versi masa depan mana pun — yang di toko buku atau yang di stasiun — aku akan tetap membawakanmu yang hangat-hangat.",
    "Janji ini aku ucapkan di tengah keramaian pasar malam dan akan aku tepati di semua situasi lain: pulangku selalu ke kamu. Ini berlaku juga pas kamu lagi ngambek — terutama pas lagi ngambek.",
    "Aku berjanji: di versi masa depan mana pun — yang di bioskop atau yang di food court mall — aku akan tetap memilihmu tanpa berpikir dua kali.",
    "Janji ini aku ucapkan di dalam bus yang penuh dan akan aku tepati di semua situasi lain: telingaku selalu tersedia buat ceritamu. Bubu saja mengangguk setuju membaca ini.",
    "Janji ini aku ucapkan di pagi yang buru-buru dan akan aku tepati di semua situasi lain: pulangku selalu ke kamu. Dunia boleh berubah, yang ini tetap.",
    "Janji ini aku ucapkan di dalam bus yang penuh dan akan aku tepati di semua situasi lain: pulangku selalu ke kamu. Anggap saja ini peyukan yang menyamar jadi tulisan.",
    "Janji ini aku ucapkan pas lagu favorit terputar di radio dan akan aku tepati di semua situasi lain: telingaku selalu tersedia buat ceritamu. Efek sampingnya: senyum yang susah hilang.",
    "Aku berjanji: di versi masa depan mana pun — yang di bukit kecil atau yang di teras rumah — aku akan tetap tertawa di leluconmu.",
    "Janji ini aku ucapkan di perjalanan pulang dan akan aku tepati di semua situasi lain: waktuku selalu punya slot khusus buatmu. Berlaku seumur hidup, tidak bisa dikembalikan.",
    "Janji ini aku ucapkan di dalam bus yang penuh dan akan aku tepati di semua situasi lain: waktuku selalu punya slot khusus buatmu. Kalau hari ini kamu lupa, besok aku ingatkan lagi."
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
  ,
    "Kalau habis mam nanti kita ke perpustakaan, kamu mau? Aku sudah siapkan bekalnya — kamu cukup bawa senyummu yang biasa itu.",
    "Kencan versi hemat tapi juara: duduk di Dago, bawa cokelat panas dua, terus ngobrol sampai lupa waktu. Yang mahal bukan tempatnya — yang mahal itu waktumu buat aku.",
    "Satu kencan yang belum pernah kita coba: dengerin lagu lama. Kedengarannya seru, apalagi kalau partner-nya kamu. Semua hal memang jadi seru kalau partner-nya kamu.",
    "Kencan impianku sederhana: kamu, aku, pisang goreng masih hangat, subuh yang sejuk di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Besok kita tiru Bubu dan Dudu ya: jalan sore pegangan tangan. Versi kita: ada waffle dan kamu.",
    "Ide kencan: lipat baju sambil cerita di taman bermain, terus pulangnya mampir beli bakmi. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau nanti malam kita ke jembatan tua, kamu mau? Aku sudah siapkan bekalnya — kamu cukup bawa senyummu yang biasa itu.",
    "Besok kita tiru Bubu dan Dudu ya: rebahan sambil nonton kartun. Versi kita: ada wedang ronde dan kamu.",
    "Ide kencan: karaoke di rumah di balkon kos, terus pulangnya mampir beli pecel lele. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: bersih-bersih rumah di galeri seni, terus pulangnya mampir beli susu jahe. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kencan impianku sederhana: kamu, aku, siomay masih hangat, hujan gerimis di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Kalau sore ini kita ke kebun teh, kamu mau? Aku sudah siapkan playlist-nya — kamu cukup bawa senyummu yang biasa itu.",
    "Besok kita tiru Bubu dan Dudu ya: piknik bawa bekal tutu dan roti. Versi kita: ada ayam bakar dan kamu.",
    "Besok kita tiru Bubu dan Dudu ya: masak bareng terus mam berdua. Versi kita: ada cireng dan kamu.",
    "Ide kencan: jemur kasur di taman bermain, terus pulangnya mampir beli nasi campur. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: dengerin lagu lama di Lembang, terus pulangnya mampir beli gudeg. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kencan impianku sederhana: kamu, aku, iga bakar masih hangat, siang yang terik di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Ide kencan: nonton kartun beruang di tepi sawah, terus pulangnya mampir beli kopi susu. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: masak mie tengah malam di kaki gunung, terus pulangnya mampir beli ketoprak. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: bikin prakarya di tepi danau, terus pulangnya mampir beli es doger. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kencan impianku sederhana: kamu, aku, es kelapa muda masih hangat, berangin sepoi di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Ide kencan: masak bareng di taman kota, terus pulangnya mampir beli martabak telur. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kencan impianku sederhana: kamu, aku, cendol dawet masih hangat, pelangi sore di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Kalau pas hujan turun kita ke halte bus, kamu mau? Aku sudah siapkan kameranya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau malam ini kita ke Dago, kamu mau? Aku sudah siapkan playlist-nya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: sepedaan di kafe kecil di pojok jalan, terus pulangnya mampir beli bubur kacang hijau. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: sepedaan di halte bus, terus pulangnya mampir beli teh tarik. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau sekarang juga kita ke bangku taman, kamu mau? Aku sudah siapkan rutenya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: nyiram tanaman di museum, terus pulangnya mampir beli ayam geprek. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kencan impianku sederhana: kamu, aku, lontong sayur masih hangat, embun pagi di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Kencan impianku sederhana: kamu, aku, kopi susu masih hangat, cerah ceria di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Ide kencan: main kartu di Dago, terus pulangnya mampir beli burger. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: jalan sore di teras rumah, terus pulangnya mampir beli indomie kuah. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau pagi ini kita ke warung tenda, kamu mau? Aku sudah siapkan rutenya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: nyari camilan malam di angkringan, terus pulangnya mampir beli ramen. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kencan impianku sederhana: kamu, aku, salad buah masih hangat, mendung manja di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Kalau sekarang juga kita ke kafe kecil di pojok jalan, kamu mau? Aku sudah siapkan playlist-nya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau hari ini kita ke tepi danau, kamu mau? Aku sudah siapkan rutenya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau besok pagi kita ke pinggir pantai, kamu mau? Aku sudah siapkan kameranya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: piknik di taman di pinggir pantai, terus pulangnya mampir beli siomay. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau sebelum bobok kita ke food court mall, kamu mau? Aku sudah siapkan kameranya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: main hujan-hujanan di rumah makan padang, terus pulangnya mampir beli nasi goreng. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: baca buku berdua di dermaga, terus pulangnya mampir beli lontong sayur. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau akhir pekan ini kita ke angkringan, kamu mau? Aku sudah siapkan playlist-nya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau siang ini kita ke toko buku, kamu mau? Aku sudah siapkan rutenya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: lihat bintang di kedai kopi, terus pulangnya mampir beli martabak manis. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: berkebun di toko buku, terus pulangnya mampir beli bandrek. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kencan impianku sederhana: kamu, aku, kerak telor masih hangat, senja keemasan di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Kencan impianku sederhana: kamu, aku, mie ayam masih hangat, malam berbintang di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Kencan impianku sederhana: kamu, aku, teh tarik masih hangat, kabut tipis di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Kalau siang ini kita ke tepi sawah, kamu mau? Aku sudah siapkan playlist-nya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau hari ini kita ke pasar malam, kamu mau? Aku sudah siapkan kameranya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau sekarang juga kita ke galeri seni, kamu mau? Aku sudah siapkan kameranya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau sebelum bobok kita ke kebun binatang, kamu mau? Aku sudah siapkan bekalnya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: ke pasar malam di Kota Tua, terus pulangnya mampir beli waffle. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau sore ini kita ke Braga, kamu mau? Aku sudah siapkan bekalnya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: karaoke di rumah di taman bermain, terus pulangnya mampir beli susu cokelat hangat. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: main game di taman safari mini, terus pulangnya mampir beli lemon tea. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau siang ini kita ke Lembang, kamu mau? Aku sudah siapkan kameranya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: berkebun di food court mall, terus pulangnya mampir beli ayam bakar. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau akhir pekan ini kita ke rumah makan padang, kamu mau? Aku sudah siapkan bekalnya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau pagi ini kita ke balkon kos, kamu mau? Aku sudah siapkan playlist-nya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau nanti malam kita ke pinggir pantai, kamu mau? Aku sudah siapkan rutenya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: foto-foto di stasiun, terus pulangnya mampir beli cendol dawet. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau hari ini kita ke warung bakso langganan kita, kamu mau? Aku sudah siapkan playlist-nya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau sore ini kita ke taman bunga, kamu mau? Aku sudah siapkan kameranya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau pas hujan turun kita ke bukit kecil, kamu mau? Aku sudah siapkan rutenya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau sekarang juga kita ke kedai kopi, kamu mau? Aku sudah siapkan bekalnya — kamu cukup bawa senyummu yang biasa itu.",
    "Kalau sebelum bobok kita ke kaki gunung, kamu mau? Aku sudah siapkan playlist-nya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: lihat bintang di rumah makan padang, terus pulangnya mampir beli susu segar. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau siang ini kita ke taman kota, kamu mau? Aku sudah siapkan bekalnya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: sepedaan di warung bakso langganan kita, terus pulangnya mampir beli klepon. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau besok pagi kita ke taman safari mini, kamu mau? Aku sudah siapkan bekalnya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: gambar bareng di Braga, terus pulangnya mampir beli batagor. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: main hujan-hujanan di bangku taman, terus pulangnya mampir beli es jeruk. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: masak bareng di bukit kecil, terus pulangnya mampir beli roti bakar cokelat. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: sepedaan di kebun binatang, terus pulangnya mampir beli es campur. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau pas hujan turun kita ke kaki gunung, kamu mau? Aku sudah siapkan bekalnya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: nonton kartun beruang di rumah makan padang, terus pulangnya mampir beli roti bakar cokelat. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: belanja ke pasar di rooftop gedung, terus pulangnya mampir beli es teh manis. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau sebelum bobok kita ke teras rumah, kamu mau? Aku sudah siapkan rutenya — kamu cukup bawa senyummu yang biasa itu.",
    "Ide kencan: belanja ke pasar di warung kopi, terus pulangnya mampir beli iga bakar. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: bikin prakarya di bangku taman, terus pulangnya mampir beli ayam goreng tepung. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: nonton film di pasar tradisional, terus pulangnya mampir beli spaghetti. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kalau sekarang juga kita ke Kota Tua, kamu mau? Aku sudah siapkan playlist-nya — kamu cukup bawa senyummu yang biasa itu.",
    "Kencan versi hemat tapi juara: duduk di warung kopi, bawa susu jahe dua, terus ngobrol sampai lupa waktu. Yang mahal bukan tempatnya — yang mahal itu waktumu buat aku.",
    "Kencan impianku sederhana: kamu, aku, bubur ayam masih hangat, hujan deras di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Satu kencan yang belum pernah kita coba: main hujan-hujanan. Kedengarannya seru, apalagi kalau partner-nya kamu. Semua hal memang jadi seru kalau partner-nya kamu.",
    "Ide kencan: karaoke di rumah di taman kota, terus pulangnya mampir beli wedang ronde. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kencan versi hemat tapi juara: duduk di rooftop gedung, bawa boba susu dua, terus ngobrol sampai lupa waktu. Yang mahal bukan tempatnya — yang mahal itu waktumu buat aku.",
    "Kencan versi hemat tapi juara: duduk di kafe kecil di pojok jalan, bawa wedang ronde dua, terus ngobrol sampai lupa waktu. Yang mahal bukan tempatnya — yang mahal itu waktumu buat aku.",
    "Kencan versi hemat tapi juara: duduk di rumah makan padang, bawa es jeruk dua, terus ngobrol sampai lupa waktu. Yang mahal bukan tempatnya — yang mahal itu waktumu buat aku.",
    "Ide kencan: berkebun di bukit kecil, terus pulangnya mampir beli pizza. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: karaoke di rumah di taman safari mini, terus pulangnya mampir beli bakso. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: nyari camilan malam di museum, terus pulangnya mampir beli susu jahe. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kencan impianku sederhana: kamu, aku, roti bakar cokelat masih hangat, angin sore di luar, dan tidak ada satu pun dari kita yang buru-buru pulang.",
    "Kalau nanti malam kita ke kafe kecil di pojok jalan, kamu mau? Aku sudah siapkan rutenya — kamu cukup bawa senyummu yang biasa itu.",
    "Kencan versi hemat tapi juara: duduk di taman safari mini, bawa susu cokelat dua, terus ngobrol sampai lupa waktu. Yang mahal bukan tempatnya — yang mahal itu waktumu buat aku.",
    "Satu kencan yang belum pernah kita coba: masak bareng. Kedengarannya seru, apalagi kalau partner-nya kamu. Semua hal memang jadi seru kalau partner-nya kamu.",
    "Kencan versi hemat tapi juara: duduk di food court mall, bawa susu segar dua, terus ngobrol sampai lupa waktu. Yang mahal bukan tempatnya — yang mahal itu waktumu buat aku.",
    "Kencan versi hemat tapi juara: duduk di jembatan tua, bawa es teh manis dua, terus ngobrol sampai lupa waktu. Yang mahal bukan tempatnya — yang mahal itu waktumu buat aku.",
    "Kencan versi hemat tapi juara: duduk di galeri seni, bawa es campur dua, terus ngobrol sampai lupa waktu. Yang mahal bukan tempatnya — yang mahal itu waktumu buat aku.",
    "Ide kencan: lipat baju sambil cerita di tepi sawah, terus pulangnya mampir beli kwetiau goreng. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Satu kencan yang belum pernah kita coba: nyari camilan malam. Kedengarannya seru, apalagi kalau partner-nya kamu. Semua hal memang jadi seru kalau partner-nya kamu.",
    "Ide kencan: sepedaan di rumah makan padang, terus pulangnya mampir beli ayam goreng tepung. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Ide kencan: ke pasar malam di kaki gunung, terus pulangnya mampir beli es teler. Kamu yang pilih harinya, aku yang atur sisanya.",
    "Kencan versi hemat tapi juara: duduk di taman kota, bawa es cendol dua, terus ngobrol sampai lupa waktu. Yang mahal bukan tempatnya — yang mahal itu waktumu buat aku.",
    "Kencan versi hemat tapi juara: duduk di warung bakso langganan kita, bawa air kelapa dua, terus ngobrol sampai lupa waktu. Yang mahal bukan tempatnya — yang mahal itu waktumu buat aku.",
    "Satu kencan yang belum pernah kita coba: baca buku berdua. Kedengarannya seru, apalagi kalau partner-nya kamu. Semua hal memang jadi seru kalau partner-nya kamu.",
    "Ide kencan: bikin prakarya di angkringan, terus pulangnya mampir beli indomie kuah. Kamu yang pilih harinya, aku yang atur sisanya."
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
  ,
    "Ngobrol yuk. Ceritakan satu hal kecil yang bikin kamu senyum hari ini. Kalau belum ada, biar pesan ini yang jadi yang pertama.",
    "Topik malam ini: menu serabi terenak versi kamu, dan kenapa kita harus mencobanya berdua malam ini. Aku dengerin sambil catat, serius ini.",
    "Ceritakan mimpimu semalam, Bebi. Kalau aku tidak muncul di dalamnya, malam ini aku pesan tempat — aku akan datang lagi, lengkap dengan bunga buat kamu.",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari spaghetti. Jawabanku: senyummu, tawamu, dan kamu pas lagi nangis kecil. Giliranmu.",
    "Pertanyaan serius pas hujan turun: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — teh tarik, gudeg, atau peyukan dulu baru yang lain menyusul?",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari ayam goreng tepung. Jawabanku: senyummu, tawamu, dan kamu pas lagi pede. Giliranmu.",
    "Pertanyaan serius sekarang juga: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — lemon tea, es campur, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius pagi ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — air kelapa, roti bakar cokelat, atau peyukan dulu baru yang lain menyusul?",
    "Kalau kita bisa teleport ke teras rumah sekarang juga, hal pertama yang kamu mau lakukan apa? Aku duluan: pegang tanganmu, terus pura-pura tidak kaget.",
    "Pertanyaan serius malam ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — jus alpukat, pizza, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius sebelum bobok: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — kopi susu, ayam goreng tepung, atau peyukan dulu baru yang lain menyusul?",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari bubur kacang hijau. Jawabanku: senyummu, tawamu, dan kamu pas lagi jahil. Giliranmu.",
    "Pertanyaan serius siang ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es teh manis, bubur kacang hijau, atau peyukan dulu baru yang lain menyusul?",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari roti bakar cokelat. Jawabanku: senyummu, tawamu, dan kamu pas lagi manyun. Giliranmu.",
    "Pertanyaan serius hari ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — cokelat panas, nasi padang, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius sore ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — matcha latte, martabak telur, atau peyukan dulu baru yang lain menyusul?",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari es kelapa muda. Jawabanku: senyummu, tawamu, dan kamu pas lagi malu-malu. Giliranmu.",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari pecel lele. Jawabanku: senyummu, tawamu, dan kamu pas lagi ketawa ngakak. Giliranmu.",
    "Pertanyaan serius habis mam nanti: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es cendol, tahu gejrot, atau peyukan dulu baru yang lain menyusul?",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari cendol dawet. Jawabanku: senyummu, tawamu, dan kamu pas lagi senyum scrunch. Giliranmu.",
    "Pertanyaan serius akhir pekan ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — susu cokelat, sate kambing, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius besok pagi: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es teler, lontong sayur, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius hari ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es kelapa muda, soto ayam, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius siang ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — susu segar, pecel lele, atau peyukan dulu baru yang lain menyusul?",
    "Kalau Bubu dan Dudu buka kedai, menurutmu mereka jualan apa? Aku tebak: tutu dan peyukan. Kalau kita yang buka kedai, aku mau jualan nasi uduk — kamu kasirnya, biar semua pembeli pulang dengan senyum.",
    "Main sebutkan ya: sebutkan satu tempat yang mau kamu datangi bersamaku tahun ini, satu makanan yang mau kamu coba, dan satu hal yang mau kamu capai. Aku catat semuanya — ini daftar resmi kita sekarang.",
    "Topik malam ini: menu nasi liwet terenak versi kamu, dan kenapa kita harus mencobanya berdua habis mam nanti. Aku dengerin sambil catat, serius ini.",
    "Pertanyaan serius malam ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es jeruk, es campur, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan hari ini: kalau kamu bisa punya satu kekuatan super khusus buat kita, kamu pilih memanggil tutu dari mana saja? Aku pilih yang kedua, jelas.",
    "Topik malam ini: menu kwetiau goreng terenak versi kamu, dan kenapa kita harus mencobanya berdua besok pagi. Aku dengerin sambil catat, serius ini.",
    "Ceritakan satu hal yang lagi kamu pikirkan belakangan ini — yang serius boleh, yang receh juga boleh. Aku pendengar bersertifikat khusus buat kamu, tanpa batas waktu.",
    "Topik malam ini: menu bubur kacang hijau terenak versi kamu, dan kenapa kita harus mencobanya berdua sore ini. Aku dengerin sambil catat, serius ini.",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari donat gula. Jawabanku: senyummu, tawamu, dan kamu pas lagi jahil. Giliranmu.",
    "Pertanyaan serius besok pagi: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es teh manis, jus alpukat, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan hari ini: kalau kamu bisa punya satu kekuatan super khusus buat kita, kamu pilih menghentikan waktu pas lagi peyuk? Aku pilih yang kedua, jelas.",
    "Topik malam ini: menu ayam goreng tepung terenak versi kamu, dan kenapa kita harus mencobanya berdua hari ini. Aku dengerin sambil catat, serius ini.",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari es campur. Jawabanku: senyummu, tawamu, dan kamu pas lagi manja. Giliranmu.",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari mie goreng jawa. Jawabanku: senyummu, tawamu, dan kamu pas lagi manja. Giliranmu.",
    "Pertanyaan hari ini: kalau kamu bisa punya satu kekuatan super khusus buat kita, kamu pilih membaca pikiranku? Aku pilih yang kedua, jelas.",
    "Pertanyaan serius habis mam nanti: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — susu cokelat, batagor, atau peyukan dulu baru yang lain menyusul?",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari nasi padang. Jawabanku: senyummu, tawamu, dan kamu pas lagi galau kecil. Giliranmu.",
    "Pertanyaan serius malam ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — teh tarik, pempek, atau peyukan dulu baru yang lain menyusul?",
    "Topik malam ini: menu es kelapa muda terenak versi kamu, dan kenapa kita harus mencobanya berdua pas hujan turun. Aku dengerin sambil catat, serius ini.",
    "Kalau Bubu dan Dudu buka kedai, menurutmu mereka jualan apa? Aku tebak: tutu dan peyukan. Kalau kita yang buka kedai, aku mau jualan mie goreng jawa — kamu kasirnya, biar semua pembeli pulang dengan senyum.",
    "Pertanyaan serius pas hujan turun: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — susu cokelat, martabak manis, atau peyukan dulu baru yang lain menyusul?",
    "Topik malam ini: menu donat gula terenak versi kamu, dan kenapa kita harus mencobanya berdua pas hujan turun. Aku dengerin sambil catat, serius ini.",
    "Pertanyaan serius sekarang juga: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — kopi susu, jus alpukat, atau peyukan dulu baru yang lain menyusul?",
    "Topik malam ini: menu nasi padang terenak versi kamu, dan kenapa kita harus mencobanya berdua sebelum bobok. Aku dengerin sambil catat, serius ini.",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari mie ayam. Jawabanku: senyummu, tawamu, dan kamu pas lagi manyun. Giliranmu.",
    "Pertanyaan serius habis mam nanti: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es campur, nasi uduk, atau peyukan dulu baru yang lain menyusul?",
    "Kalau kita bisa teleport ke kafe kecil di pojok jalan sekarang juga, hal pertama yang kamu mau lakukan apa? Aku duluan: pegang tanganmu, terus pura-pura tidak kaget.",
    "Pertanyaan hari ini: kalau kamu bisa punya satu kekuatan super khusus buat kita, kamu pilih teleport ke tempat mam enak? Aku pilih yang kedua, jelas.",
    "Pertanyaan serius sebelum bobok: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — lemon tea, susu segar, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius akhir pekan ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — air kelapa, sate padang, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius nanti malam: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — air kelapa, sate kambing, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius sore ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es cendol, kue cubit, atau peyukan dulu baru yang lain menyusul?",
    "Kalau kita bisa teleport ke warung bakso langganan kita sekarang juga, hal pertama yang kamu mau lakukan apa? Aku duluan: pegang tanganmu, terus pura-pura tidak kaget.",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari sop iga. Jawabanku: senyummu, tawamu, dan kamu pas lagi ngambek. Giliranmu.",
    "Pertanyaan serius besok pagi: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — susu cokelat, iga bakar, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius nanti malam: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — wedang ronde, ramen, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius habis mam nanti: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — matcha latte, cokelat panas, atau peyukan dulu baru yang lain menyusul?",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari nasi goreng. Jawabanku: senyummu, tawamu, dan kamu pas lagi meleleh. Giliranmu.",
    "Pertanyaan serius sekarang juga: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es jeruk, nasi uduk, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius pagi ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — teh tarik, sate kambing, atau peyukan dulu baru yang lain menyusul?",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari susu cokelat hangat. Jawabanku: senyummu, tawamu, dan kamu pas lagi bahagia. Giliranmu.",
    "Pertanyaan serius sebelum bobok: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — air kelapa, es kelapa muda, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius hari ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — susu segar, nasi goreng, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius hari ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es campur, ayam goreng tepung, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius malam ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — matcha latte, kolak pisang, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius malam ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — cokelat panas, ayam bakar, atau peyukan dulu baru yang lain menyusul?",
    "Kalau kita bisa teleport ke food court mall sekarang juga, hal pertama yang kamu mau lakukan apa? Aku duluan: pegang tanganmu, terus pura-pura tidak kaget.",
    "Pertanyaan serius pagi ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — wedang ronde, siomay, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius akhir pekan ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es teler, teh tarik, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius akhir pekan ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — wedang ronde, indomie kuah, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius akhir pekan ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — jus mangga, mie goreng jawa, atau peyukan dulu baru yang lain menyusul?",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari smoothies stroberi. Jawabanku: senyummu, tawamu, dan kamu pas lagi tenang. Giliranmu.",
    "Pertanyaan serius siang ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es cendol, puding cokelat, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius besok pagi: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — bandrek, gudeg, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius habis mam nanti: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es kelapa muda, pecel lele, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius pagi ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — air kelapa, ayam betutu, atau peyukan dulu baru yang lain menyusul?",
    "Kuis cepat: sebutkan tiga hal yang lebih manis dari asinan. Jawabanku: senyummu, tawamu, dan kamu pas lagi serius. Giliranmu.",
    "Topik malam ini: menu roti bakar cokelat terenak versi kamu, dan kenapa kita harus mencobanya berdua akhir pekan ini. Aku dengerin sambil catat, serius ini.",
    "Pertanyaan serius besok pagi: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — susu segar, ketoprak, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius siang ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — jus alpukat, bubur kacang hijau, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius sebelum bobok: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es jeruk, lontong sayur, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius sekarang juga: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — boba susu, onde-onde, atau peyukan dulu baru yang lain menyusul?",
    "Topik malam ini: menu lemon tea terenak versi kamu, dan kenapa kita harus mencobanya berdua akhir pekan ini. Aku dengerin sambil catat, serius ini.",
    "Kalau kita bisa teleport ke taman safari mini sekarang juga, hal pertama yang kamu mau lakukan apa? Aku duluan: pegang tanganmu, terus pura-pura tidak kaget.",
    "Pertanyaan serius sore ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — wedang ronde, salad buah, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius besok pagi: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — teh tarik, mie ayam, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius hari ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — matcha latte, seblak, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius pas hujan turun: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es jeruk, ayam geprek, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius pas hujan turun: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es kelapa muda, es teh manis, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius pagi ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — es jeruk, pecel lele, atau peyukan dulu baru yang lain menyusul?",
    "Pertanyaan serius pagi ini: kalau kamu jadi Bubu, kamu mau Dudu membawakan apa — boba susu, puding cokelat, atau peyukan dulu baru yang lain menyusul?"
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
  ,
    "Pesan dalam botol ini ditulis di hari siang yang terik: kalau kamu membacanya sambil tersenyum, berarti pesannya sampai ke orang yang benar. Halo, Bebi.",
    "Di dalam botol ini tidak ada peta harta karun — karena harta karunnya sudah ketemu duluan: kamu. Botol ini cuma surat pengantar resminya.",
    "Kalau botol ini sampai ke kamu pas kamu lagi manja, anggap saja ini peyukan yang dikirim lewat laut. Peluk baliknya boleh dikirim kapan saja.",
    "Botol ini menempuh perjalanan jauh melewati hujan cuma buat bilang: kamu dicintai, hari ini dan setiap hari setelahnya.",
    "Siapa pun yang menemukan botol ini, tolong sampaikan ke Bebi: ada orang yang sayangnya ke dia sebesar semua stiker Bubu Dudu di dunia. Terima kasih.",
    "Siapa pun yang menemukan botol ini, tolong sampaikan ke Bebi: ada orang yang sayangnya ke dia sebesar antrean di warung bakso pas jam makan siang. Terima kasih.",
    "Di dalam botol ini ada daftar: senyum kecil pas bangun tidur, dan tatapan fokusmu pas membaca. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Botol ini berangkat dari taman safari mini dan berlayar melewati malam-malam yang panjang cuma buat menyampaikan satu kalimat: Bebi, kamu sangat dicintai.",
    "Di dalam botol ini ada daftar: manyun tiga detikmu, dan kedipan pelanmu pas ngantuk. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Pesan botol darurat: siapa pun yang membaca ini dan namanya Bebi, harap segera senyum. Ini instruksi resmi dari pengirimnya.",
    "Botol ini berangkat dari Lembang dan berlayar melewati tiga musim rindu cuma buat menyampaikan satu kalimat: Bebi, kamu sangat dicintai.",
    "Pesan botol darurat: siapa pun yang membaca ini dan namanya Bebi, harap segera kirim kabar ke orang yang menulis ini. Ini instruksi resmi dari pengirimnya.",
    "Surat botol ini ditulis oleh Dudu versi manusia. Isinya pendek karena kertasnya kecil: \"Pulanglah ke peyukan. Di sana selalu menang.\" Sisanya akan dia sampaikan langsung pas ketemu.",
    "Siapa pun yang menemukan botol ini, tolong sampaikan ke Bebi: ada orang yang sayangnya ke dia sebesar langit. Terima kasih.",
    "Botol ini berangkat dari balkon kos dan berlayar melewati tujuh hujan cuma buat menyampaikan satu kalimat: Bebi, kamu sangat dicintai.",
    "Kalau kamu menemukan botol ini di dalam bus yang penuh, itu bukan kebetulan — alam semesta memang mengatur agar pesan ini sampai pas kamu membutuhkannya: kamu hebat, dan ada yang bangga padamu dari jauh.",
    "Botol ini berangkat dari taman bunga dan berlayar melewati seribu ombak kecil cuma buat menyampaikan satu kalimat: Bebi, kamu sangat dicintai.",
    "Kalau kamu menemukan botol ini pas menunggu hujan reda, itu bukan kebetulan — alam semesta memang mengatur agar pesan ini sampai pas kamu membutuhkannya: kamu hebat, dan ada yang bangga padamu dari jauh.",
    "Di dalam botol ini ada daftar: caramu memilih stiker sebelum kirim chat, dan tawa pendekmu pas dengar hal lucu. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: tatapan fokusmu pas membaca, dan caramu bilang maaci. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Kalau kamu menemukan botol ini pas buka kulkas tengah malam, itu bukan kebetulan — alam semesta memang mengatur agar pesan ini sampai pas kamu membutuhkannya: kamu hebat, dan ada yang bangga padamu dari jauh.",
    "Kalau kamu menemukan botol ini di bangku taman sore hari, itu bukan kebetulan — alam semesta memang mengatur agar pesan ini sampai pas kamu membutuhkannya: kamu hebat, dan ada yang bangga padamu dari jauh.",
    "Kalau kamu menemukan botol ini pas nunggu makanan datang, itu bukan kebetulan — alam semesta memang mengatur agar pesan ini sampai pas kamu membutuhkannya: kamu hebat, dan ada yang bangga padamu dari jauh.",
    "Botol ini berangkat dari jembatan tua dan berlayar melewati malam-malam yang panjang cuma buat menyampaikan satu kalimat: Bebi, kamu sangat dicintai.",
    "Di dalam botol ini ada daftar: senyum kecil pas bangun tidur, dan gaya jalan cepatmu pas lagi semangat. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: bisikanmu pas cerita rahasia, dan tatapan fokusmu pas membaca. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: caramu melipat lengan baju, dan suara langkahmu di rumah. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: cara kamu bilang 'sudah mam', dan tawa pendekmu pas dengar hal lucu. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Kalau kamu menemukan botol ini pas lagu favorit terputar di radio, itu bukan kebetulan — alam semesta memang mengatur agar pesan ini sampai pas kamu membutuhkannya: kamu hebat, dan ada yang bangga padamu dari jauh.",
    "Botol ini berangkat dari kafe kecil di pojok jalan dan berlayar melewati tujuh hujan cuma buat menyampaikan satu kalimat: Bebi, kamu sangat dicintai.",
    "Botol ini berangkat dari rumah makan padang dan berlayar melewati tujuh hujan cuma buat menyampaikan satu kalimat: Bebi, kamu sangat dicintai.",
    "Di dalam botol ini ada daftar: caramu menepuk bahu orang yang sedih, dan tawa pendekmu pas dengar hal lucu. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: suara humming-mu pas lagi santai, dan tawa pendekmu pas dengar hal lucu. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: cara kamu bilang 'sudah mam', dan manyun tiga detikmu. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Botol ini berangkat dari food court mall dan berlayar melewati seribu ombak kecil cuma buat menyampaikan satu kalimat: Bebi, kamu sangat dicintai.",
    "Di dalam botol ini ada daftar: tatapan fokusmu pas membaca, dan caramu memilih stiker sebelum kirim chat. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: gaya jalan cepatmu pas lagi semangat, dan bisikanmu pas cerita rahasia. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: bisikanmu pas cerita rahasia, dan caramu memilih stiker sebelum kirim chat. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: caramu merapikan rambut, dan senyum kecil pas bangun tidur. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: caramu memegang gelas dengan dua tangan, dan caramu menyimpan camilan buat nanti. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: bisikanmu pas cerita rahasia, dan manyun tiga detikmu. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: tatapan fokusmu pas membaca, dan manyun tiga detikmu. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: tatapan fokusmu pas membaca, dan caramu memegang gelas dengan dua tangan. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: caramu mengerutkan hidung pas tertawa, dan caramu memegang gelas dengan dua tangan. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: gaya jalan cepatmu pas lagi semangat, dan caramu memilih stiker sebelum kirim chat. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Kalau kamu menemukan botol ini pas HP hampir habis baterai, itu bukan kebetulan — alam semesta memang mengatur agar pesan ini sampai pas kamu membutuhkannya: kamu hebat, dan ada yang bangga padamu dari jauh.",
    "Di dalam botol ini ada daftar: manyun tiga detikmu, dan caramu menyimpan camilan buat nanti. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: caramu merapikan rambut, dan caramu bilang 'bentar ya'. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: anggukanmu pas setuju, dan caramu memegang gelas dengan dua tangan. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: anggukanmu pas setuju, dan manyun tiga detikmu. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: caramu bilang 'bentar ya', dan suara humming-mu pas lagi santai. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Pesan dalam botol ini ditulis di hari cerah setelah hujan: kalau kamu membacanya sambil tersenyum, berarti pesannya sampai ke orang yang benar. Halo, Bebi.",
    "Botol ini berangkat dari rumah makan padang dan berlayar melewati seribu ombak kecil cuma buat menyampaikan satu kalimat: Bebi, kamu sangat dicintai.",
    "Di dalam botol ini ada daftar: caramu memilih stiker sebelum kirim chat, dan caramu bilang maaci. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: kedipan pelanmu pas ngantuk, dan caramu menepuk bahu orang yang sedih. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: caramu bilang maaci, dan bisikanmu pas cerita rahasia. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: suara humming-mu pas lagi santai, dan anggukanmu pas setuju. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: caramu menyimpan camilan buat nanti, dan suara langkahmu di rumah. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: caramu memegang gelas dengan dua tangan, dan kedipan pelanmu pas ngantuk. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: caramu mengerutkan hidung pas tertawa, dan tawa pendekmu pas dengar hal lucu. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: kedipan pelanmu pas ngantuk, dan tatapan fokusmu pas membaca. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: caramu memegang gelas dengan dua tangan, dan bisikanmu pas cerita rahasia. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: suara langkahmu di rumah, dan caramu memegang gelas dengan dua tangan. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: bisikanmu pas cerita rahasia, dan tawa pendekmu pas dengar hal lucu. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: kedipan pelanmu pas ngantuk, dan caramu melipat lengan baju. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: caramu bilang maaci, dan suara langkahmu di rumah. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: kedipan pelanmu pas ngantuk, dan caramu memilih stiker sebelum kirim chat. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: tawa pendekmu pas dengar hal lucu, dan gaya jalan cepatmu pas lagi semangat. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: kedipan pelanmu pas ngantuk, dan bisikanmu pas cerita rahasia. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: kedipan pelanmu pas ngantuk, dan caramu bilang 'bentar ya'. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: manyun tiga detikmu, dan caramu menepuk bahu orang yang sedih. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Botol ini berangkat dari food court mall dan berlayar melewati tujuh hujan cuma buat menyampaikan satu kalimat: Bebi, kamu sangat dicintai.",
    "Di dalam botol ini ada daftar: gaya jalan cepatmu pas lagi semangat, dan caramu memegang gelas dengan dua tangan. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: tawa pendekmu pas dengar hal lucu, dan anggukanmu pas setuju. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup.",
    "Di dalam botol ini ada daftar: suara humming-mu pas lagi santai, dan bisikanmu pas cerita rahasia. Itu baru dua dari sejuta alasan kenapa pengirim botol ini sayang padamu. Sisanya dikirim bertahap, seumur hidup."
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
  ,
    "Pintu ini khusus: di belakangnya ada Bubu dan Dudu yang lagi rebutan selimut — pemanasan sebelum kita melakukannya versi nyata.",
    "Selamat, kamu membuka pintu yang benar. Hadiahnya: Dudu versi manusia (aku) yang siap nemenin kamu jalan malam ini.",
    "Di balik pintu ini: satu peyukan ukuran jumbo, berlaku selamanya, tidak bisa ditukar dengan apa pun karena memang tidak ada yang setara.",
    "Di balik pintu ini ada cermin. Lihat baik-baik: itu orang favoritku di seluruh dunia, lagi baca tulisan ini. Halo, cantik.",
    "Pintu ini menyimpan daftar panjang alasan kamu hebat — semuanya atas nama Bebi, bisa diambil kapan saja.",
    "Selamat, kamu membuka pintu yang benar. Hadiahnya: Dudu versi manusia (aku) yang siap meyuk kamu sampai kamu bosan hari ini.",
    "Pintu ini menyimpan tiket kencan ke tempat favoritmu — semuanya atas nama Bebi, bisa diambil kapan saja.",
    "Selamat, kamu membuka pintu yang benar. Hadiahnya: Dudu versi manusia (aku) yang siap dengerin ceritamu akhir pekan ini.",
    "Pintu ini menyimpan satu hari tanpa beban pikiran — semuanya atas nama Bebi, bisa diambil kapan saja.",
    "Selamat, kamu membuka pintu yang benar. Hadiahnya: Dudu versi manusia (aku) yang siap masakin kamu habis mam nanti.",
    "Pintu ini khusus: di belakangnya ada Bubu dan Dudu yang lagi tidur siang berdempetan — pemanasan sebelum kita melakukannya versi nyata.",
    "Pintu ini dijaga Bubu dan Dudu. Kata mereka, yang boleh lewat cuma orang paling penyayang sedunia. Selamat, kamu satu-satunya yang punya aksesnya.",
    "Pintu ini tidak pakai kunci — karena yang di dalamnya memang tidak pernah ditutup buatmu: waktuku. Masuk kapan saja, tidak usah ketuk.",
    "Di balik pintu ini ada satu hari libur tanpa rasa bersalah. Ambil semuanya, memang disiapkan buatmu.",
    "Selamat datang di pintu nomor pe yuk: di dalamnya ada aku, lagi masak sesuatu buatmu.",
    "Selamat, kamu membuka pintu yang benar. Hadiahnya: Dudu versi manusia (aku) yang siap masakin kamu besok pagi.",
    "Pintu ini menyimpan satu porsi kebahagiaan — semuanya atas nama Bebi, bisa diambil kapan saja.",
    "Selamat datang di pintu nomor pe yuk: di dalamnya ada aku, lagi nyiapin kejutan kecil.",
    "Di balik pintu ini ada satu kabar baik yang sudah lama kamu tunggu. Ambil semuanya, memang disiapkan buatmu.",
    "Di balik pintu ini ada satu peyukan yang tidak pakai hitungan. Ambil semuanya, memang disiapkan buatmu.",
    "Di balik pintu ini ada satu sore tanpa agenda selain tertawa. Ambil semuanya, memang disiapkan buatmu.",
    "Di balik pintu ini ada sepiring makanan favoritmu yang masih hangat. Ambil semuanya, memang disiapkan buatmu.",
    "Selamat datang di pintu nomor 23: di dalamnya ada aku, lagi latihan bilang sayang tanpa grogi.",
    "Selamat datang di pintu nomor 23: di dalamnya ada aku, lagi nunggu kamu sambil senyum-senyum.",
    "Di balik pintu ini tidak ada monster — yang ada cuma satu porsi makanan favoritmu dan aku yang menunggunya sambil latihan pidato sambutan.",
    "Di balik pintu ini tidak ada monster — yang ada cuma satu peyukan raksasa dan aku yang menunggunya sambil senyum-senyum.",
    "Pintu ini terbuka di pasar malam versi imajinasi: di dalamnya ada meja penuh makanan favoritmu — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Selamat datang. Pintu nomor tiga ini menyimpan rahasia: caramu mengerutkan hidung pas tertawa adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Selamat datang. Pintu nomor pe yuk ini menyimpan rahasia: caramu bilang maaci adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Di balik pintu ini tidak ada monster — yang ada cuma satu kabar baik dan aku yang menunggunya sambil nyiapin minuman hangat.",
    "Di balik pintu ini tidak ada monster — yang ada cuma satu kabar baik dan aku yang menunggunya sambil pegang bunga kertas.",
    "Selamat datang. Pintu nomor pe yuk ini menyimpan rahasia: caramu memilih stiker sebelum kirim chat adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Di balik pintu ini tidak ada monster — yang ada cuma satu porsi makanan favoritmu dan aku yang menunggunya sambil nyiapin minuman hangat.",
    "Pintu ini terbuka di rumah makan padang versi imajinasi: di dalamnya ada Bubu dan Dudu lagi piknik kecil — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Selamat datang. Pintu nomor tujuh ini menyimpan rahasia: caramu bilang 'bentar ya' adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Pintu ini terbuka di alun-alun versi imajinasi: di dalamnya ada sofa empuk dan selimut hangat — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Di balik pintu ini tidak ada monster — yang ada cuma satu hari libur dari semua beban dan aku yang menunggunya sambil senyum-senyum.",
    "Selamat datang. Pintu nomor dua puluh tiga ini menyimpan rahasia: caramu memegang gelas dengan dua tangan adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Selamat datang. Pintu nomor kangen ini menyimpan rahasia: tatapan fokusmu pas membaca adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Selamat datang. Pintu nomor tujuh ini menyimpan rahasia: caramu menepuk bahu orang yang sedih adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Selamat datang. Pintu nomor kangen ini menyimpan rahasia: caramu melipat lengan baju adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Pintu ini terbuka di warung bakso langganan kita versi imajinasi: di dalamnya ada kita lagi tertawa — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Pintu ini terbuka di pasar tradisional versi imajinasi: di dalamnya ada kita lagi tertawa — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Di balik pintu ini tidak ada monster — yang ada cuma satu kabar baik dan aku yang menunggunya sambil latihan pidato sambutan.",
    "Selamat datang. Pintu nomor dua puluh tiga ini menyimpan rahasia: suara humming-mu pas lagi santai adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Selamat datang. Pintu nomor tujuh ini menyimpan rahasia: gaya jalan cepatmu pas lagi semangat adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Selamat datang. Pintu nomor dua puluh tiga ini menyimpan rahasia: senyum kecil pas bangun tidur adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Pintu ini terbuka di kafe kecil di pojok jalan versi imajinasi: di dalamnya ada meja penuh makanan favoritmu — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Selamat datang. Pintu nomor pe yuk ini menyimpan rahasia: bisikanmu pas cerita rahasia adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Selamat datang. Pintu nomor kangen ini menyimpan rahasia: kedipan pelanmu pas ngantuk adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Pintu ini terbuka di warung kopi versi imajinasi: di dalamnya ada Bubu dan Dudu lagi piknik kecil — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Selamat datang. Pintu nomor dua puluh tiga ini menyimpan rahasia: cara kamu bilang 'sudah mam' adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Pintu ini terbuka di taman safari mini versi imajinasi: di dalamnya ada kita lagi tertawa — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Selamat datang. Pintu nomor tujuh ini menyimpan rahasia: anggukanmu pas setuju adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Pintu ini terbuka di kafe kecil di pojok jalan versi imajinasi: di dalamnya ada kita lagi tertawa — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Selamat datang. Pintu nomor pe yuk ini menyimpan rahasia: suara langkahmu di rumah adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Selamat datang. Pintu nomor kangen ini menyimpan rahasia: caramu menyimpan camilan buat nanti adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Selamat datang. Pintu nomor tiga ini menyimpan rahasia: manyun tiga detikmu adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Di balik pintu ini tidak ada monster — yang ada cuma satu porsi makanan favoritmu dan aku yang menunggunya sambil pegang bunga kertas.",
    "Selamat datang. Pintu nomor tujuh ini menyimpan rahasia: tawa pendekmu pas dengar hal lucu adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Pintu ini terbuka di kafe kecil di pojok jalan versi imajinasi: di dalamnya ada sofa empuk dan selimut hangat — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Pintu ini terbuka di food court mall versi imajinasi: di dalamnya ada Bubu dan Dudu lagi piknik kecil — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Selamat datang. Pintu nomor tiga ini menyimpan rahasia: caramu merapikan rambut adalah salah satu hal yang membuatku jatuh cinta lagi hari ini. Masih banyak pintu, masih banyak alasan.",
    "Pintu ini terbuka di food court mall versi imajinasi: di dalamnya ada kita lagi tertawa — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Pintu ini terbuka di taman safari mini versi imajinasi: di dalamnya ada meja penuh makanan favoritmu — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Pintu ini terbuka di warung bakso langganan kita versi imajinasi: di dalamnya ada meja penuh makanan favoritmu — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Pintu ini terbuka di food court mall versi imajinasi: di dalamnya ada meja penuh makanan favoritmu — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Pintu ini terbuka di taman safari mini versi imajinasi: di dalamnya ada Bubu dan Dudu lagi piknik kecil — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Pintu ini terbuka di rumah makan padang versi imajinasi: di dalamnya ada kita lagi tertawa — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Pintu ini terbuka di rumah makan padang versi imajinasi: di dalamnya ada meja penuh makanan favoritmu — masuk saja, tempat ini dibangun khusus dari hal-hal yang membuatmu bahagia.",
    "Pintu terakhir hari ini isinya sederhana: satu kursi kosong di sebelahku, satu es teler masih hangat, dan satu orang yang selalu menunggu kamu duduk. Masuk ya, Bebi — tempat ini tidak lengkap tanpamu.",
    "Di balik pintu ini ada papan tulis kecil bertuliskan: \"Bebi hebat hari ini.\" Papan itu diganti setiap hari, penulisnya tetap sama.",
    "Di balik pintu ini ada papan tulis kecil bertuliskan: \"Kamu dicintai — tidak perlu bukti tambahan.\" Papan itu diganti setiap hari, penulisnya tetap sama.",
    "Di balik pintu ini ada papan tulis kecil bertuliskan: \"Peyuk gratis, ambil sepuasnya.\" Papan itu diganti setiap hari, penulisnya tetap sama."
  ],
  namaPanggilan: [
    "Mi Amor", "Sayangku", "Cintaku", "Bubu", "Cantikku", "Manisku", "Kesayanganku",
    "Bintangku", "Matahariku", "Rumahku", "Duniaku", "Juaraku", "Semangatku", "Neng Geulis"
  ,
    "Mulai hari ini kamu resmi kupanggil \"Duta Senyum\" — gelar kehormatan, tidak bisa diganggu gugat.",
    "Kalau Bubu punya Dudu, kamu punya aku. Jadi panggilan resmimu bertambah satu: \"Pemilik Hati Ini\". Sah dan mengikat.",
    "Di kontak HP-ku namamu tetap spesial. Di hatiku namamu lebih spesial lagi: \"Favorit Selamanya\". Tidak ada kontak lain yang bisa menggeser.",
    "Di daftar kontak hatiku, namamu tersimpan sebagai \"Kapten Bobok\" — lengkap dengan foto favorit dan nada dering khusus yang bunyinya seperti detak jantungku pas kamu dekat.",
    "Kalau Dudu memanggil Bubu dengan nada khusus yang cuma buat Bubu, aku memanggilmu \"Putri Manyun\" — nada khususnya cuma kamu yang hafal.",
    "Gelar barumu per besok pagi: \"Ratu Manyun\". Gelar ini dilengkapi hak istimewa: boleh ngambek maksimal tiga menit.",
    "Kalau Bubu punya Dudu, kamu punya aku. Jadi panggilan resmimu bertambah satu: \"Tuan Putri Peyuk\". Sah dan mengikat.",
    "Gelar barumu per besok pagi: \"Pemilik Senyum Braga\". Gelar ini dilengkapi hak istimewa: boleh minta tutu tanpa antre.",
    "Gelar barumu per hari ini: \"Putri Manyun\". Gelar ini dilengkapi hak istimewa: boleh ngambek maksimal tiga menit.",
    "Gelar barumu per sekarang juga: \"Mayor Manis\". Gelar ini dilengkapi hak istimewa: boleh ngambek maksimal tiga menit.",
    "Kalau Bubu punya Dudu, kamu punya aku. Jadi panggilan resmimu bertambah satu: \"Nona Paling Manis\". Sah dan mengikat.",
    "Kalau Dudu memanggil Bubu dengan suara paling lembutnya, aku memanggilmu \"Nona Tutu\" — nada khususnya cuma kamu yang hafal.",
    "Gelar barumu per sekarang juga: \"Duta Senyum\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Gelar barumu per sore ini: \"Bos Tutu\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Gelar barumu per besok pagi: \"Bos Kecil\". Gelar ini dilengkapi hak istimewa: boleh minta tutu tanpa antre.",
    "Gelar barumu per habis mam nanti: \"Duta Cendol\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per pagi ini: \"Kapten Peyuk\". Gelar ini dilengkapi hak istimewa: boleh ngambek maksimal tiga menit.",
    "Kalau Dudu memanggil Bubu dengan nama kesayangannya, aku memanggilmu \"Komandan Manja\" — nada khususnya cuma kamu yang hafal.",
    "Gelar barumu per pagi ini: \"Kapten Bobok\". Gelar ini dilengkapi hak istimewa: boleh minta tutu tanpa antre.",
    "Gelar barumu per pagi ini: \"Mayor Manis\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per sebelum bobok: \"Duta Cendol\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per akhir pekan ini: \"Nona Tutu\". Gelar ini dilengkapi hak istimewa: boleh minta tutu tanpa antre.",
    "Gelar barumu per sekarang juga: \"Putri Braga\". Gelar ini dilengkapi hak istimewa: boleh minta tutu tanpa antre.",
    "Gelar barumu per besok pagi: \"Komandan Manja\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Di daftar kontak hatiku, namamu tersimpan sebagai \"Pemilik Senyum Braga\" — lengkap dengan foto favorit dan nada dering khusus yang bunyinya seperti detak jantungku pas kamu dekat.",
    "Gelar barumu per malam ini: \"Nyonya Peyuk\". Gelar ini dilengkapi hak istimewa: boleh minta tutu tanpa antre.",
    "Gelar barumu per hari ini: \"Ratu Rebahan\". Gelar ini dilengkapi hak istimewa: boleh minta tutu tanpa antre.",
    "Gelar barumu per sebelum bobok: \"Kapten Peyuk\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Gelar barumu per habis mam nanti: \"Bos Tutu\". Gelar ini dilengkapi hak istimewa: boleh minta tutu tanpa antre.",
    "Gelar barumu per nanti malam: \"Nyonya Scrunch\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Gelar barumu per hari ini: \"Pemilik Senyum Braga\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Gelar barumu per siang ini: \"Komandan Kangen\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Kalau Dudu memanggil Bubu dengan suara paling lembutnya, aku memanggilmu \"Pemilik Senyum Braga\" — nada khususnya cuma kamu yang hafal.",
    "Gelar barumu per sekarang juga: \"Kapten Bobok\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per pas hujan turun: \"Duta Cendol\". Gelar ini dilengkapi hak istimewa: boleh minta tutu tanpa antre.",
    "Gelar barumu per pas hujan turun: \"Putri Manyun\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Gelar barumu per malam ini: \"Bebi Bubu\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Gelar barumu per hari ini: \"Mayor Gemas\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Gelar barumu per nanti malam: \"Komandan Manja\". Gelar ini dilengkapi hak istimewa: boleh minta tutu tanpa antre.",
    "Gelar barumu per akhir pekan ini: \"Pemilik Senyum Braga\". Gelar ini dilengkapi hak istimewa: boleh ngambek maksimal tiga menit.",
    "Gelar barumu per pas hujan turun: \"Komandan Manja\". Gelar ini dilengkapi hak istimewa: boleh ngambek maksimal tiga menit.",
    "Gelar barumu per nanti malam: \"Kapten Bobok\". Gelar ini dilengkapi hak istimewa: boleh ngambek maksimal tiga menit.",
    "Gelar barumu per hari ini: \"Komandan Kangen\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per siang ini: \"Nyonya Scrunch\". Gelar ini dilengkapi hak istimewa: boleh ngambek maksimal tiga menit.",
    "Gelar barumu per nanti malam: \"Bos Kecil\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per besok pagi: \"Nona Tutu\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per akhir pekan ini: \"Mayor Gemas\". Gelar ini dilengkapi hak istimewa: boleh ngambek maksimal tiga menit.",
    "Gelar barumu per habis mam nanti: \"Duta Senyum\". Gelar ini dilengkapi hak istimewa: boleh ngambek maksimal tiga menit.",
    "Kalau Dudu memanggil Bubu dengan nama kesayangannya, aku memanggilmu \"Pemilik Senyum Braga\" — nada khususnya cuma kamu yang hafal.",
    "Gelar barumu per pas hujan turun: \"Nona Peluk\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per akhir pekan ini: \"Nona Peluk\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Gelar barumu per akhir pekan ini: \"Ratu Manyun\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per malam ini: \"Pemilik Senyum Braga\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per pagi ini: \"Putri Braga\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Gelar barumu per sore ini: \"Ratu Rebahan\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per malam ini: \"Bebi Bubu\". Gelar ini dilengkapi hak istimewa: boleh ngambek maksimal tiga menit.",
    "Gelar barumu per habis mam nanti: \"Nona Tutu\". Gelar ini dilengkapi hak istimewa: boleh minta ditemani ke mana saja.",
    "Gelar barumu per malam ini: \"Nyonya Scrunch\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per siang ini: \"Bos Tutu\". Gelar ini dilengkapi hak istimewa: boleh minta peyuk kapan saja.",
    "Gelar barumu per sebelum bobok: \"Nona Peluk\". Gelar ini dilengkapi hak istimewa: boleh minta tutu tanpa antre."
  ],
  bobok: [
    "Udah malem, Bebi. Taruh HP-nya, tarik selimutnya, merem pelan-pelan — aku jagain dari jauh, semoga tidurmu nyenyak.",
    "Sebelum bobok, ingat ini: hari ini kamu udah berusaha keras, dan aku bangga. Sisanya biar besok yang mikirin.",
    "Bobok yang nyenyak ya. Kalau mimpi, semoga mimpinya aku — biar kita tetap ketemu walau lagi sama-sama merem.",
    "Mata udah berat itu tandanya badan minta istirahat. Turuti ya, jangan dilawan. Aku nggak ke mana-mana, besok pagi aku masih di sini.",
    "Selimutnya dipakai yang bener, bantalnya dipeluk yang erat. Anggap aja itu aku yang lagi meluk kamu dari jauh.",
    "Hari ini mungkin nggak sempurna, tapi kamu tetap favoritku di semua versi hari. Sekarang bobok, kita perbaiki besok bareng-bareng.",
    "Hitung domba boleh, hitung bintang boleh — tapi yang paling ampuh: ingat-ingat wajahku pas senyum ke kamu. Dijamin langsung ngantuk bahagia.",
    "Bobok ya, Bebi. Dunia bisa nunggu sampai besok. Kamu nggak perlu nyelesain semuanya malam ini.",
    "Kalau susah tidur, bayangin kita lagi duduk di Braga sore-sore, angin sepoi, kamu cerita apa aja dan aku dengerin. Pelan-pelan pasti merem.",
    "Istirahat yang cukup itu juga bentuk sayang ke diri sendiri. Dan aku sayang kamu, jadi aku cerewet soal ini: bobok sekarang.",
    "Malam ini bintang-bintang lagi jaga langit, aku lagi jaga hati kamu. Lengkap sudah penjagaannya. Merem sana.",
    "Besok ada hari baru, peluang baru, dan aku yang baru juga — versi yang makin sayang. Tapi malam ini, kita istirahat dulu.",
    "Jangan begadang mikirin hal yang belum tentu kejadian. Yang pasti kejadian cuma satu: besok aku tetap milih kamu.",
    "Pejamkan mata, Bebi. Di antara semua hal yang terjadi hari ini, kamu tetap hal terbaik yang terjadi di hariku.",
    "Tidur awal itu hadiah buat diri sendiri. Anggap perintah bobok ini sebagai hadiah juga — dari orang yang paling sayang sama kamu.",
    "Kalau kebangun tengah malam, jangan panik. Baca pesan ini lagi, senyum, terus bobok lagi. Aku nemenin lewat kata-kata.",
    "Badanmu udah kerja keras seharian, dari pagi sampai malam. Kasih dia istirahat yang layak. Bobok, Bebi, bobok.",
    "Mimpi indah itu bonus, tidur nyenyak itu wajib. Semoga dua-duanya kamu dapat malam ini.",
    "Satu hari lagi berhasil kamu lewati. Hebat. Sekarang tutup harinya dengan merem yang tenang — aku tutup hariku dengan mikirin kamu.",
    "Selamat bobok, Bebi. Sampai ketemu di mimpi — aku yang pakai baju cokelat, kamu yang senyum scrunch itu."
  ,
    "Selamat bobok, Bebi. Tutup matamu pelan-pelan — di luar ada mendung galau, di dalam mimpimu ada aku yang lagi nyiapin tutu.",
    "Malam ini aku titip kamu ke bantal dan selimut. Mereka sudah aku briefing: jaga Bebi baik-baik, jangan sampai kedinginan, jangan sampai mimpi sedih.",
    "Kalau kamu kebangun tengah malam, jangan takut gelap. Ingat saja: ada yang sayang kamu sejauh sini sampai ujung mimpi — dan jarak itu tidak pernah tidur.",
    "Hitung domba itu kuno. Hitung peyukan saja: satu peyuk, dua peyuk, tiga peyuk — biasanya sebelum sepuluh kamu sudah pulas. Selamat bobok, sayang.",
    "Selamat bobok, Bebi. Tutup matamu pelan-pelan — di luar ada cerah ceria, di dalam mimpimu ada aku yang lagi senyum lihat kamu pulas.",
    "Sebelum bobok, satu pengumuman: kamu hebat hari ini. Sekarang istirahat — Bubu saja sudah dipeluk Dudu dan merem. Giliranmu.",
    "Bobok yang nyenyak ya. Kalau mimpi buruk datang, suruh dia lewat saja — bilang, \"di dalam sini sudah ada yang jaga, namanya Farhan.\"",
    "Dudu sudah bacain cerita buat Bubu dan Bubu sudah bobok sambil meluk guling. Kamu juga ya — peluk gulingnya, anggap itu aku versi empuk.",
    "Pesan terakhir sebelum lampu mati: terima kasih sudah jadi bagian terbaik dari hariku. Besok kita ulangi lagi dari pagi. Bobok sana, Bebi.",
    "Selamat bobok, Bebi. Tutup matamu pelan-pelan — di luar ada subuh yang sejuk, di dalam mimpimu ada aku yang lagi jagain tidurmu.",
    "Lampu boleh mati, hari boleh selesai — tapi sayangku tidak ikut tutup. Dia jaga bergantian dengan bintang-bintang sampai kamu bangun. Bobok yang nyenyak ya.",
    "Di luar cerah setelah hujan, di dalam kamar hangat, di hati aku tenang karena tahu kamu istirahat. Bobok sana — jangan begadang, nanti manyunnya nambah besok pagi.",
    "Kalau susah bobok, coba hitung: satu peyuk, dua peyuk, tiga peyuk... Aku yang menghitung dari jauh, kamu yang merasakan hangatnya. Biasanya sebelum hitungan kedua puluh, kamu sudah di alam mimpi.",
    "Sebelum bobok, aku bisikkan tiga hal: kamu hebat hari ini. Simpan di bawah bantal, pakai lagi besok pagi. Selamat bobok, Bebi.",
    "Di luar siang yang terik, di dalam kamar hangat, di hati aku tenang karena tahu kamu istirahat. Bobok sana — jangan begadang, nanti manyunnya nambah besok pagi.",
    "Malam ini tidurlah seperti orang yang tahu persis dia dicintai. Karena memang begitu adanya. Selamat malam, selamat bobok, sampai jumpa di mimpi — aku pesan tempat di barisan depan.",
    "Satu pesan sebelum kamu merem: besok aku tetap di sini, seperti hari ini. Sekarang bobok dulu, Bebi.",
    "Sebelum bobok, aku bisikkan tiga hal: kamu dicintai tanpa syarat. Simpan di bawah bantal, pakai lagi besok pagi. Selamat bobok, Bebi.",
    "Bubu sudah merem sambil senyum kecil. Kamu jangan mau kalah pulas — tutup mata, besok kita lanjutkan kebahagiaannya.",
    "Kalau kamu kebangun tengah malam, jangan takut gelap. Ingat saja: ada yang sayang kamu sejauh sini sampai tutu terakhir di kulkas — dan jarak itu tidak pernah tidur.",
    "Satu pesan sebelum kamu merem: besok kita mulai lagi dengan semangat baru. Sekarang bobok dulu, Bebi.",
    "Bubu sudah ngorok halus seperti kucing. Kamu jangan mau kalah pulas — tutup mata, besok kita lanjutkan kebahagiaannya.",
    "Selamat bobok, Bebi. Tutup matamu pelan-pelan — di luar ada cerah setelah hujan, di dalam mimpimu ada aku yang lagi nyiapin tutu.",
    "Satu pesan sebelum kamu merem: besok kita punya rencana seru berdua. Sekarang bobok dulu, Bebi.",
    "Bubu sudah bobok di pangkuan Dudu. Kamu jangan mau kalah pulas — tutup mata, besok kita lanjutkan kebahagiaannya.",
    "Bubu sudah meluk gulingnya. Kamu jangan mau kalah pulas — tutup mata, besok kita lanjutkan kebahagiaannya.",
    "Satu pesan sebelum kamu merem: besok ada hari baik yang menunggu. Sekarang bobok dulu, Bebi.",
    "Sebelum merem, dengarkan versi audio di kepalamu: suaraku bilang \"kamu hebat hari ini\" — putar berulang sampai kamu pulas. Gratis, tanpa iklan.",
    "Di luar pelangi sore, di dalam kamar lampu sudah redup. Aku bayangkan kamu sudah meluk guling. Sudah ya, Bebi — tutup hari ini dengan baik. Besok aku sambut lagi dari pagi.",
    "Cerita pengantar bobok malam ini: seekor Dudu menempuh jalan jauh cuma buat membawakan tutu ke Bubu. Moral ceritanya: yang sayang selalu menemukan jalan pulang. Sekarang bobok, kamu Bubu-ku.",
    "Satu hari lagi selesai, Bebi. Yang berat sudah lewat, yang manis sudah disimpan. Sekarang waktunya mengisi ulang tenaga. Selamat malam dari aku yang selalu jadi penonton setia harimu.",
    "Sebelum merem, dengarkan versi audio di kepalamu: suaraku bilang \"istirahat ya, sudah cukup berjuangnya\" — putar berulang sampai kamu pulas. Gratis, tanpa iklan.",
    "Di luar embun pagi, di dalam kamar lampu sudah redup. Aku bayangkan kamu sudah setengah merem. Sudah ya, Bebi — tutup hari ini dengan baik. Besok aku sambut lagi dari pagi.",
    "Di luar hujan deras, di dalam kamar lampu sudah redup. Aku bayangkan kamu lagi scroll terakhir sebelum tidur. Sudah ya, Bebi — tutup hari ini dengan baik. Besok aku sambut lagi dari pagi.",
    "Satu hari lagi selesai, Bebi. Yang berat sudah lewat, yang manis sudah disimpan. Sekarang waktunya mimpi yang bagus. Selamat malam dari aku yang selalu jadi penonton setia harimu.",
    "Satu hari lagi selesai, Bebi. Yang berat sudah lewat, yang manis sudah disimpan. Sekarang waktunya bobok seperti Bubu yang tidak punya beban. Selamat malam dari aku yang selalu jadi penonton setia harimu.",
    "Di luar embun pagi, di dalam kamar lampu sudah redup. Aku bayangkan kamu sudah pakai piyama favorit. Sudah ya, Bebi — tutup hari ini dengan baik. Besok aku sambut lagi dari pagi.",
    "Cerita pengantar bobok malam ini: seekor Dudu mengalahkan rasa ngantuknya sendiri cuma buat membawakan tutu ke Bubu. Moral ceritanya: yang sayang selalu menemukan jalan pulang. Sekarang bobok, kamu Bubu-ku.",
    "Di luar cerah setelah hujan, di dalam kamar lampu sudah redup. Aku bayangkan kamu sudah meluk guling. Sudah ya, Bebi — tutup hari ini dengan baik. Besok aku sambut lagi dari pagi.",
    "Di kamar Bubu, Dudu sudah membacakan cerita pendek. Di kamarmu, aku melakukan versi pesannya: selamat bobok, Bebi — mimpi yang bagus ya, yang ada petualangan serunya.",
    "Satu pengantar tidur terakhir: di suatu tempat, ada seseorang yang sebelum bobok selalu membayangkan senyummu. Orang itu aku. Sekarang kita bobok di jam yang sama ya.",
    "Di kamar Bubu, Dudu sudah menyiapkan tutu hangat terakhir. Di kamarmu, aku melakukan versi pesannya: selamat bobok, Bebi — mimpi yang bagus ya, yang ada petualangan serunya.",
    "Satu pengantar tidur terakhir: di suatu tempat, ada seseorang yang sebelum bobok selalu mengingat tawamu hari ini. Orang itu aku. Sekarang kita bobok di jam yang sama ya.",
    "Tidur adalah tombol reset yang paling adil: semua orang dapat, semua orang butuh. Tekan tombolmu sekarang, Bebi. Besok versi segarmu akan berterima kasih pada keputusan malam ini.",
    "Rekap hari ini: kamu sudah membereskan yang berantakan, memasak sesuatu yang enak, dan mendengarkan cerita orang lain. Daftarnya panjang dan semuanya kamu selesaikan — sisanya biar besok yang mengurus, malam ini kamu cuma bertugas istirahat.",
    "Di kamar Bubu, Dudu sudah merapikan selimut. Di kamarmu, aku melakukan versi pesannya: selamat bobok, Bebi — mimpi yang bagus ya, yang ada kita berduanya.",
    "Rekap hari ini: kamu sudah bertemu banyak orang, bekerja keras tanpa mengeluh, dan mendengarkan cerita orang lain. Daftarnya panjang dan semuanya kamu selesaikan — sekarang tutup buku hari ini — kamu lulus dengan nilai bagus.",
    "Di kamar Bubu, Dudu sudah mematikan lampu. Di kamarmu, aku melakukan versi pesannya: selamat bobok, Bebi — mimpi yang bagus ya, yang ada petualangan serunya.",
    "Satu pengantar tidur terakhir: di suatu tempat, ada seseorang yang sebelum bobok selalu berencana membuatmu bahagia besok. Orang itu aku. Sekarang kita bobok di jam yang sama ya.",
    "Rekap hari ini: kamu sudah bangun pagi walau berat, menempuh perjalanan yang jauh, dan mengurus anak bulu dengan sabar. Daftarnya panjang dan semuanya kamu selesaikan — sekarang tutup buku hari ini — kamu lulus dengan nilai bagus.",
    "Rekap hari ini: kamu sudah bekerja keras tanpa mengeluh, bangun pagi walau berat, dan membereskan yang berantakan. Daftarnya panjang dan semuanya kamu selesaikan — sekarang tutup buku hari ini — kamu lulus dengan nilai bagus.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: kamu dicintai; pekerjaan bisa menunggu; dan semua harapan baikmu sedang didengar semesta. Lengkap sudah. Merem sekarang.",
    "Rekap hari ini: kamu sudah belajar hal baru, mengurus anak bulu dengan sabar, dan bertemu banyak orang. Daftarnya panjang dan semuanya kamu selesaikan — sekarang tutup buku hari ini — kamu lulus dengan nilai bagus.",
    "Rekap hari ini: kamu sudah belajar hal baru, bekerja keras tanpa mengeluh, dan bertemu banyak orang. Daftarnya panjang dan semuanya kamu selesaikan — sekarang giliran bantal dan selimut yang bekerja, kamu pensiun dulu sampai pagi.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: ada aku yang selalu di pihakmu; semua orang juga istirahat malam ini; dan satu peyuk virtual sudah dalam perjalanan. Lengkap sudah. Merem sekarang.",
    "Rekap hari ini: kamu sudah menyelesaikan tugas yang menumpuk, membantu orang tanpa diminta, dan menempuh perjalanan yang jauh. Daftarnya panjang dan semuanya kamu selesaikan — sekarang giliran bantal dan selimut yang bekerja, kamu pensiun dulu sampai pagi.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: besok tidak semenyeramkan yang kamu bayangkan; anak bulu kita juga sudah bobok duluan; dan mimpimu malam ini kupesan yang terbaik. Lengkap sudah. Merem sekarang.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: ada aku yang selalu di pihakmu; bintang-bintang lagi bertugas jaga; dan satu peyuk virtual sudah dalam perjalanan. Lengkap sudah. Merem sekarang.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: besok tidak semenyeramkan yang kamu bayangkan; bintang-bintang lagi bertugas jaga; dan mimpimu malam ini kupesan yang terbaik. Lengkap sudah. Merem sekarang.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: ada aku yang selalu di pihakmu; semua orang juga istirahat malam ini; dan mimpimu malam ini kupesan yang terbaik. Lengkap sudah. Merem sekarang.",
    "Rekap hari ini: kamu sudah menjaga mood tetap baik, tertawa di tengah hari yang padat, dan menyelesaikan tugas yang menumpuk. Daftarnya panjang dan semuanya kamu selesaikan — sekarang tutup buku hari ini — kamu lulus dengan nilai bagus.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: besok tidak semenyeramkan yang kamu bayangkan; pekerjaan bisa menunggu; dan mimpimu malam ini kupesan yang terbaik. Lengkap sudah. Merem sekarang.",
    "Rekap hari ini: kamu sudah menahan kesal dengan elegan, bangun pagi walau berat, dan tertawa di tengah hari yang padat. Daftarnya panjang dan semuanya kamu selesaikan — tidak ada lagi yang dituntut darimu malam ini, semuanya sudah cukup.",
    "Rekap hari ini: kamu sudah menepati janji kecil, menghadapi hal yang kamu takuti, dan membantu orang tanpa diminta. Daftarnya panjang dan semuanya kamu selesaikan — sekarang tutup buku hari ini — kamu lulus dengan nilai bagus.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: ada aku yang selalu di pihakmu; pekerjaan bisa menunggu; dan satu peyuk virtual sudah dalam perjalanan. Lengkap sudah. Merem sekarang.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: besok tidak semenyeramkan yang kamu bayangkan; semua orang juga istirahat malam ini; dan mimpimu malam ini kupesan yang terbaik. Lengkap sudah. Merem sekarang.",
    "Rekap hari ini: kamu sudah mengurus anak bulu dengan sabar, bertemu banyak orang, dan menghadapi hal yang kamu takuti. Daftarnya panjang dan semuanya kamu selesaikan — sisanya biar besok yang mengurus, malam ini kamu cuma bertugas istirahat.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: ada aku yang selalu di pihakmu; bintang-bintang lagi bertugas jaga; dan semua harapan baikmu sedang didengar semesta. Lengkap sudah. Merem sekarang.",
    "Rekap hari ini: kamu sudah bekerja keras tanpa mengeluh, menghadapi hal yang kamu takuti, dan menahan kesal dengan elegan. Daftarnya panjang dan semuanya kamu selesaikan — tutup dengan senyum ya, besok kita buka lagi dengan semangat baru.",
    "Rekap hari ini: kamu sudah bekerja keras tanpa mengeluh, mengurus anak bulu dengan sabar, dan tertawa di tengah hari yang padat. Daftarnya panjang dan semuanya kamu selesaikan — tutup dengan senyum ya, besok kita buka lagi dengan semangat baru.",
    "Rekap hari ini: kamu sudah membantu orang tanpa diminta, menempuh perjalanan yang jauh, dan menjaga mood tetap baik. Daftarnya panjang dan semuanya kamu selesaikan — sisanya biar besok yang mengurus, malam ini kamu cuma bertugas istirahat.",
    "Rekap hari ini: kamu sudah menghadapi hal yang kamu takuti, menulis dan merencanakan banyak hal, dan menyelesaikan bacaanmu. Daftarnya panjang dan semuanya kamu selesaikan — tutup dengan senyum ya, besok kita buka lagi dengan semangat baru.",
    "Rekap hari ini: kamu sudah menjaga mood tetap baik, bangun pagi walau berat, dan menyelesaikan tugas yang menumpuk. Daftarnya panjang dan semuanya kamu selesaikan — tidak ada lagi yang dituntut darimu malam ini, semuanya sudah cukup.",
    "Rekap hari ini: kamu sudah memasak sesuatu yang enak, menahan kesal dengan elegan, dan bekerja keras tanpa mengeluh. Daftarnya panjang dan semuanya kamu selesaikan — sisanya biar besok yang mengurus, malam ini kamu cuma bertugas istirahat.",
    "Rekap hari ini: kamu sudah menyelesaikan tugas yang menumpuk, memasak sesuatu yang enak, dan bertemu banyak orang. Daftarnya panjang dan semuanya kamu selesaikan — tidak ada lagi yang dituntut darimu malam ini, semuanya sudah cukup.",
    "Rekap hari ini: kamu sudah menempuh perjalanan yang jauh, bertemu banyak orang, dan membereskan yang berantakan. Daftarnya panjang dan semuanya kamu selesaikan — sekarang tutup buku hari ini — kamu lulus dengan nilai bagus.",
    "Rekap hari ini: kamu sudah membereskan yang berantakan, bangun pagi walau berat, dan mengurus anak bulu dengan sabar. Daftarnya panjang dan semuanya kamu selesaikan — sisanya biar besok yang mengurus, malam ini kamu cuma bertugas istirahat.",
    "Rekap hari ini: kamu sudah menepati janji kecil, menahan kesal dengan elegan, dan menghadapi hal yang kamu takuti. Daftarnya panjang dan semuanya kamu selesaikan — sekarang giliran bantal dan selimut yang bekerja, kamu pensiun dulu sampai pagi.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: ada aku yang selalu di pihakmu; anak bulu kita juga sudah bobok duluan; dan mimpimu malam ini kupesan yang terbaik. Lengkap sudah. Merem sekarang.",
    "Rekap hari ini: kamu sudah mengurus anak bulu dengan sabar, menahan kesal dengan elegan, dan membereskan yang berantakan. Daftarnya panjang dan semuanya kamu selesaikan — sekarang tutup buku hari ini — kamu lulus dengan nilai bagus.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: besok tidak semenyeramkan yang kamu bayangkan; semua orang juga istirahat malam ini; dan satu peyuk virtual sudah dalam perjalanan. Lengkap sudah. Merem sekarang.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: kamu aman; semua orang juga istirahat malam ini; dan semua harapan baikmu sedang didengar semesta. Lengkap sudah. Merem sekarang.",
    "Rekap hari ini: kamu sudah tertawa di tengah hari yang padat, menjaga mood tetap baik, dan menulis dan merencanakan banyak hal. Daftarnya panjang dan semuanya kamu selesaikan — sekarang tutup buku hari ini — kamu lulus dengan nilai bagus.",
    "Rekap hari ini: kamu sudah tertawa di tengah hari yang padat, membantu orang tanpa diminta, dan menghadapi hal yang kamu takuti. Daftarnya panjang dan semuanya kamu selesaikan — tidak ada lagi yang dituntut darimu malam ini, semuanya sudah cukup.",
    "Rekap hari ini: kamu sudah bekerja keras tanpa mengeluh, menulis dan merencanakan banyak hal, dan mendengarkan cerita orang lain. Daftarnya panjang dan semuanya kamu selesaikan — tidak ada lagi yang dituntut darimu malam ini, semuanya sudah cukup.",
    "Rekap hari ini: kamu sudah menempuh perjalanan yang jauh, memasak sesuatu yang enak, dan mengurus anak bulu dengan sabar. Daftarnya panjang dan semuanya kamu selesaikan — sisanya biar besok yang mengurus, malam ini kamu cuma bertugas istirahat.",
    "Rekap hari ini: kamu sudah membantu orang tanpa diminta, mengurus anak bulu dengan sabar, dan menempuh perjalanan yang jauh. Daftarnya panjang dan semuanya kamu selesaikan — sisanya biar besok yang mengurus, malam ini kamu cuma bertugas istirahat.",
    "Rekap hari ini: kamu sudah menyelesaikan tugas yang menumpuk, bertemu banyak orang, dan menghadapi hal yang kamu takuti. Daftarnya panjang dan semuanya kamu selesaikan — sisanya biar besok yang mengurus, malam ini kamu cuma bertugas istirahat.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: ada aku yang selalu di pihakmu; anak bulu kita juga sudah bobok duluan; dan satu peyuk virtual sudah dalam perjalanan. Lengkap sudah. Merem sekarang.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: besok tidak semenyeramkan yang kamu bayangkan; anak bulu kita juga sudah bobok duluan; dan satu peyuk virtual sudah dalam perjalanan. Lengkap sudah. Merem sekarang.",
    "Rekap hari ini: kamu sudah menempuh perjalanan yang jauh, menahan kesal dengan elegan, dan bekerja keras tanpa mengeluh. Daftarnya panjang dan semuanya kamu selesaikan — sekarang giliran bantal dan selimut yang bekerja, kamu pensiun dulu sampai pagi.",
    "Rekap hari ini: kamu sudah bertemu banyak orang, belajar hal baru, dan menahan kesal dengan elegan. Daftarnya panjang dan semuanya kamu selesaikan — tidak ada lagi yang dituntut darimu malam ini, semuanya sudah cukup.",
    "Rekap hari ini: kamu sudah membereskan yang berantakan, menempuh perjalanan yang jauh, dan membantu orang tanpa diminta. Daftarnya panjang dan semuanya kamu selesaikan — tidak ada lagi yang dituntut darimu malam ini, semuanya sudah cukup.",
    "Kalau malam ini kamu susah merem, ingat tiga hal: kamu aman; anak bulu kita juga sudah bobok duluan; dan semua harapan baikmu sedang didengar semesta. Lengkap sudah. Merem sekarang.",
    "Rekap hari ini: kamu sudah menyelesaikan tugas yang menumpuk, bertemu banyak orang, dan membereskan yang berantakan. Daftarnya panjang dan semuanya kamu selesaikan — sekarang tutup buku hari ini — kamu lulus dengan nilai bagus."
  ],
  senyum: [
    "Alasan senyum hari ini: ada orang namanya Shalmaria yang lagi baca ini sambil senyum juga. Tuh, kan, nular.",
    "Senyum itu gratis, tapi senyummu mahal — soalnya langka dan cuma orang beruntung yang bisa lihat tiap hari. Aku orangnya.",
    "Kalau hari ini berat, senyum aja dulu. Bukan karena semuanya baik-baik aja, tapi karena kamu lebih kuat dari yang kamu kira.",
    "Senyummu itu alarm bahagiaku. Sekali bunyi, seharian aku ikut senyum-senyum sendiri kayak orang aneh. Nggak apa-apa, aku rela.",
    "Satu senyum dari kamu bisa ngalahin kopi paling strong. Efeknya sama-sama bikin melek, tapi punyamu bikin nagih.",
    "Dunia lagi butuh lebih banyak senyum, dan kamu punya stok paling bagus. Bagi-bagi dikit ya hari ini, mulai dari ke aku.",
    "Senyum scrunch-mu itu senjata rahasia. Sekali keluar, semua masalahku langsung minta ampun.",
    "Alasan senyum nomor 47: kamu punya aku. Alasan nomor 1 sampai 46 juga sama, cuma beda cara ngomongnya aja.",
    "Kalau cermin bisa ngomong, dia pasti bilang: yang di depan saya ini alasan banyak orang senyum hari ini.",
    "Senyum dulu sebelum mulai hari. Anggap itu pemanasan buat otot bahagia. Aku udah pemanasan dari tadi — mikirin kamu.",
    "Hari yang dimulai dengan senyummu selalu jadi hari yang bagus. Makanya aku rajin bikin kamu senyum — ini investasi.",
    "Nggak usah nunggu kabar baik buat senyum. Senyummu sendiri adalah kabar baiknya — buatku, setiap hari.",
    "Alasan senyum: dari sekian miliar manusia, yang aku pilih tetap kamu. Dan kamu milih aku balik. Itu matematika paling membahagiakan.",
    "Senyummu pas lagi nahan ketawa itu favoritku. Kayak ada rahasia kecil yang cuma kita berdua yang tahu.",
    "Kalau senyummu bisa difoto terus dijual, aku bangkrut — karena aku yang bakal beli semuanya biar nggak ada yang lain punya.",
    "Tarik napas, senyum, mulai lagi. Tiga langkah itu yang selalu nyelametin hari-hariku, dan gambar senyummu selalu ada di langkah kedua.",
    "Alasan senyum hari ini sederhana: kita masih di cerita yang sama, halaman berapa pun ini. Dan ceritanya makin bagus.",
    "Senyum itu bahasa yang dimengerti semua orang, tapi senyummu punya dialek khusus yang cuma aku yang paham artinya: pulang.",
    "Pas kamu senyum, pipimu naik, matamu ikut senyum, dan hatiku langsung ikut-ikutan. Satu paket, nggak bisa dipisah.",
    "Simpan senyum terbaikmu buat hari yang paling berat — tapi jangan khawatir, stoknya nggak bakal habis. Aku yang jadi pabriknya."
  ,
    "Bubu senyum, Dudu meleleh. Kamu senyum, aku meleleh. Rumus ini berlaku universal dan sudah teruji di dua spesies berbeda.",
    "Senyum scrunch kamu itu harusnya dapat peringatan resmi: berbahaya bagi jantung yang melihatnya. Aku korban tetapnya dan aku tidak mau diselamatkan.",
    "Hari ini aku sudah senyum entah berapa kali gara-gara ingat kamu. Tetangga mungkin heran — biar saja, mereka belum tahu rasanya punya Bebi.",
    "Tantangan habis mam nanti: senyum satu kali buat aku. Gagal? Tidak mungkin — kamu membacanya saja pasti sudah senyum barusan. Ketahuan.",
    "Kalau senyummu bisa dijual per porsi kayak pizza, aku rela antre paling depan tiap hari — dan tetap merasa kurang.",
    "Senyum kamu itu seperti lampu sein yang akhirnya nyala: tidak besar-besar amat, tapi seluruh suasana langsung berubah karenanya.",
    "Senyum kamu itu seperti matahari setelah hujan: tidak besar-besar amat, tapi seluruh suasana langsung berubah karenanya.",
    "Senyum kamu itu seperti lilin kecil di ruangan gelap: tidak besar-besar amat, tapi seluruh suasana langsung berubah karenanya.",
    "Kalau hari ini belum ada yang bikin kamu senyum, anggap pesan ini undangan resminya. Satu senyum saja cukup — yang kecil pun aku terima dengan bahagia besar.",
    "Senyum dong, Bebi. Satu saja. Kalau sudah, selamat — kamu baru saja membuat hari seseorang (aku) jadi jauh lebih baik tanpa keluar rumah.",
    "Para ilmuwan belum meneliti ini, tapi aku yakin: senyummu bisa mengubah Senin jadi Jumat. Hipotesisnya sudah teruji di aku berkali-kali.",
    "Para ilmuwan belum meneliti ini, tapi aku yakin: senyummu bisa menaikkan mood satu ruangan. Hipotesisnya sudah teruji di aku berkali-kali.",
    "Senyummu itu yang selalu ada pas dibutuhkan: seperti lampu kecil di teras rumah. Dan dia cuma muncul dari satu orang: kamu.",
    "Aku punya koleksi rahasia: semua senyummu yang pernah aku lihat, aku simpan rapi di kepala. Favoritku yang pas kamu baru bangun dan masih bingung.",
    "Tantangan pas hujan turun: senyum satu kali buat aku. Gagal? Tidak mungkin — kamu membacanya saja pasti sudah senyum barusan. Ketahuan.",
    "Senyummu itu yang tidak pernah rusak oleh waktu: seperti tutu hangat di malam dingin. Dan dia cuma muncul dari satu orang: kamu.",
    "Senyum kamu itu seperti lampu taman pas senja: tidak besar-besar amat, tapi seluruh suasana langsung berubah karenanya.",
    "Aku punya koleksi rahasia: semua senyummu yang pernah aku lihat, aku simpan rapi di kepala. Favoritku yang pas kamu lihat makanan favoritmu datang.",
    "Senyummu itu yang makin lama makin berharga: seperti lampu kecil di teras rumah. Dan dia cuma muncul dari satu orang: kamu.",
    "Aku punya koleksi rahasia: semua senyummu yang pernah aku lihat, aku simpan rapi di kepala. Favoritku yang pas kamu ketawa sampai merem.",
    "Para ilmuwan belum meneliti ini, tapi aku yakin: senyummu bisa membuat hujan terasa romantis. Hipotesisnya sudah teruji di aku berkali-kali.",
    "Senyummu itu yang cuma ada satu di dunia: seperti lagu lama yang tiba-tiba terputar. Dan dia cuma muncul dari satu orang: kamu.",
    "Aku punya koleksi rahasia: semua senyummu yang pernah aku lihat, aku simpan rapi di kepala. Favoritku yang pas kamu malu-malu habis dipuji.",
    "Senyummu itu yang tidak dijual di mana pun: seperti lampu kecil di teras rumah. Dan dia cuma muncul dari satu orang: kamu.",
    "Senyummu itu yang tidak pernah rusak oleh waktu: seperti lagu lama yang tiba-tiba terputar. Dan dia cuma muncul dari satu orang: kamu.",
    "Para ilmuwan belum meneliti ini, tapi aku yakin: senyummu bisa membuat Dudu lupa sama tutunya. Hipotesisnya sudah teruji di aku berkali-kali.",
    "Senyummu itu yang tidak dijual di mana pun: seperti tutu hangat di malam dingin. Dan dia cuma muncul dari satu orang: kamu.",
    "Senyummu itu yang makin lama makin berharga: seperti tutu hangat di malam dingin. Dan dia cuma muncul dari satu orang: kamu.",
    "Senyummu itu yang tidak pernah rusak oleh waktu: seperti lampu kecil di teras rumah. Dan dia cuma muncul dari satu orang: kamu.",
    "Senyummu itu yang selalu ada pas dibutuhkan: seperti tutu hangat di malam dingin. Dan dia cuma muncul dari satu orang: kamu.",
    "Ada banyak jenis senyum, tapi klasifikasiku cuma dua: senyum orang lain, dan senyummu. Yang kedua itu kategori khusus — efeknya menular. Jangan berhenti memproduksinya ya.",
    "di tengah macet, aku melihatmu tersenyum — dan dunia yang tadi biasa saja langsung naik kelas. Aku tidak melebih-lebihkan; aku cuma melaporkan kejadian sebenarnya dari saksi mata utama: aku.",
    "pas lagu favorit terputar di radio, aku melihatmu tersenyum — dan dunia yang tadi biasa saja langsung naik kelas. Aku tidak melebih-lebihkan; aku cuma melaporkan kejadian sebenarnya dari saksi mata utama: aku.",
    "Kalau senyummu adalah cuaca, hari ini pasti mendung manja di semua tempat yang kamu lewati. Orang-orang mungkin tidak sadar kenapa hari mereka membaik — aku tahu jawabannya, dan aku menyimpannya sebagai rahasia kita.",
    "pas menunggu hujan reda, aku melihatmu tersenyum — dan dunia yang tadi biasa saja langsung naik kelas. Aku tidak melebih-lebihkan; aku cuma melaporkan kejadian sebenarnya dari saksi mata utama: aku.",
    "Ada banyak jenis senyum, tapi klasifikasiku cuma dua: senyum orang lain, dan senyummu. Yang kedua itu kategori khusus — efeknya membuatku lupa keluh kesah hari ini. Jangan berhenti memproduksinya ya.",
    "Kalau senyummu adalah cuaca, hari ini pasti cerah setelah hujan di semua tempat yang kamu lewati. Orang-orang mungkin tidak sadar kenapa hari mereka membaik — aku tahu jawabannya, dan aku menyimpannya sebagai rahasia kita.",
    "pas HP hampir habis baterai, aku melihatmu tersenyum — dan dunia yang tadi biasa saja langsung naik kelas. Aku tidak melebih-lebihkan; aku cuma melaporkan kejadian sebenarnya dari saksi mata utama: aku.",
    "di bangku taman sore hari, aku melihatmu tersenyum — dan dunia yang tadi biasa saja langsung naik kelas. Aku tidak melebih-lebihkan; aku cuma melaporkan kejadian sebenarnya dari saksi mata utama: aku.",
    "pas nunggu makanan datang, aku melihatmu tersenyum — dan dunia yang tadi biasa saja langsung naik kelas. Aku tidak melebih-lebihkan; aku cuma melaporkan kejadian sebenarnya dari saksi mata utama: aku.",
    "Di balkon kos, orang-orang mungkin tidak tahu kenapa suasana tiba-tiba membaik pagi tadi. Aku tahu: kamu lewat sambil tersenyum. Efekmu memang tidak kasat mata, tapi terasa di mana-mana.",
    "Di halte bus, orang-orang mungkin tidak tahu kenapa suasana tiba-tiba membaik kemarin. Aku tahu: kamu lewat sambil tersenyum. Efekmu memang tidak kasat mata, tapi terasa di mana-mana.",
    "Di food court mall, orang-orang mungkin tidak tahu kenapa suasana tiba-tiba membaik kemarin. Aku tahu: kamu lewat sambil tersenyum. Efekmu memang tidak kasat mata, tapi terasa di mana-mana.",
    "Bubu senyum pas habis bobok siang — gemas. Kamu senyum pas mam enak — gemasnya naik pangkat. Para juri (aku) sudah memutuskan: kamu juaranya.",
    "Kalau senyum bisa jadi mata uang, kamu adalah orang terkaya yang aku kenal — dan yang paling dermawan, karena kamu membagikannya gratis ke semua orang, terutama ke aku yang paling sering memintanya.",
    "Bubu senyum pas habis bobok siang — gemas. Kamu senyum pas dapat kabar baik — gemasnya naik pangkat. Para juri (aku) sudah memutuskan: kamu juaranya.",
    "Bubu senyum pas lihat kupu-kupu — gemas. Kamu senyum pas mam enak — gemasnya naik pangkat. Para juri (aku) sudah memutuskan: kamu juaranya.",
    "Senyummu punya jadwal tayang favoritku: pas aku berhasil membuatmu tertawa. Semua episodenya aku tonton tanpa pernah skip.",
    "Senyummu punya jadwal tayang favoritku: pas kamu cerita hal yang kamu sukai. Semua episodenya aku tonton tanpa pernah skip.",
    "Bubu senyum pas lihat kupu-kupu — gemas. Kamu senyum pas dapat kabar baik — gemasnya naik pangkat. Para juri (aku) sudah memutuskan: kamu juaranya.",
    "Resep hari baik ala dapurku: satu senyummu, dua stiker Bubu darimu, dan sejumput semangatmu. Aduk rata, sajikan hangat — hariku langsung jadi. Kamu bahan utamanya, tidak bisa diganti merek lain.",
    "Bubu senyum pas dipuji Dudu — gemas. Kamu senyum pas lihat aku — gemasnya naik pangkat. Para juri (aku) sudah memutuskan: kamu juaranya.",
    "Di dermaga, orang-orang mungkin tidak tahu kenapa suasana tiba-tiba membaik sore itu. Aku tahu: kamu lewat sambil tersenyum. Efekmu memang tidak kasat mata, tapi terasa di mana-mana.",
    "Resep hari baik ala dapurku: satu senyummu, dua kabarmu, dan sejumput kehadiranmu. Aduk rata, sajikan hangat — hariku langsung jadi. Kamu bahan utamanya, tidak bisa diganti merek lain.",
    "Resep hari baik ala dapurku: satu senyummu, dua tawa kecilmu, dan sejumput semangatmu. Aduk rata, sajikan hangat — hariku langsung jadi. Kamu bahan utamanya, tidak bisa diganti merek lain.",
    "Senyummu punya jadwal tayang favoritku: pas lihat makanan datang. Semua episodenya aku tonton tanpa pernah skip.",
    "Senyummu punya jadwal tayang favoritku: pas bangun tidur masih bingung. Semua episodenya aku tonton tanpa pernah skip.",
    "Bubu senyum pas lihat kupu-kupu — gemas. Kamu senyum pas dengar lagu favorit — gemasnya naik pangkat. Para juri (aku) sudah memutuskan: kamu juaranya.",
    "Resep hari baik ala dapurku: satu senyummu, dua cerita harimu, dan sejumput kesabaranmu. Aduk rata, sajikan hangat — hariku langsung jadi. Kamu bahan utamanya, tidak bisa diganti merek lain.",
    "Bubu senyum pas habis bobok siang — gemas. Kamu senyum pas dengar lagu favorit — gemasnya naik pangkat. Para juri (aku) sudah memutuskan: kamu juaranya.",
    "Di rumah makan padang, orang-orang mungkin tidak tahu kenapa suasana tiba-tiba membaik kemarin. Aku tahu: kamu lewat sambil tersenyum. Efekmu memang tidak kasat mata, tapi terasa di mana-mana.",
    "Di kafe kecil di pojok jalan, orang-orang mungkin tidak tahu kenapa suasana tiba-tiba membaik pagi tadi. Aku tahu: kamu lewat sambil tersenyum. Efekmu memang tidak kasat mata, tapi terasa di mana-mana.",
    "Di taman safari mini, orang-orang mungkin tidak tahu kenapa suasana tiba-tiba membaik pagi tadi. Aku tahu: kamu lewat sambil tersenyum. Efekmu memang tidak kasat mata, tapi terasa di mana-mana.",
    "Di warung bakso langganan kita, orang-orang mungkin tidak tahu kenapa suasana tiba-tiba membaik pagi tadi. Aku tahu: kamu lewat sambil tersenyum. Efekmu memang tidak kasat mata, tapi terasa di mana-mana."
  ],
  pembukaChat: [
    "Pagi, Bebi. Udah bangun? Aku udah kangen dari sebelum kamu bangun, ini rekor baru.",
    "Lagi apa? Jawabannya boleh apa aja, yang penting kamu yang jawab.",
    "Bebi, aku barusan lihat hal lucu dan refleks pertama aku adalah pengen kirim ke kamu. Selalu begitu.",
    "Udah mam belum? Ini bukan basa-basi, ini survei penting dari orang yang sayang.",
    "Hai. Nggak ada keperluan khusus, cuma pengen jadi notifikasi pertama yang bikin kamu senyum hari ini.",
    "Bebi, cuaca hari ini biasa aja, tapi kalau kamu bales chat ini, langsung cerah.",
    "Aku lagi di tengah hari yang sibuk, tapi selalu ada jeda buat satu hal: nanya kabar kamu.",
    "Kamu tahu nggak, chat kamu itu kayak tombol pause — dunia boleh ribut, asal ada pesan dari kamu, semuanya jadi pelan dan tenang.",
    "Misi hari ini: bikin Bebi senyum minimal tiga kali. Chat ini percobaan pertama.",
    "Udah num belum? Ingat, badan yang bahagia itu badan yang cukup minum. Cerewetku ini bentuk sayang versi cair.",
    "Bebi, kalau hari ini ada yang bikin kamu sebel, ceritain ke aku. Aku siap jadi tempat sampah emosi paling setia.",
    "Barusan aku dengar lagu dan liriknya tentang kamu semua. Oke, mungkin nggak semua, tapi kepalaku yang bikin begitu.",
    "Hai, Bebi. Aku cuma mau bilang: kamu kepikiran terus. Udah, itu aja. Lanjut aktivitas, jangan senyum-senyum sendiri.",
    "Gimana tidurmu semalam? Mimpi apa? Kalau nggak mimpi aku, malam ini aku pesan tempat di mimpi kamu.",
    "Bebi, ada kabar baik: hari ini aku masih sayang kamu. Ada kabar lebih baik: besok juga. Kabar terbaik: seterusnya.",
    "Lagi di mana? Bukan mau ngontrol, cuma mau mastiin koordinat orang favoritku aman.",
    "Chat ini dikirim dengan teknologi canggih bernama kangen. Mohon dibalas dengan teknologi bernama sayang.",
    "Bebi, jangan lupa istirahat di sela-sela sibukmu. Aku titip badanmu ke kamu, jaga baik-baik ya, itu kesayanganku."
  ,
    "Halo, Bebi. Ini pesan pembuka resmi sebelum bobok: tidak ada agenda, cuma mau memastikan orang favoritku sudah senyum minimal sekali.",
    "Halo halo. Ini Farhan, melaporkan diri dari halte bus. Kondisi: sehat, kenyang, dan kangennya di atas rata-rata. Minta izin lanjut sayang, izin diberikan sendiri.",
    "Bebi, kabar darurat: stok tutu di kulkas Bubu habis dan Dudu lagi di jalan beli. Sementara itu, kabar daruratku: stok sabarku nunggu balasanmu juga menipis. Balas ya.",
    "Pagi/siang/malam (sesuaikan sendiri ya, aku fleksibel): ada laporan penting — aku kangen. Sekian, terima kasih, laporan selesai. Boleh dibalas pakai stiker Bubu yang paling gemas.",
    "Tes, tes. Satu dua tiga. Kalau pesan ini terbaca jelas, berarti sinyal hatiku sampai. Balas \"jelas\" kalau kamu juga sayang. Aturan mainnya begitu, aku yang buat.",
    "Halo, Bebi. Ini pesan pembuka resmi besok pagi: tidak ada agenda, cuma mau memastikan orang favoritku sudah minum air.",
    "Halo, Bebi. Ini pesan pembuka resmi sekarang juga: tidak ada agenda, cuma mau memastikan orang favoritku sudah ingat kalau dia disayang.",
    "Aku buka obrolan ini dengan pertanyaan penting: pe yuk dulu atau cerita dulu? Jawabanmu menentukan langkahku berikutnya.",
    "Pembuka obrolan pas hujan turun: tidak ada berita besar, cuma berita tetap — aku sayang kamu, edisi diperbarui setiap hari tanpa perlu unduh ulang.",
    "Hei, Putri Manyun. Laporan cuaca dari tempatku: malam berbintang, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Hei, Nyonya Scrunch. Laporan cuaca dari tempatku: pelangi sore, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Halo, Bebi. Ini pesan pembuka resmi pas hujan turun: tidak ada agenda, cuma mau memastikan orang favoritku sudah mam.",
    "Hei, Komandan Kangen. Laporan cuaca dari tempatku: hujan gerimis, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Chat ini dibuka dengan resmi oleh Dudu cabang manusia. Agenda: menanyakan kabar anak bulu. Rapat dimulai, silakan bicara.",
    "Hei, Ratu Rebahan. Laporan cuaca dari tempatku: rintik hujan, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Aku buka obrolan ini dengan pertanyaan penting: sudah mam belum? Jawabanmu menentukan langkahku berikutnya.",
    "Aku buka obrolan ini dengan pertanyaan penting: hari ini mood-nya skala berapa? Jawabanmu menentukan langkahku berikutnya.",
    "Halo dari rumah makan padang — aku cuma mau bilang: rinduku sudah di level harus dilaporkan. Balas ya, biar resmi.",
    "Halo dari tepi sawah — aku cuma mau bilang: kamu kepikiran terus dari tadi. Balas ya, biar resmi.",
    "Pembuka obrolan habis mam nanti: tidak ada berita besar, cuma berita tetap — aku sayang kamu, edisi diperbarui setiap hari tanpa perlu unduh ulang.",
    "Hei, Nona Tutu. Laporan cuaca dari tempatku: siang yang terik, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Hei, Pemilik Senyum Braga. Laporan cuaca dari tempatku: hujan deras, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Halo dari teras rumah — aku cuma mau bilang: aku barusan lihat stiker Bubu dan langsung ingat kamu. Balas ya, biar resmi.",
    "Chat ini dibuka dengan resmi oleh Dudu cabang manusia. Agenda: mengantar satu peyukan virtual. Rapat dimulai, silakan bicara.",
    "Chat ini dibuka dengan resmi oleh Dudu cabang manusia. Agenda: mengingatkan bahwa kamu disayang. Rapat dimulai, silakan bicara.",
    "Halo dari Dago — aku cuma mau bilang: hari ini belum lengkap tanpa kabarmu. Balas ya, biar resmi.",
    "Halo dari pasar malam — aku cuma mau bilang: rinduku sudah di level harus dilaporkan. Balas ya, biar resmi.",
    "Hei, Ratu Manyun. Laporan cuaca dari tempatku: cerah setelah hujan, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Halo halo. Ini Farhan, melaporkan diri dari rumah makan padang. Kondisi: sehat, kenyang, dan kangennya di atas rata-rata. Minta izin lanjut sayang, izin diberikan sendiri.",
    "Halo halo. Ini Farhan, melaporkan diri dari taman safari mini. Kondisi: sehat, kenyang, dan kangennya di atas rata-rata. Minta izin lanjut sayang, izin diberikan sendiri.",
    "Hei, Duta Senyum. Laporan cuaca dari tempatku: angin sore, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Hei, Bos Tutu. Laporan cuaca dari tempatku: hujan deras, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Halo dari taman safari mini — aku cuma mau bilang: kamu kepikiran terus dari tadi. Balas ya, biar resmi.",
    "Hei, Bos Kecil. Laporan cuaca dari tempatku: embun pagi, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Hei, Bebi Bubu. Laporan cuaca dari tempatku: cerah ceria, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Chat ini dibuka dengan resmi oleh Dudu cabang manusia. Agenda: memastikan Bebi baik-baik saja. Rapat dimulai, silakan bicara.",
    "Hei, Ratu Manyun. Laporan cuaca dari tempatku: mendung manja, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Hei, Komandan Manja. Laporan cuaca dari tempatku: subuh yang sejuk, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Halo halo. Ini Farhan, melaporkan diri dari food court mall. Kondisi: sehat, kenyang, dan kangennya di atas rata-rata. Minta izin lanjut sayang, izin diberikan sendiri.",
    "Halo, Bebi. Ini pesan pembuka resmi habis mam nanti: tidak ada agenda, cuma mau memastikan orang favoritku sudah minum air.",
    "Hei, Mayor Gemas. Laporan cuaca dari tempatku: senja keemasan, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Hei, Kapten Bobok. Laporan cuaca dari tempatku: kabut tipis, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Halo dari taman safari mini — aku cuma mau bilang: aku barusan lihat stiker Bubu dan langsung ingat kamu. Balas ya, biar resmi.",
    "Halo halo. Ini Farhan, melaporkan diri dari kafe kecil di pojok jalan. Kondisi: sehat, kenyang, dan kangennya di atas rata-rata. Minta izin lanjut sayang, izin diberikan sendiri.",
    "Halo, Bebi. Ini pesan pembuka resmi habis mam nanti: tidak ada agenda, cuma mau memastikan orang favoritku sudah senyum minimal sekali.",
    "Halo dari kafe kecil di pojok jalan — aku cuma mau bilang: rinduku sudah di level harus dilaporkan. Balas ya, biar resmi.",
    "Halo halo. Ini Farhan, melaporkan diri dari warung bakso langganan kita. Kondisi: sehat, kenyang, dan kangennya di atas rata-rata. Minta izin lanjut sayang, izin diberikan sendiri.",
    "Halo dari food court mall — aku cuma mau bilang: aku barusan lihat stiker Bubu dan langsung ingat kamu. Balas ya, biar resmi.",
    "Halo dari warung bakso langganan kita — aku cuma mau bilang: aku barusan lihat stiker Bubu dan langsung ingat kamu. Balas ya, biar resmi.",
    "Hei, Mayor Manis. Laporan cuaca dari tempatku: berangin sepoi, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Hei, Kapten Peyuk. Laporan cuaca dari tempatku: mendung galau, dan laporan hati: kangen kategori sedang menuju berat. Mohon segera ditindaklanjuti dengan balasan chat.",
    "Halo dari taman safari mini — aku cuma mau bilang: rinduku sudah di level harus dilaporkan. Balas ya, biar resmi.",
    "Halo dari kafe kecil di pojok jalan — aku cuma mau bilang: kamu kepikiran terus dari tadi. Balas ya, biar resmi.",
    "Halo dari warung bakso langganan kita — aku cuma mau bilang: kamu kepikiran terus dari tadi. Balas ya, biar resmi.",
    "Halo dari warung bakso langganan kita — aku cuma mau bilang: rinduku sudah di level harus dilaporkan. Balas ya, biar resmi.",
    "Halo dari rumah makan padang — aku cuma mau bilang: kamu kepikiran terus dari tadi. Balas ya, biar resmi.",
    "Halo dari kafe kecil di pojok jalan — aku cuma mau bilang: aku barusan lihat stiker Bubu dan langsung ingat kamu. Balas ya, biar resmi.",
    "Halo dari food court mall — aku cuma mau bilang: rinduku sudah di level harus dilaporkan. Balas ya, biar resmi.",
    "Halo dari food court mall — aku cuma mau bilang: kamu kepikiran terus dari tadi. Balas ya, biar resmi.",
    "Halo dari kafe kecil di pojok jalan — aku cuma mau bilang: hari ini belum lengkap tanpa kabarmu. Balas ya, biar resmi.",
    "Pesan pembuka ini disponsori oleh rasa kangen yang tidak tahu malu. Isinya: halo, Bebi — apa kabar hatimu hari ini?",
    "Pesan pembuka ini disponsori oleh rasa kangen yang tidak tahu malu. Isinya: halo, Bebi — sudah senyum belum — kalau belum, ini pemicunya?",
    "Halo, ini aku lagi. Alasan membuka chat hari ini: mau memastikan kamu sudah mam. Pilih sendiri alasan favoritmu, semuanya benar.",
    "Halo, ini aku lagi. Alasan membuka chat malam ini: tidak ada alasan — memang maunya begitu. Pilih sendiri alasan favoritmu, semuanya benar.",
    "Pesan pembuka ini disponsori oleh rasa kangen yang tidak tahu malu. Isinya: halo, Bebi — aku di sini, seperti biasa, buatmu?",
    "Pesan pembuka ini disponsori oleh rasa kangen yang tidak tahu malu. Isinya: halo, Bebi — cerita dulu, yang paling seru hari ini apa?",
    "Halo, ini aku lagi. Alasan membuka chat besok pagi: stok kangen sudah penuh. Pilih sendiri alasan favoritmu, semuanya benar.",
    "Halo, ini aku lagi. Alasan membuka chat habis mam nanti: barusan lihat hal yang mengingatkanku padamu. Pilih sendiri alasan favoritmu, semuanya benar.",
    "Halo, ini aku lagi. Alasan membuka chat habis mam nanti: stok kangen sudah penuh. Pilih sendiri alasan favoritmu, semuanya benar.",
    "Halo, ini aku lagi. Alasan membuka chat pas hujan turun: barusan lihat hal yang mengingatkanku padamu. Pilih sendiri alasan favoritmu, semuanya benar.",
    "Halo, Komandan Manja. Chat ini dibuka tanpa agenda — agenda akan muncul sendiri begitu kamu membalas, karena semua obrolan denganmu selalu menemukan jalannya ke hal-hal seru.",
    "Membuka chat ini karena aku baru makan enak dan langsung ingat kamu. Jadi begini ceritanya...",
    "Membuka chat ini karena hari ini terlalu bagus buat tidak dibagi ke kamu. Jadi begini ceritanya...",
    "Membuka chat ini karena ada stiker Bubu baru yang harus kamu lihat. Jadi begini ceritanya...",
    "Membuka chat ini karena lagu kita terputar acak dan aku tidak kuat menahan kangen. Jadi begini ceritanya..."
  ],
  menuMam: [
    "Menu mam hari ini: bakso langganan kita, es teh manis, plus kamu di seberang meja. Itu menu paling lengkap.",
    "Hari ini kita mam bubur ayam pakai sate usus, duduknya di tempat biasa — yang penting ngobrolnya lama.",
    "Menu spesial: nasi padang rendang, kamu ambil kuahnya banyak-banyak kayak biasa. Aku yang bayar, kamu yang bahagia.",
    "Mam siang ini: mie ayam bakso, pangsitnya buat aku, senyumnya buat aku juga. Adil kan?",
    "Hari ini cheat day: martabak manis cokelat keju buat kita berdua. Dietnya mulai besok, seperti biasa, selalu besok.",
    "Menu mam malem: sate ayam madura, lontongnya dua, ceritanya panjang. Pulang-pulang hati kenyang juga.",
    "Bebi lagi pengen apa? Sebut aja, aku yang nyari, aku yang anter, aku yang nemenin mam. Kamu tugasnya menikmati.",
    "Menu hari ini: ayam geprek level yang kamu kuat, es jeruk segar, dan aku yang siap ngasih minum pas kamu kepedesan.",
    "Kita masak bareng hari ini: kamu yang arahin, aku yang eksekusi. Hasilnya enak atau nggak, ketawanya dijamin ada.",
    "Mam hari ini: gado-gado langganan, kerupuknya ekstra. Sederhana, tapi sama kamu selalu terasa spesial.",
    "Menu penutup wajib: es cendol atau es campur, diminum pelan-pelan sambil cerita hari ini ngapain aja.",
    "Hari ini kita coba tempat baru yang kemarin kamu tunjuk itu. Kalau enak, jadi langganan. Kalau nggak, jadi cerita.",
    "Mam siang: soto ayam kuah bening, sambalnya dikit aja, perasan jeruknya yang banyak — persis kayak yang kamu suka.",
    "Menu mam spesial akhir pekan: nasi liwet, ayam goreng, lalapan, sambal terasi. Makan di rumah, santai, nggak buru-buru.",
    "Bebi, hari ini jangan skip mam siang ya. Perut kosong bikin hati gampang sedih — dan aku nggak mau kamu sedih.",
    "Menu hari ini dari aku: apa pun yang kamu mau, di mana pun kamu mau, selama sama aku. Itu menunya, titik.",
    "Sarapan besok pagi: roti bakar cokelat + susu hangat, kita mam sambil nonton beruang kartun favoritmu. Deal?",
    "Mam malem ini: indomie kuah telur kornet, dimakan pas hujan, berdua satu panci. Menu sederhana juara satu."
  ,
    "Menu mam pagi ini: klepon buat kamu, roti bakar cokelat buat aku, dan lemon tea dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Pengumuman dapur: hari ini menunya kolak pisang. Dilarang skip, dilarang bilang \"nanti saja\" — perut Bebi adalah prioritas nasional rumah tangga ini.",
    "Kalau Bebi bingung mau mam apa, tutup mata dan pilih nomor: satu seblak, dua serabi, tiga nasi liwet. Semua jawabannya benar selama kita mamnya berdua.",
    "Mam yang banyak ya, Bebi. Kamu butuh tenaga buat beraktivitas — dan buat meyuk aku nanti, itu juga butuh tenaga besar.",
    "Menu mam habis mam nanti: asinan buat kamu, sate padang buat aku, dan es teh manis dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Dessert hari ini: es teler — manis, tapi tetap kalah manis dari yang lagi baca menu ini.",
    "Menu mam sore ini: pecel lele buat kamu, gado-gado buat aku, dan es jeruk dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Hari ini chef Dudu menyajikan: mie goreng jawa dengan cinta ekstra. Bubu sudah coba dan kasih dua jempol. Giliran kamu menilai, Bebi — nilainya pasti tinggi, chef-nya aku soalnya.",
    "Rekomendasi mam: lemon tea di kafe kecil di pojok jalan. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam sebelum bobok: kue cubit buat kamu, kwetiau goreng buat aku, dan wedang ronde dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: brownies di jembatan tua. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: ayam goreng tepung di museum. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: seblak di pasar malam. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam hari ini: cokelat panas buat kamu, puding cokelat buat aku, dan es campur dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam hari ini: kue cubit buat kamu, ramen buat aku, dan jus alpukat dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: roti bakar cokelat di bioskop. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: jus alpukat di kebun binatang. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: es teh manis di toko buku. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam pagi ini: donat gula buat kamu, seblak buat aku, dan es cendol dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam malam ini: brownies buat kamu, ayam bakar buat aku, dan susu cokelat dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: nasi uduk di stasiun. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: cendol dawet di taman bunga. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: susu segar di balkon kos. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: smoothies stroberi di perpustakaan. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam pas hujan turun: rujak buah buat kamu, iga bakar buat aku, dan susu segar dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam habis mam nanti: kwetiau goreng buat kamu, burger buat aku, dan cokelat panas dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam sekarang juga: gudeg buat kamu, martabak telur buat aku, dan bandrek dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: pecel lele di angkringan. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: burger di teras rumah. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam malam ini: sushi buat kamu, nasi uduk buat aku, dan matcha latte dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: bakmi di tepi sawah. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: salad buah di bukit kecil. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: mie goreng jawa di taman bermain. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: es doger di galeri seni. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam besok pagi: waffle buat kamu, pempek buat aku, dan susu segar dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam sore ini: kwetiau goreng buat kamu, pizza buat aku, dan jus mangga dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam pas hujan turun: mie goreng jawa buat kamu, martabak manis buat aku, dan susu jahe dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam siang ini: bubur kacang hijau buat kamu, pizza buat aku, dan es teh manis dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam malam ini: teh tarik buat kamu, susu jahe buat aku, dan jus alpukat dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam akhir pekan ini: wedang ronde buat kamu, ramen buat aku, dan es campur dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam sekarang juga: kerak telor buat kamu, soto ayam buat aku, dan boba susu dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam hari ini: lemon tea buat kamu, ayam geprek buat aku, dan matcha latte dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam nanti malam: pizza buat kamu, lontong sayur buat aku, dan es teler dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: kerak telor di warung bakso langganan kita. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam sekarang juga: kopi susu buat kamu, batagor buat aku, dan es kelapa muda dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: lontong sayur di Lembang. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam besok pagi: salad buah buat kamu, sate ayam buat aku, dan jus mangga dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam habis mam nanti: pempek buat kamu, pecel lele buat aku, dan jus mangga dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam pas hujan turun: bakmi buat kamu, sop iga buat aku, dan es teh manis dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam akhir pekan ini: iga bakar buat kamu, batagor buat aku, dan bandrek dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam nanti malam: bakso buat kamu, pisang goreng buat aku, dan lemon tea dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam akhir pekan ini: nasi goreng buat kamu, pisang goreng buat aku, dan teh tarik dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam besok pagi: kwetiau goreng buat kamu, mie goreng jawa buat aku, dan es jeruk dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam pas hujan turun: sate ayam buat kamu, siomay buat aku, dan air kelapa dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam sebelum bobok: onde-onde buat kamu, ayam betutu buat aku, dan es cendol dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: donat gula di Braga. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam pas hujan turun: jus mangga buat kamu, nasi padang buat aku, dan es teler dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: batagor di food court mall. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam sore ini: cendol dawet buat kamu, spaghetti buat aku, dan lemon tea dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: sate kambing di halte bus. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam pagi ini: burger buat kamu, martabak manis buat aku, dan air kelapa dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam sebelum bobok: susu cokelat hangat buat kamu, nasi padang buat aku, dan jus alpukat dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam akhir pekan ini: gudeg buat kamu, rujak buah buat aku, dan air kelapa dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: cokelat panas di taman safari mini. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam sore ini: mie ayam buat kamu, kue cubit buat aku, dan es teler dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam siang ini: pancake buat kamu, wedang ronde buat aku, dan teh tarik dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam habis mam nanti: rawon buat kamu, dimsum buat aku, dan boba susu dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam akhir pekan ini: donat gula buat kamu, STMJ buat aku, dan lemon tea dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: susu cokelat hangat di kebun teh. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam sekarang juga: teh tarik buat kamu, puding cokelat buat aku, dan air kelapa dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: martabak telur di kaki gunung. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam besok pagi: rawon buat kamu, kolak pisang buat aku, dan matcha latte dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: sop iga di kedai kopi. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: es kelapa muda di warung tenda. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Rekomendasi mam: pizza di rooftop gedung. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam pagi ini: susu cokelat hangat buat kamu, siomay buat aku, dan es teler dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam pas hujan turun: indomie kuah buat kamu, roti bakar cokelat buat aku, dan wedang ronde dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam nanti malam: bubur ayam buat kamu, nasi padang buat aku, dan es kelapa muda dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam sebelum bobok: sop iga buat kamu, serabi buat aku, dan jus mangga dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: pancake di pinggir pantai. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam malam ini: sop iga buat kamu, kolak pisang buat aku, dan cokelat panas dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam sore ini: puding cokelat buat kamu, soto ayam buat aku, dan jus alpukat dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam akhir pekan ini: kerak telor buat kamu, bakmi buat aku, dan cokelat panas dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: kue cubit di dermaga. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam besok pagi: indomie kuah buat kamu, mie ayam buat aku, dan teh tarik dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Rekomendasi mam: wedang ronde di Dago. Bintang lima bukan karena makanannya saja — karena yang duduk di seberangku kamu.",
    "Menu mam sore ini: nasi uduk buat kamu, smoothies stroberi buat aku, dan susu segar dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam siang ini: kolak pisang buat kamu, sate padang buat aku, dan bandrek dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam sebelum bobok: pecel lele buat kamu, rawon buat aku, dan air kelapa dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam akhir pekan ini: soto ayam buat kamu, susu jahe buat aku, dan es teh manis dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam pas hujan turun: smoothies stroberi buat kamu, spaghetti buat aku, dan bandrek dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam pagi ini: pisang goreng buat kamu, bubur kacang hijau buat aku, dan susu jahe dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam sekarang juga: es teh manis buat kamu, roti bakar cokelat buat aku, dan jus alpukat dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam habis mam nanti: iga bakar buat kamu, cireng buat aku, dan air kelapa dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam sebelum bobok: pancake buat kamu, martabak manis buat aku, dan lemon tea dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Dessert hari ini: puding cokelat — manis, tapi tetap kalah manis dari yang lagi baca menu ini.",
    "Menu mam akhir pekan ini: bandrek buat kamu, puding cokelat buat aku, dan jus mangga dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Pengumuman dapur: sebelum bobok menunya susu segar. Dilarang skip, dilarang bilang \"nanti saja\" — perut Bebi adalah prioritas nasional rumah tangga ini.",
    "Hari ini chef Dudu menyajikan: es doger dengan cinta ekstra. Bubu sudah coba dan kasih dua jempol. Giliran kamu menilai, Bebi — nilainya pasti tinggi, chef-nya aku soalnya.",
    "Kalau Bebi bingung mau mam apa, tutup mata dan pilih nomor: satu ayam geprek, dua asinan, tiga rujak buah. Semua jawabannya benar selama kita mamnya berdua.",
    "Kalau Bebi bingung mau mam apa, tutup mata dan pilih nomor: satu cireng, dua es teler, tiga tahu gejrot. Semua jawabannya benar selama kita mamnya berdua.",
    "Pengumuman dapur: sekarang juga menunya burger. Dilarang skip, dilarang bilang \"nanti saja\" — perut Bebi adalah prioritas nasional rumah tangga ini.",
    "Menu mam besok pagi: brownies buat kamu, ketoprak buat aku, dan es cendol dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Kalau Bebi bingung mau mam apa, tutup mata dan pilih nomor: satu es cendol, dua pizza, tiga sate padang. Semua jawabannya benar selama kita mamnya berdua.",
    "Menu mam malam ini: sate padang buat kamu, rendang buat aku, dan es teler dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam besok pagi: ayam goreng tepung buat kamu, cendol dawet buat aku, dan kopi susu dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Kalau Bebi bingung mau mam apa, tutup mata dan pilih nomor: satu kolak pisang, dua martabak telur, tiga es teler. Semua jawabannya benar selama kita mamnya berdua.",
    "Pengumuman dapur: habis mam nanti menunya bandrek. Dilarang skip, dilarang bilang \"nanti saja\" — perut Bebi adalah prioritas nasional rumah tangga ini.",
    "Kalau Bebi bingung mau mam apa, tutup mata dan pilih nomor: satu pecel lele, dua bakmi, tiga puding cokelat. Semua jawabannya benar selama kita mamnya berdua.",
    "Pengumuman dapur: sore ini menunya iga bakar. Dilarang skip, dilarang bilang \"nanti saja\" — perut Bebi adalah prioritas nasional rumah tangga ini.",
    "Kalau Bebi bingung mau mam apa, tutup mata dan pilih nomor: satu kerak telor, dua bakso, tiga nasi goreng. Semua jawabannya benar selama kita mamnya berdua.",
    "Menu mam sebelum bobok: sop iga buat kamu, pecel lele buat aku, dan teh tarik dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Kalau Bebi bingung mau mam apa, tutup mata dan pilih nomor: satu pancake, dua capcay, tiga cireng. Semua jawabannya benar selama kita mamnya berdua.",
    "Pengumuman dapur: akhir pekan ini menunya brownies. Dilarang skip, dilarang bilang \"nanti saja\" — perut Bebi adalah prioritas nasional rumah tangga ini.",
    "Kalau Bebi bingung mau mam apa, tutup mata dan pilih nomor: satu es teler, dua pempek, tiga lemon tea. Semua jawabannya benar selama kita mamnya berdua.",
    "Kalau Bebi bingung mau mam apa, tutup mata dan pilih nomor: satu roti bakar cokelat, dua klepon, tiga waffle. Semua jawabannya benar selama kita mamnya berdua.",
    "Menu mam sore ini: pancake buat kamu, pizza buat aku, dan lemon tea dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Menu mam nanti malam: susu jahe buat kamu, es cendol buat aku, dan es teler dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu.",
    "Kalau Bebi bingung mau mam apa, tutup mata dan pilih nomor: satu donat gula, dua rendang, tiga ayam goreng tepung. Semua jawabannya benar selama kita mamnya berdua.",
    "Menu mam sore ini: susu cokelat hangat buat kamu, nasi uduk buat aku, dan bandrek dua gelas. Duduknya berhadapan — supaya aku bisa lihat kamu mam, bagian favoritku dari semua menu."
  ],
  cuacaHati: [
    "Cuaca hati hari ini: cerah berawan, dengan peluang sayang 100% dan angin sepoi bernama Bebi.",
    "Prakiraan hati: hujan rindu ringan sejak pagi, diperkirakan reda setelah satu pelukan virtual dari kamu.",
    "Cuaca hati: mendung mikirin kamu, tapi setiap ada chat darimu, mataharinya langsung nongol.",
    "Hari ini hati berawan manja — nggak sedih, cuma lagi pengen ditemenin kamu terus.",
    "Cuaca hati: badai kangen kategori tiga. Berlindunglah di tempat aman: di pikiranku, kamu selalu aman di sana.",
    "Prakiraan: suhu hati hangat 36 derajat, kelembapan penuh kenangan manis, tekanan udara stabil karena ada kamu.",
    "Cuaca hati hari ini cerah sekali. Penyebabnya satu: kamu. Selalu kamu, nggak pernah yang lain.",
    "Hati lagi gerimis tipis-tipis. Nggak apa-apa, gerimis juga bagian dari sayang — tandanya ada yang dikangeni.",
    "Cuaca hati: pelangi setelah hujan. Kemarin berat, hari ini ada kamu, semuanya jadi berwarna lagi.",
    "Prakiraan hati malam ini: langit jernih, bintang banyak, dan satu bulan bernama Bebi yang paling terang.",
    "Cuaca hati: panas membara — bukan karena cuaca, karena semangatku buat bikin kamu bahagia hari ini.",
    "Hari ini hati berkabut, jalannya pelan-pelan aja. Kamu pegang tanganku ya, biar nggak nyasar.",
    "Cuaca hati: salju lembut — tenang, damai, dan pengennya cuma rebahan sambil mikirin kamu.",
    "Prakiraan: angin kencang dari arah masa depan, membawa kabar baik buat kita berdua. Pegangan yang erat ya.",
    "Cuaca hati hari ini: hujan deras kebahagiaan, banjir senyum di mana-mana, dan aku nggak mau evakuasi.",
    "Hati lagi musim semi: semuanya tumbuh, semuanya mekar, dan bunganya semua bentuknya kayak kamu."
  ,
    "Kalau hati ini cuaca, kamu itu iklimnya: penentu semua musimku. Musim panas pas kamu semangat.",
    "BMKG hati melaporkan: ada tekanan rendah bernama rindu bergerak dari arah kamu. Diperkirakan reda total setelah satu panggilan suara atau satu peyukan langsung.",
    "Hari ini cuaca hati seperti cerah ceria: tenang dan bersahaja — persis seperti mood Bebi yang aku hafal di luar kepala.",
    "Prakiraan hati: peluang kangen di atas normal — disarankan membawa payung peyukan dan stok tutu yang cukup. Berlaku sampai kita ketemu.",
    "Cuaca hati pagi ini: cerah ceria di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Hari ini cuaca hati seperti hujan gerimis: agak drama tapi lucu — persis seperti mood Bebi yang aku hafal di luar kepala.",
    "Hari ini cuaca hati seperti siang yang terik: tidak bisa ditebak tapi selalu indah — persis seperti mood Bebi yang aku hafal di luar kepala.",
    "Kalau hati ini cuaca, kamu itu iklimnya: penentu semua musimku. Musim apa pun jadi favoritku kalau ada kamu.",
    "Laporan cuaca hati dari stasiun pengamatan Farhan: suhu hangat stabil — penyebab utamanya satu stasiun bernama Bebi yang tidak pernah berhenti bersinar.",
    "Prakiraan seminggu ke depan: cerah karena ada rencana berdua — dengan catatan: semua prakiraan membaik drastis setiap kamu membalas chat.",
    "Hari ini cuaca hati seperti subuh yang sejuk: pelan-pelan jadi cerah — persis seperti mood Bebi yang aku hafal di luar kepala.",
    "Prakiraan seminggu ke depan: hangat karena kabarmu rutin datang — dengan catatan: semua prakiraan membaik drastis setiap kamu membalas chat.",
    "Cuaca hati siang ini: mendung manja di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Cuaca hati pas hujan turun: subuh yang sejuk di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Prakiraan seminggu ke depan: berbunga karena senyummu — dengan catatan: semua prakiraan membaik drastis setiap kamu membalas chat.",
    "Kalau cuaca hati bisa dipesan, aku pesan yang seperti nanti malam ini selamanya: ada kamu di dalamnya, titik. Cuaca lain boleh berganti, yang ini jangan.",
    "Kalau hati ini cuaca, kamu itu iklimnya: penentu semua musimku. Musim hujan pas kamu jauh.",
    "Hari ini hatiku seperti langit di taman bunga pas subuh yang sejuk: agak mendung tapi tetap hangat.",
    "Cuaca hati habis mam nanti: berangin sepoi di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Kalau hati ini cuaca, kamu itu iklimnya: penentu semua musimku. Musim semi pas kamu senyum.",
    "Hari ini hatiku seperti langit di bioskop pas subuh yang sejuk: cerah dengan awan berbentuk kamu.",
    "Hari ini hatiku seperti langit di kedai kopi pas embun pagi: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di galeri seni pas senja keemasan: cerah dengan awan berbentuk kamu.",
    "Hari ini hatiku seperti langit di kebun binatang pas cerah ceria: tidak sempurna, tapi indah.",
    "Cuaca hati malam ini: rintik hujan di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Hari ini hatiku seperti langit di food court mall pas mendung manja: agak mendung tapi tetap hangat.",
    "Hari ini hatiku seperti langit di kaki gunung pas berangin sepoi: agak mendung tapi tetap hangat.",
    "Hari ini hatiku seperti langit di museum pas mendung galau: biasa saja sampai kamu muncul.",
    "Hari ini hatiku seperti langit di rooftop gedung pas angin sore: biasa saja sampai kamu muncul.",
    "Hari ini hatiku seperti langit di pinggir pantai pas senja keemasan: agak mendung tapi tetap hangat.",
    "Hari ini hatiku seperti langit di bukit kecil pas cerah ceria: biasa saja sampai kamu muncul.",
    "Hari ini hatiku seperti langit di warung bakso langganan kita pas embun pagi: agak mendung tapi tetap hangat.",
    "Hari ini hatiku seperti langit di taman kota pas malam berbintang: cerah dengan awan berbentuk kamu.",
    "Hari ini hatiku seperti langit di angkringan pas subuh yang sejuk: biasa saja sampai kamu muncul.",
    "Hari ini hatiku seperti langit di rumah makan padang pas cerah setelah hujan: biasa saja sampai kamu muncul.",
    "Hari ini hatiku seperti langit di halte bus pas pelangi sore: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di teras rumah pas hujan gerimis: agak mendung tapi tetap hangat.",
    "Hari ini hatiku seperti langit di stasiun pas subuh yang sejuk: tidak sempurna, tapi indah.",
    "Cuaca hati sebelum bobok: pelangi sore di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Cuaca hati besok pagi: malam berbintang di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Hari ini hatiku seperti langit di angkringan pas cerah ceria: cerah dengan awan berbentuk kamu.",
    "Cuaca hati akhir pekan ini: hujan gerimis di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Hari ini hatiku seperti langit di tepi danau pas senja keemasan: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di pasar tradisional pas cerah setelah hujan: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di warung tenda pas pelangi sore: agak mendung tapi tetap hangat.",
    "Hari ini hatiku seperti langit di rumah makan padang pas embun pagi: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di warung kopi pas siang yang terik: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di teras rumah pas kabut tipis: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di toko buku pas rintik hujan: cerah dengan awan berbentuk kamu.",
    "Hari ini hatiku seperti langit di tepi sawah pas rintik hujan: biasa saja sampai kamu muncul.",
    "Hari ini hatiku seperti langit di pinggir pantai pas cerah setelah hujan: agak mendung tapi tetap hangat.",
    "Hari ini hatiku seperti langit di stasiun pas malam berbintang: agak mendung tapi tetap hangat.",
    "Hari ini hatiku seperti langit di Kota Tua pas berangin sepoi: tidak sempurna, tapi indah.",
    "Cuaca hati nanti malam: siang yang terik di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Hari ini hatiku seperti langit di kebun binatang pas embun pagi: agak mendung tapi tetap hangat.",
    "Cuaca hati sekarang juga: angin sore di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Hari ini hatiku seperti langit di kedai kopi pas hujan deras: agak mendung tapi tetap hangat.",
    "Hari ini hatiku seperti langit di alun-alun pas mendung galau: agak mendung tapi tetap hangat.",
    "Cuaca hati hari ini: senja keemasan di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Hari ini hatiku seperti langit di Braga pas angin sore: cerah dengan awan berbentuk kamu.",
    "Hari ini hatiku seperti langit di stasiun pas hujan deras: biasa saja sampai kamu muncul.",
    "Hari ini hatiku seperti langit di kedai kopi pas pelangi sore: biasa saja sampai kamu muncul.",
    "Cuaca hati sebelum bobok: cerah setelah hujan di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Hari ini hatiku seperti langit di perpustakaan pas mendung manja: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di dermaga pas mendung galau: cerah dengan awan berbentuk kamu.",
    "Hari ini hatiku seperti langit di galeri seni pas siang yang terik: agak mendung tapi tetap hangat.",
    "Hari ini hatiku seperti langit di tepi danau pas embun pagi: cerah dengan awan berbentuk kamu.",
    "Hari ini hatiku seperti langit di bukit kecil pas angin sore: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di pasar malam pas malam berbintang: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di taman bunga pas hujan deras: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di perpustakaan pas hujan deras: cerah dengan awan berbentuk kamu.",
    "Hari ini hatiku seperti langit di taman bermain pas hujan gerimis: cerah dengan awan berbentuk kamu.",
    "Hari ini hatiku seperti langit di food court mall pas berangin sepoi: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di bangku taman pas hujan gerimis: biasa saja sampai kamu muncul.",
    "Hari ini hatiku seperti langit di halte bus pas malam berbintang: biasa saja sampai kamu muncul.",
    "Cuaca hati habis mam nanti: cerah setelah hujan di luar, tapi di dalam sini hangat terus. Sumber kehangatannya satu: seseorang bernama Bebi yang tidak pernah absen dari pikiran.",
    "Hari ini hatiku seperti langit di bukit kecil pas berangin sepoi: cerah dengan awan berbentuk kamu.",
    "Hari ini hatiku seperti langit di warung tenda pas mendung galau: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di warung tenda pas kabut tipis: biasa saja sampai kamu muncul.",
    "Hari ini hatiku seperti langit di galeri seni pas hujan gerimis: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di dermaga pas senja keemasan: biasa saja sampai kamu muncul.",
    "Hari ini hatiku seperti langit di rumah makan padang pas kabut tipis: biasa saja sampai kamu muncul.",
    "Hari ini hatiku seperti langit di kafe kecil di pojok jalan pas embun pagi: tidak sempurna, tapi indah.",
    "Hari ini hatiku seperti langit di taman bunga pas siang yang terik: cerah dengan awan berbentuk kamu.",
    "Hari ini hatiku seperti langit di kebun binatang pas kabut tipis: cerah dengan awan berbentuk kamu.",
    "Hari ini cuaca hati seperti cerah setelah hujan: tidak bisa ditebak tapi selalu indah — persis seperti mood Bebi yang aku hafal di luar kepala."
  ],
  ramalan: [
    "Ramalan cinta hari ini: seseorang yang kamu sayang lagi mikirin kamu tepat di detik ini. Iya, aku. Selalu aku.",
    "Bintang-bintang bilang: hari ini ada senyum tak terduga buatmu. Kemungkinan besar sumbernya dari orang yang ngirim ramalan ini.",
    "Hari ini angka keberuntunganmu 23 — angka kita. Pakai buat hal baik, misalnya: senyum 23 kali, khusus buat aku.",
    "Ramalan: sebuah chat sederhana hari ini bakal berubah jadi obrolan panjang yang bikin susah tidur karena bahagia.",
    "Energi hari ini cocok buat memulai hal baru — kecuali satu hal yang nggak boleh diganti: pasanganmu. Yang itu permanen.",
    "Bulan lagi sejajar sama hatimu: keputusan yang kamu ambil hari ini bakal berbuah manis. Percaya proses, percaya aku juga.",
    "Ramalan cuaca hati: akan ada pelukan — kalau bukan yang asli, minimal yang virtual kelas satu dari aku.",
    "Hari ini semesta lagi baik: hal yang kemarin bikin kamu khawatir bakal kelihatan jauh lebih ringan.",
    "Kartu hari ini: Sang Penjaga — ada orang yang diam-diam selalu mastiin kamu mam, num, dan bobok bener. Kamu tahu orangnya.",
    "Ramalan: rezeki hari ini datang dalam bentuk kecil-kecil — tawa kecil, kabar kecil, dan sayang yang nggak pernah kecil.",
    "Hindari hari ini: overthinking sendirian. Anjurannya: cerita ke aku, kita pikirin berdua sampai enteng.",
    "Bintang jatuh semalam bawa pesan: keinginanmu yang paling sering kamu bisikkan lagi dalam perjalanan pulang. Sabar ya.",
    "Hari ini warna keberuntunganmu krem cokelat — warna kita, warna beruang kita. Pakai dan rasakan bedanya.",
    "Ramalan sore: ada cemilan enak yang akan mampir ke hidupmu. Dan seseorang yang pengen nemenin kamu ngabisin itu.",
    "Energi cinta hari ini 98%. Sisa 2% disisakan biar besok masih ada alasan buat naik lagi.",
    "Pesan semesta: orang yang tepat nggak akan bikin kamu nebak-nebak. Aku di sini, jelas, dan nggak berencana pergi.",
    "Hari ini cocok buat bilang kangen duluan. Jangan gengsi — yang di seberang sana juga lagi nahan kangen yang sama.",
    "Ramalan malam: tidurmu nyenyak, mimpimu manis, dan pagimu dibuka dengan pesan dari orang favoritmu.",
    "Satu hal akan jelas hari ini: seberapa jauh pun jaraknya, kamu selalu jadi pikiran pertamaku sebelum apa pun.",
    "Ramalan penutup: tahun ini, tahun depan, dan seterusnya — pemeran utama di semua ramalan baikmu tetap sama: kita."
  ,
    "Ramalan hari ini: kamu akan menerima peyukan mendadak dari orang yang paling sayang kamu. Petunjuk: orangnya lagi menulis ramalan ini.",
    "Kartu hari ini berkata: kesabaranmu akan dibayar lunas dengan tawa. Kartunya tidak pernah bohong soal kamu.",
    "Bintang-bintang sudah rapat semalam dan sepakat: Bebi akan dapat kabar baik dalam waktu dekat malam ini. Aku cuma menyampaikan hasil rapatnya.",
    "Ramalan cuaca hati versi peramal amatir: hujan gerimis dengan peluang dipeluk pasti. Peramalnya aku, dan ramalanku selalu kubuat jadi kenyataan sendiri.",
    "Bintang-bintang sudah rapat semalam dan sepakat: Bebi akan dimanjakan lebih dari biasanya pas hujan turun. Aku cuma menyampaikan hasil rapatnya.",
    "Bintang-bintang sudah rapat semalam dan sepakat: Bebi akan ketawa sampai perutnya sakit sebelum bobok. Aku cuma menyampaikan hasil rapatnya.",
    "Angka keberuntunganmu hari ini: 23 — angka kita, selalu.",
    "Kartu hari ini berkata: hari ini ada alasan baru buat senyum. Kartunya tidak pernah bohong soal kamu.",
    "Angka keberuntunganmu hari ini: 1 — satu hati, satu tujuan: kamu.",
    "Kartu hari ini berkata: seseorang sedang merencanakan hal manis buatmu. Kartunya tidak pernah bohong soal kamu.",
    "Kartu hari ini berkata: yang kamu tunggu sedang dalam perjalanan. Kartunya tidak pernah bohong soal kamu.",
    "Angka keberuntunganmu hari ini: 2 — karena kita berdua, tidak pernah sendiri.",
    "Angka keberuntunganmu hari ini: 100 — persen sayangku, tanpa diskon.",
    "Bintang-bintang sudah rapat semalam dan sepakat: Bebi akan bersinar lebih terang dari biasanya habis mam nanti. Aku cuma menyampaikan hasil rapatnya.",
    "Ramalan cuaca hati versi peramal amatir: embun pagi dengan peluang dipeluk tidak terhindarkan. Peramalnya aku, dan ramalanku selalu kubuat jadi kenyataan sendiri.",
    "Kartu keberuntunganmu hari ini bergambar tutu hangat mengepul — artinya jelas: hari ini urusan sayang-menyayang berpihak padamu.",
    "Ramalan besok pagi: kamu akan menerima kabar yang membuatmu lega. Sumber ramalan: aku, peramal amatir dengan rekam jejak selalu berharap yang terbaik buatmu.",
    "Kartu keberuntunganmu hari ini bergambar dua beruang di bawah satu payung — artinya jelas: hari ini urusan sayang-menyayang berpihak padamu.",
    "Kartu keberuntunganmu hari ini bergambar Bubu memeluk Dudu — artinya jelas: hari ini urusan sayang-menyayang berpihak padamu.",
    "Bintang jatuh semalam membawa pesan: \"Yang kamu jaga dengan sabar akan berbuah manis.\" Bintang itu jarang salah.",
    "Bintang jatuh semalam membawa pesan: \"Langkah kecilmu hari ini lebih besar dari yang kamu kira.\" Bintang itu jarang salah.",
    "Ramalan akhir pekan ini: kamu akan tertawa karena hal kecil yang bodoh. Sumber ramalan: aku, peramal amatir dengan rekam jejak selalu berharap yang terbaik buatmu.",
    "Ramalan hari ini: kamu akan menerima tawaran mam enak dari orang yang paling sayang kamu. Petunjuk: orangnya lagi menulis ramalan ini.",
    "Ramalan habis mam nanti: kamu akan diminta menemani mam enak. Sumber ramalan: aku, peramal amatir dengan rekam jejak selalu berharap yang terbaik buatmu.",
    "Ramalan habis mam nanti: kamu akan menerima kabar yang membuatmu lega. Sumber ramalan: aku, peramal amatir dengan rekam jejak selalu berharap yang terbaik buatmu.",
    "Bintang jatuh semalam membawa pesan: \"Kamu lebih dekat ke yang kamu mau daripada yang kamu rasakan.\" Bintang itu jarang salah.",
    "Bintang jatuh semalam membawa pesan: \"Ada orang yang sedang menyiapkan hal baik untukmu diam-diam.\" Bintang itu jarang salah.",
    "Ramalan cuaca hati versi peramal amatir: mendung galau dengan peluang dipeluk sangat tinggi. Peramalnya aku, dan ramalanku selalu kubuat jadi kenyataan sendiri.",
    "Ramalan sebelum bobok: kamu akan merasa bangga pada dirimu sendiri. Sumber ramalan: aku, peramal amatir dengan rekam jejak selalu berharap yang terbaik buatmu.",
    "Ramalan cuaca hati versi peramal amatir: cerah setelah hujan dengan peluang dipeluk tidak terhindarkan. Peramalnya aku, dan ramalanku selalu kubuat jadi kenyataan sendiri.",
    "Ramalan habis mam nanti: kamu akan merasa bangga pada dirimu sendiri. Sumber ramalan: aku, peramal amatir dengan rekam jejak selalu berharap yang terbaik buatmu.",
    "Bintang-bintang sudah rapat semalam dan sepakat: Bebi akan bersinar lebih terang dari biasanya akhir pekan ini. Aku cuma menyampaikan hasil rapatnya.",
    "Ramalan habis mam nanti: kamu akan tertawa karena hal kecil yang bodoh. Sumber ramalan: aku, peramal amatir dengan rekam jejak selalu berharap yang terbaik buatmu.",
    "Bintang-bintang sudah rapat semalam dan sepakat: Bebi akan ketawa sampai perutnya sakit habis mam nanti. Aku cuma menyampaikan hasil rapatnya.",
    "Ramalan lengkap akhir pekan ini: asmara — stabil dan hangat; selera mam — akan terpuaskan dengan baik; mood — naik turun seperti roller coaster kecil tapi berakhir dengan tawa. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Peramal di pasar tradisional membisikkan ini padaku: \"Orang yang kamu sayang akan membuatmu tertawa minggu ini.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Ramalan lengkap pagi ini: asmara — penuh kejutan manis; selera mam — akan terpuaskan dengan baik; mood — tenang dan damai. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Peramal di teras rumah membisikkan ini padaku: \"Seseorang sedang menyiapkan kejutan dengan sangat serius.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Ramalan lengkap sebelum bobok: asmara — sangat berpihak padamu; selera mam — ada makanan enak di depan mata; mood — naik turun seperti roller coaster kecil tapi berakhir dengan tawa. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Peramal di stasiun membisikkan ini padaku: \"Ada rencana yang akan berjalan lebih baik dari dugaanmu.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Ramalan lengkap sebelum bobok: asmara — penuh kejutan manis; selera mam — wajib coba yang baru; mood — naik turun seperti roller coaster kecil tapi berakhir dengan tawa. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Peramal di taman bunga membisikkan ini padaku: \"Kamu akan menerima perhatian kecil yang efeknya besar.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Ramalan lengkap siang ini: asmara — stabil dan hangat; selera mam — wajib coba yang baru; mood — naik turun seperti roller coaster kecil tapi berakhir dengan tawa. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap habis mam nanti: asmara — sangat berpihak padamu; selera mam — ada makanan enak di depan mata; mood — ceria di atas rata-rata. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap hari ini: asmara — sangat berpihak padamu; selera mam — ada makanan enak di depan mata; mood — tenang dan damai. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap habis mam nanti: asmara — penuh kejutan manis; selera mam — akan terpuaskan dengan baik; mood — naik turun seperti roller coaster kecil tapi berakhir dengan tawa. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap nanti malam: asmara — stabil dan hangat; selera mam — ada makanan enak di depan mata; mood — tenang dan damai. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap habis mam nanti: asmara — stabil dan hangat; selera mam — akan terpuaskan dengan baik; mood — ceria di atas rata-rata. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap malam ini: asmara — penuh kejutan manis; selera mam — ada makanan enak di depan mata; mood — ceria di atas rata-rata. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap habis mam nanti: asmara — penuh kejutan manis; selera mam — ada makanan enak di depan mata; mood — tenang dan damai. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap siang ini: asmara — stabil dan hangat; selera mam — akan terpuaskan dengan baik; mood — tenang dan damai. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap nanti malam: asmara — penuh kejutan manis; selera mam — akan terpuaskan dengan baik; mood — ceria di atas rata-rata. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap nanti malam: asmara — sangat berpihak padamu; selera mam — wajib coba yang baru; mood — tenang dan damai. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap sekarang juga: asmara — penuh kejutan manis; selera mam — ada makanan enak di depan mata; mood — naik turun seperti roller coaster kecil tapi berakhir dengan tawa. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap pagi ini: asmara — penuh kejutan manis; selera mam — wajib coba yang baru; mood — ceria di atas rata-rata. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Peramal di food court mall membisikkan ini padaku: \"Kamu akan menerima perhatian kecil yang efeknya besar.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Ramalan lengkap sebelum bobok: asmara — stabil dan hangat; selera mam — wajib coba yang baru; mood — ceria di atas rata-rata. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap malam ini: asmara — penuh kejutan manis; selera mam — wajib coba yang baru; mood — tenang dan damai. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap besok pagi: asmara — sangat berpihak padamu; selera mam — akan terpuaskan dengan baik; mood — tenang dan damai. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap pagi ini: asmara — stabil dan hangat; selera mam — ada makanan enak di depan mata; mood — ceria di atas rata-rata. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap habis mam nanti: asmara — stabil dan hangat; selera mam — wajib coba yang baru; mood — tenang dan damai. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap besok pagi: asmara — sangat berpihak padamu; selera mam — wajib coba yang baru; mood — ceria di atas rata-rata. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Ramalan lengkap sore ini: asmara — sangat berpihak padamu; selera mam — akan terpuaskan dengan baik; mood — naik turun seperti roller coaster kecil tapi berakhir dengan tawa. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Peramal di warung bakso langganan kita membisikkan ini padaku: \"Orang yang kamu sayang akan membuatmu tertawa minggu ini.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Peramal di kafe kecil di pojok jalan membisikkan ini padaku: \"Seseorang sedang menyiapkan kejutan dengan sangat serius.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Ramalan lengkap akhir pekan ini: asmara — sangat berpihak padamu; selera mam — akan terpuaskan dengan baik; mood — ceria di atas rata-rata. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Peramal di kafe kecil di pojok jalan membisikkan ini padaku: \"Kamu akan menerima perhatian kecil yang efeknya besar.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Ramalan lengkap habis mam nanti: asmara — stabil dan hangat; selera mam — ada makanan enak di depan mata; mood — naik turun seperti roller coaster kecil tapi berakhir dengan tawa. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Peramal di warung bakso langganan kita membisikkan ini padaku: \"Kamu akan menerima perhatian kecil yang efeknya besar.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Ramalan lengkap habis mam nanti: asmara — sangat berpihak padamu; selera mam — wajib coba yang baru; mood — naik turun seperti roller coaster kecil tapi berakhir dengan tawa. Semua ramalan ini diamini oleh Dudu, peramal cadangan.",
    "Peramal di food court mall membisikkan ini padaku: \"Seseorang sedang menyiapkan kejutan dengan sangat serius.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Peramal di taman safari mini membisikkan ini padaku: \"Seseorang sedang menyiapkan kejutan dengan sangat serius.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Peramal di taman safari mini membisikkan ini padaku: \"Orang yang kamu sayang akan membuatmu tertawa minggu ini.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Peramal di kafe kecil di pojok jalan membisikkan ini padaku: \"Orang yang kamu sayang akan membuatmu tertawa minggu ini.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Peramal di kafe kecil di pojok jalan membisikkan ini padaku: \"Ada rencana yang akan berjalan lebih baik dari dugaanmu.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Peramal di rumah makan padang membisikkan ini padaku: \"Kamu akan menerima perhatian kecil yang efeknya besar.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Peramal di warung bakso langganan kita membisikkan ini padaku: \"Seseorang sedang menyiapkan kejutan dengan sangat serius.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Peramal di rumah makan padang membisikkan ini padaku: \"Orang yang kamu sayang akan membuatmu tertawa minggu ini.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Peramal di food court mall membisikkan ini padaku: \"Orang yang kamu sayang akan membuatmu tertawa minggu ini.\" Aku sampaikan apa adanya — sisanya biar waktu yang membuktikan.",
    "Ramalan dari kartu bergambar Bubu menerima tutu: minggu ini ada tawa besar untukmu.",
    "Ramalan dari kartu bergambar Dudu memetik bunga: ada seseorang yang akan mengucapkan hal yang lama kamu tunggu.",
    "Ramalan dari kartu bergambar dua bintang berdampingan: yang kamu rencanakan diam-diam akan mulai terlihat hasilnya.",
    "Ramalan dari kartu bergambar Bubu menerima tutu: yang kamu rencanakan diam-diam akan mulai terlihat hasilnya.",
    "Ramalan dari kartu bergambar dua bintang berdampingan: keberuntunganmu sedang dalam perjalanan, agak lambat karena membawa banyak hal.",
    "Ramalan dari kartu bergambar dua beruang di bawah payung: keberuntunganmu sedang dalam perjalanan, agak lambat karena membawa banyak hal."
  ],
  gombal: [
    "Kamu tahu nggak, Bebi, bedanya kamu sama matahari? Matahari menyinari dunia, kamu menyinari duniaku. Dunia orang lain urusan mereka.",
    "Bebi, kamu itu kayak gravitasi — nggak kelihatan, tapi semua arahku selalu jatuh ke kamu.",
    "Kalau aku jadi superhero, kekuatanku pasti langsung lemah tiap kamu senyum. Kryptonite-ku pipimu.",
    "Kamu bukan Google, tapi semua yang aku cari ada di kamu. Termasuk yang aku nggak tahu aku cari.",
    "Bebi, cintaku ke kamu itu kayak utang negara — nggak akan pernah lunas dan terus bertambah tiap tahun.",
    "Kamu tahu kenapa aku nggak takut gelap? Karena senyummu selalu jadi lampunya. Klise, tapi beneran.",
    "Kalau kangen itu olahraga, aku udah atlet nasional gara-gara kamu. Medali emas tiap hari.",
    "Bebi, kamu itu kayak WiFi tetangga yang nggak dikunci — bikin aku selalu pengen nyambung terus. Bedanya, kamu memang buat aku.",
    "Aku nggak percaya cinta pada pandangan pertama. Aku percayanya cinta pada setiap pandangan — asal yang dipandang kamu.",
    "Kamu itu kayak lagu yang stuck di kepala. Bedanya, yang ini nggak pengen aku hilangin. Putar terus, repeat selamanya.",
    "Bebi, kalau aku disuruh milih antara napas dan kamu, aku milih kamu — napas terakhir pun aku pakai buat bilang sayang.",
    "Katanya rumah itu tempat hati berada. Berarti rumahku bukan bangunan — rumahku kamu, lengkap dengan senyum scrunch-nya.",
    "Kamu jangan sering-sering senyum di tempat umum ya. Kasihan orang lain, mereka nggak punya kekebalan kayak aku.",
    "Bebi, kamu itu definisi 'pas' — pas di hati, pas di pikiran, pas di masa depanku. Nggak kekecilan, nggak kegedean.",
    "Kalau sayang bisa ditimbang, timbangan di pasar langsung jebol. Harus pakai timbangan truk, itu pun minta ampun.",
    "Aku kira kopi itu yang bikin jantung berdebar. Ternyata kopi kalah jauh sama notifikasi chat dari kamu.",
    "Bebi, matamu itu kayak halte — bikin aku selalu pengen berhenti dan nggak pengen jalan lagi ke mana-mana.",
    "Dulu aku pikir 'sempurna' itu cuma kata di kamus. Sekarang aku tahu, dia punya nama: Shalmaria. Panggilannya Bebi."
  ,
    "Orang bilang jangan bermain api. Untung kamu bukan api — kamu lampu tidur: aman, hangat, dan bikin betah.",
    "Kalau sayang itu seperti es kelapa muda, kamu porsi jumbo yang tidak pernah membuatku kekenyangan — selalu kurang, selalu mau nambah.",
    "Kamu tahu, Bebi? Jarak kita ke Lembang itu jauh. Jarak hatiku ke kamu: nol. Selalu nol, tidak pernah berubah.",
    "Aku tidak perlu bintang jatuh buat tahu masa depanku. Cukup lihat siapa yang ada di sebelahku sekarang: kamu. Jelas sudah.",
    "Aku bukan penjaga anak bulu, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu.",
    "Aku tadi coba menghitung alasan buat sayang kamu. Berhenti di angka tak hingga karena kertasnya habis dan tanganku pegal — bukan karena alasannya habis.",
    "Seandainya aku jadi Dudu, aku akan melakukan hal yang sama persis: jagain Bubu dari semua hal yang bikin sedih. Bedanya, aku versi manusia dan lebih jago masak mie.",
    "Kalau rindu itu bisa ditimbang, timbangan di kaki gunung pasti jebol tiap aku jauh dari kamu nanti malam.",
    "Bubu kalau kaget saja Dudu langsung luluh. Kamu? Kamu tidak usah ngapa-ngapain — aku sudah luluh duluan sebelum kamu mulai.",
    "HP-ku saja pakai mode hemat baterai. Hatiku ke kamu mode boros terus — sayangnya full, tidak pernah irit, tidak pernah lowbat.",
    "Kalau rindu itu bisa ditimbang, timbangan di kebun teh pasti jebol tiap aku jauh dari kamu pagi ini.",
    "Kalau rindu itu bisa ditimbang, timbangan di warung bakso langganan kita pasti jebol tiap aku jauh dari kamu sebelum bobok.",
    "Kalau rindu itu bisa ditimbang, timbangan di halte bus pasti jebol tiap aku jauh dari kamu sore ini.",
    "Kalau rindu itu bisa ditimbang, timbangan di pasar tradisional pasti jebol tiap aku jauh dari kamu siang ini.",
    "Kalau rindu itu bisa ditimbang, timbangan di teras rumah pasti jebol tiap aku jauh dari kamu sekarang juga.",
    "Kalau rindu itu bisa ditimbang, timbangan di Braga pasti jebol tiap aku jauh dari kamu akhir pekan ini.",
    "Kalau rindu itu bisa ditimbang, timbangan di tepi danau pasti jebol tiap aku jauh dari kamu habis mam nanti.",
    "Kalau rindu itu bisa ditimbang, timbangan di taman bermain pasti jebol tiap aku jauh dari kamu pas hujan turun.",
    "Kalau rindu itu bisa ditimbang, timbangan di kafe kecil di pojok jalan pasti jebol tiap aku jauh dari kamu hari ini.",
    "Kalau rindu itu bisa ditimbang, timbangan di food court mall pasti jebol tiap aku jauh dari kamu malam ini.",
    "Kalau rindu itu bisa ditimbang, timbangan di rooftop gedung pasti jebol tiap aku jauh dari kamu hari ini.",
    "Kalau rindu itu bisa ditimbang, timbangan di rumah makan padang pasti jebol tiap aku jauh dari kamu besok pagi.",
    "Baterai HP-ku saja aku jaga jangan sampai habis. Apalagi kamu — kamu aku jaga dengan mode paling hati-hati yang aku punya, plus peyukan berkala biar tetap penuh.",
    "Orang bilang rumah itu tempat pulang. Aku setuju sebagian: rumahku itu bukan tempat — rumahku itu peyukanmu. Makanya aku selalu merasa pulang setiap dekat kamu.",
    "Aku tidak jago berpantun — tapi demi kamu aku latihan tiap hari. Hasilnya ya situs ini: bukti latihan yang tidak pernah selesai.",
    "Kalau aku jadi kurir pelukan, kamu adalah satu-satunya klienku — kontraknya seumur hidup, tidak bisa dibatalkan sepihak, dan aku tidak mau dibatalkan juga.",
    "Seandainya aku jadi Dudu, aku akan melakukan hal yang sama persis: meyuk Bubu tiap ada kesempatan. Bedanya, aku versi manusia dan lebih jago masak mie.",
    "Kamu tahu kenapa aku tidak pernah menang lotre? Karena keberuntunganku sudah habis dipakai buat satu hal: ketemu kamu. Dan itu hadiah utamanya, jadi aku tidak komplain.",
    "Aku bukan penyedia bahu resmi, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu.",
    "Kalau sayang itu seperti indomie kuah, kamu porsi jumbo yang tidak pernah membuatku kekenyangan — selalu kurang, selalu mau nambah.",
    "Seandainya aku jadi Dudu, aku akan melakukan hal yang sama persis: nyiapin tutu sebelum Bubu minta. Bedanya, aku versi manusia dan lebih jago masak mie.",
    "Kalau aku jadi tukang dengar cerita, kamu adalah satu-satunya klienku — kontraknya seumur hidup, tidak bisa dibatalkan sepihak, dan aku tidak mau dibatalkan juga.",
    "Aku bukan sopir antar-jemput, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu.",
    "Aku bukan petugas pengantar tutu, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu.",
    "Aku bukan chef pribadi, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu.",
    "Aku bukan tukang parkir hati, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu.",
    "Seandainya aku jadi Dudu, aku akan melakukan hal yang sama persis: nemenin Bubu sampai bobok. Bedanya, aku versi manusia dan lebih jago masak mie.",
    "Kalau aku jadi penjaga anak bulu, kamu adalah satu-satunya klienku — kontraknya seumur hidup, tidak bisa dibatalkan sepihak, dan aku tidak mau dibatalkan juga.",
    "Kalau aku jadi petugas pengantar tutu, kamu adalah satu-satunya klienku — kontraknya seumur hidup, tidak bisa dibatalkan sepihak, dan aku tidak mau dibatalkan juga.",
    "Kalau aku jadi penyedia bahu resmi, kamu adalah satu-satunya klienku — kontraknya seumur hidup, tidak bisa dibatalkan sepihak, dan aku tidak mau dibatalkan juga.",
    "Kalau rindu itu bisa ditimbang, timbangan di pinggir pantai pasti jebol tiap aku jauh dari kamu sebelum bobok.",
    "Kalau rindu itu bisa ditimbang, timbangan di taman safari mini pasti jebol tiap aku jauh dari kamu hari ini.",
    "Aku bukan ahli penghangat kaki, tapi demi kamu aku rela lembur seumur hidup tanpa gaji tambahan. Gajinya cukup senyummu.",
    "Kalau aku jadi ahli penghangat kaki, kamu adalah satu-satunya klienku — kontraknya seumur hidup, tidak bisa dibatalkan sepihak, dan aku tidak mau dibatalkan juga.",
    "Kalau rindu itu bisa ditimbang, timbangan di toko buku pasti jebol tiap aku jauh dari kamu besok pagi.",
    "Kamu tahu, Bebi? Jarak kita ke kafe kecil di pojok jalan itu jauh. Jarak hatiku ke kamu: nol. Selalu nol, tidak pernah berubah.",
    "Kalau aku jadi sopir antar-jemput, kamu adalah satu-satunya klienku — kontraknya seumur hidup, tidak bisa dibatalkan sepihak, dan aku tidak mau dibatalkan juga.",
    "Kalau sayang itu seperti mie goreng jawa, kamu porsi jumbo yang tidak pernah membuatku kekenyangan — selalu kurang, selalu mau nambah.",
    "Kalau sayang itu seperti roti bakar cokelat, kamu porsi jumbo yang tidak pernah membuatku kekenyangan — selalu kurang, selalu mau nambah.",
    "Kalau rindu itu bisa ditimbang, timbangan di rumah makan padang pasti jebol tiap aku jauh dari kamu habis mam nanti.",
    "Kalau rindu itu bisa ditimbang, timbangan di warung kopi pasti jebol tiap aku jauh dari kamu malam ini.",
    "Kalau sayang itu seperti bubur kacang hijau, kamu porsi jumbo yang tidak pernah membuatku kekenyangan — selalu kurang, selalu mau nambah.",
    "Kalau rindu itu bisa ditimbang, timbangan di warung bakso langganan kita pasti jebol tiap aku jauh dari kamu habis mam nanti.",
    "Aku sudah mencoba tidak memikirkanmu selama lima menit — dan gagal total di semua percobaan. Kamu memang gangguan favoritku yang tidak mau aku usir.",
    "di bangku taman sore hari, aku sadar satu hal: dari semua hal yang aku tunggu dalam hidup — makanan matang — yang paling aku tunggu tetap kabar darimu. Sisanya cuma selingan.",
    "Kalau hatiku ini rumah, kamu bukan tamu — kamu yang menentukan semua isinya. Aku cuma penjaganya yang sangat bahagia dengan pekerjaannya.",
    "habis hujan, aku sadar satu hal: dari semua hal yang aku tunggu dalam hidup — akhir pekan — yang paling aku tunggu tetap kabar darimu. Sisanya cuma selingan.",
    "Kalau hatiku ini rumah, kamu bukan tamu — kamu yang pegang kunci satu-satunya. Aku cuma penjaganya yang sangat bahagia dengan pekerjaannya.",
    "Aku sudah mencoba fokus ke hal lain seharian — dan gagal total di semua percobaan. Kamu memang gangguan favoritku yang tidak mau aku usir.",
    "Aku sudah mencoba menghitung hal lain selain alasan sayang kamu — dan gagal total di semua percobaan. Kamu memang gangguan favoritku yang tidak mau aku usir.",
    "pas lagu favorit terputar di radio, aku sadar satu hal: dari semua hal yang aku tunggu dalam hidup — makanan matang — yang paling aku tunggu tetap kabar darimu. Sisanya cuma selingan.",
    "pas HP hampir habis baterai, aku sadar satu hal: dari semua hal yang aku tunggu dalam hidup — paket datang — yang paling aku tunggu tetap kabar darimu. Sisanya cuma selingan.",
    "di dalam bus yang penuh, aku sadar satu hal: dari semua hal yang aku tunggu dalam hidup — paket datang — yang paling aku tunggu tetap kabar darimu. Sisanya cuma selingan.",
    "Kalau hatiku ini rumah, kamu bukan tamu — kamu yang namanya tertulis di sertifikatnya. Aku cuma penjaganya yang sangat bahagia dengan pekerjaannya.",
    "di tengah keramaian pasar malam, aku sadar satu hal: dari semua hal yang aku tunggu dalam hidup — gajian — yang paling aku tunggu tetap kabar darimu. Sisanya cuma selingan.",
    "pas nunggu makanan datang, aku sadar satu hal: dari semua hal yang aku tunggu dalam hidup — gajian — yang paling aku tunggu tetap kabar darimu. Sisanya cuma selingan.",
    "pas mati lampu, aku sadar satu hal: dari semua hal yang aku tunggu dalam hidup — gajian — yang paling aku tunggu tetap kabar darimu. Sisanya cuma selingan.",
    "pas menunggu hujan reda, aku sadar satu hal: dari semua hal yang aku tunggu dalam hidup — paket datang — yang paling aku tunggu tetap kabar darimu. Sisanya cuma selingan.",
    "pas lampu merah, aku sadar satu hal: dari semua hal yang aku tunggu dalam hidup — makanan matang — yang paling aku tunggu tetap kabar darimu. Sisanya cuma selingan.",
    "pas buka kulkas tengah malam, aku sadar satu hal: dari semua hal yang aku tunggu dalam hidup — makanan matang — yang paling aku tunggu tetap kabar darimu. Sisanya cuma selingan.",
    "Dulu aku kira bahagia itu kata benda. Ternyata semuanya kata kerja — dan subjeknya selalu kamu. Kamu yang membuatku pulang, tenang, dan bahagia, setiap hari, tanpa libur.",
    "Aku baru sadar: dari semua notifikasi di HP-ku — berita hari ini — cuma notifikasi darimu yang membuatku senyum sebelum membaca isinya. Itu bukan gombal, itu data.",
    "Kalau hidup ini antrean panjang, kamu adalah alasan aku tidak keberatan menunggu — karena di ujung antreannya ada peyukanmu. Antrean lain boleh menyusul, yang ini prioritas."
  ],
  pantunMini: [
    "Ke Braga beli jamu, hatiku pulang cuma ke kamu.",
    "Makan bakso pakai sambal, lihat Bebi langsung gagal berpaling.",
    "Anak itik berenang di rawa, lihat Bebi aku bahagia.",
    "Beli jamu di pinggir kali, kamu yang terakhir, nggak ganti-ganti.",
    "Burung nuri terbang ke awan, terima kasih sudah jadi pilihan.",
    "Pagi-pagi minum susu hangat, ingat Bebi langsung semangat.",
    "Layangan putus dikejar ke kali, bahuku siap jadi sandaran lagi.",
    "Ke pasar beli pepaya manis, Bebi senyum hatiku luluh habis.",
    "Naik kereta turun di Kota, cerita kita paling nyata.",
    "Buah duku buah rambutan, jauh di badan dekat di ingatan.",
    "Bunga mawar di tepi kali, sayangku awet sampai nanti.",
    "Makan sate bumbu kacang, Bebi sendiri aku temani sayang.",
    "Jalan-jalan ke Kota Tua, kapan kita jalan berdua?",
    "Anak ayam turun sembilan, sayangku utuh sampai masa depan.",
    "Beli donat isi cokelat, Bebi hebat, Bebi kuat.",
    "Minum jamu terasa nikmat, ada Bebi dunia jadi hangat."
  ,
    "Lihat Bubu memeluk Dudu,\nbegitu juga aku — maunya selalu dekat kamu.",
    "asinan enak dimakan hangat,\nsayangku ke kamu selalu kuat.",
    "Burung kecil terbang ke awan,\nkamu tersenyum aku langsung meleleh perlahan.",
    "Kalau capung saja tahu jalan pulang,\nhatiku ke kamu tidak akan pernah hilang.",
    "Bubu tidur memeluk guling,\ningat kamu kepalaku langsung keliyengan — karena sayang.",
    "Duduk santai di bangku taman,\nyang kupikirkan cuma kamu, dari tadi, tanpa jeda.",
    "Makan sate di pinggir jalan,\ndekat kamu aku selalu nyaman.",
    "Panda putih pipinya merona,\nkamu manyun saja aku terpesona.",
    "Ke Braga jalan berdua,\ndari semua orang, pilihanku cuma kamu juga.",
    "Bunga melati di tepi kali,\nsudah kuputuskan: kamu yang terakhir kali ini.",
    "Naik sepeda keliling kota,\ncerita kita paling seru di antara semua cerita.",
    "Anak beruang main di taman,\nsenyummu itu paling menawan.",
    "Beli tutu di warung seberang,\nlihat kamu hatiku langsung senang.",
    "Ke pasar membeli pepaya,\nboleh aku yang jadi alasan senyummu hari ini juga.",
    "Makan bakso pakai sambal terasi,\nrinduku ke kamu tidak pernah basi.",
    "Beli donat isi selai stroberi,\nkamu tertawa, hariku langsung berseri.",
    "Dudu datang membawa bunga,\nlihat kamu aku lupa semua lelah.",
    "Hujan turun membasahi jalan,\nkamu jauh pun tetap kurindukan.",
    "Es cendol di siang bolong,\nsayangku ke kamu tidak pernah kosong.",
    "Minum jamu di pagi hari,\nsayangku ke kamu tidak akan lari.",
    "Anak beruang memeluk ibu,\naku juga mau — memeluk kamu.",
    "bubur kacang hijau enak dimakan hangat,\nsayangku ke kamu selalu kuat.",
    "es kelapa muda enak dimakan hangat,\nsayangku ke kamu selalu kuat.",
    "Makan siang lauknya ikan,\nkamu jauh pun tetap kurindukan.",
    "Jalan pagi di tepi sawah,\ndekat kamu hatiku selalu cerah.",
    "Es teh manis di gelas kaca,\nkamu tertawa aku ikut bahagia.",
    "ayam goreng tepung enak dimakan hangat,\nsayangku ke kamu selalu kuat.",
    "Kucing kecil tidur di tikar,\ningat kamu senyumku langsung mekar.",
    "Pergi ke danau naik perahu,\ndi antara semua, pilihanku tetap kamu.",
    "Anak panda makan rebung muda,\nsayangku ke kamu tidak akan menua.",
    "Beli bunga di pasar pagi,\nyang paling mekar tetap kamu di hati.",
    "Hujan rintik di sore hari,\nkamu tersenyum aku berseri-seri.",
    "Bintang kecil di langit malam,\nsayangku ke kamu semakin dalam.",
    "es teh manis enak dimakan hangat,\nsayangku ke kamu selalu kuat.",
    "Beli roti di toko sebelah,\nlihat kamu lelahku langsung musnah.",
    "Bubu menari di atas panggung,\nhatiku berdebar tidak tanggung-tanggung.",
    "Dudu pulang membawa madu,\nyang paling manis tetap kamu, bukan madu itu.",
    "Ke warung membeli gula,\nsenyummu manisnya mengalahkan semua.",
    "Pergi ke taman memetik melati,\nkamu di hatiku tidak akan terganti.",
    "mie goreng jawa enak dimakan hangat,\nsayangku ke kamu selalu kuat.",
    "roti bakar cokelat enak dimakan hangat,\nsayangku ke kamu selalu kuat.",
    "Malam tiba bintang bersinar,\nsayangku ke kamu tidak pernah pudar.",
    "Bubu makan tutu hangat,\nsayangku ke kamu selalu kuat.",
    "Ke pasar beli ikan patin,\nsayangku ke kamu lahir dan batin.",
    "Burung terbang melintasi awan,\nkamu yang paling aku idamkan.",
    "Panda kecil makan bambu muda,\npilihanku cuma kamu, dari dulu sampai selamanya.",
    "Ke kebun memetik daun salam,\nsayangku ke kamu makin dalam.",
    "Bunga mawar di dalam vas,\nsayangku ke kamu tidak terbatas.",
    "Bubu tidur di atas kasur,\ningat kamu hatiku langsung mujur.",
    "Pagi hari embun di daun,\nsayangku ke kamu sepanjang tahun.",
    "Beli kue di pasar seni,\nkamu yang terbaik yang pernah kumiliki — maksudnya kudampingi.",
    "Hujan reda muncul pelangi,\nkamu datang gelapku pergi.",
    "Duduk santai minum teh hangat,\ningat kamu semangatku bangkit.",
    "Naik bus ke kota sebelah,\nlihat kamu semua lelah musnah.",
    "Anak kucing mengejar kupu,\nhatiku selalu menuju kamu.",
    "Jalan sore ke tepi pantai,\ndekat kamu hatiku damai.",
    "Ke toko membeli pita,\nkamu yang tercantik di antara semua cerita.",
    "Dudu memetik bunga kamboja,\nyang paling harum tetap kamu saja.",
    "Makan roti pakai mentega,\nkamu tertawa aku ikut bahagia.",
    "Beli susu di toko depan,\nkamu yang paling aku andalkan.",
    "Anak bebek berenang di rawa,\nlihat kamu aku langsung tertawa — bahagia.",
    "Ke sekolah naik sepeda,\nkamu yang paling berharga di antara semua yang ada.",
    "Dudu menyapu halaman rumah,\nlihat kamu semua gelisah musnah.",
    "Ke taman kota melihat rusa,\nsayangku ke kamu luar biasa.",
    "Jalan-jalan ke tepi danau,\nkamu tertawa aku langsung terpukau.",
    "Hujan turun di atas genting,\nkamu yang paling penting di antara yang penting.",
    "Bubu memeluk boneka panda,\nkamu yang tercantik di antara yang ada.",
    "Beli kain di pasar baru,\ndari dulu pilihanku cuma kamu.",
    "Bunga anggrek di dalam pot,\nsayangku ke kamu tidak pernah surut sedikit pun — tetap penuh.",
    "Minum kopi di pagi buta,\nkamu yang pertama kupikirkan setiap harinya."
  ],
  rinduKata: [
    "Tanen itu nggak kenal jam. Jam segini pun dia datang, duduk manis, dan nyebut nama kamu terus-terusan.",
    "Kalau tanen bisa dikirim pakai ekspedisi, kamu udah kewalahan tanda tangan paket tiap hari.",
    "Hari ini kadar tanenku 9 dari 10. Yang 1 poin sengaja aku simpan, biar besok masih ada alasan buat ketemu.",
    "Tanen yang ini nggak bisa diobatin pakai apa pun, kecuali satu resep: suara kamu, senyum kamu, kamu.",
    "Jarak cuma angka, Bebi. Tanenku nggak pernah mau belajar matematika — dia selalu ngerasa kamu dekat.",
    "Aku lagi tanen, tapi tanen yang manis — soalnya setiap ingat kamu, yang muncul senyum duluan baru sesaknya.",
    "Tanen itu bukti sederhana: ada orang yang tempatnya di hati nggak bisa digantikan siapa pun. Orang itu kamu.",
    "Kalau kamu lagi tanen juga, berarti kita lagi saling narik dari dua arah. Suatu saat tarikannya menang dan kita ketemu.",
    "Tanen malam ini aku titipkan ke bintang. Kalau kamu lihat bintang yang paling terang, itu titipanku yang sampai.",
    "Nggak usah malu bilang tanen. Di kamus kita, tanen itu artinya sayang yang lagi nggak bisa diem.",
    "Tanenku hari ini bentuknya pengen cerita banyak hal ke kamu — yang penting-penting sampai yang paling nggak penting.",
    "Setiap 'lagi apa' yang aku kirim itu sebenarnya 'aku tanen' yang lagi nyamar. Kamu pasti udah hafal polanya.",
    "Tanen yang paling berat itu tanen pas lagi ramai — semua orang ada, tapi yang dicari tetap satu wajah: wajahmu.",
    "Aku tanen versi tenang: nggak drama, cuma duduk, ingat-ingat, dan senyum sendiri. Obatnya tetap sama: kamu.",
    "Biar tanennya nggak sia-sia, aku ubah jadi kejutan baik buat kamu. Jadi setiap aku tanen, kamu dapat kiriman sayang. Menang banyak kamu.",
    "Tanen itu kayak lagu favorit yang keputar otomatis. Nggak aku minta, tapi aku juga nggak mau matikan.",
    "Kalau tanen ada suhunya, aku lagi demam tinggi. Kompresnya cuma satu: kabar dari kamu.",
    "Satu hari nggak ketemu rasanya kayak seminggu. Seminggu nggak ketemu jangan dibayangkan — aku nggak kuat."
  ,
    "Tanen — eh, maksudku kangen. Lihat, bahkan kata-katanya saja sampai berubah di mulutku saking seringnya kupikirkan. Kamu sih, tinggal di kepalaku tanpa bayar sewa.",
    "Kangen itu seperti hujan yang tidak reda-reda: makin ditunggu makin terasa lama. Obatnya cuma satu: kamu.",
    "Jarak kita habis mam nanti mungkin jauh, tapi rinduku punya kendaraan cepat: dia sampai ke kamu tiap aku lihat jam dan ingat kamu.",
    "Kalau kangen bisa dikirim pakai kurir, kamu sudah harus sewa gudang. Pengirimnya satu orang yang sama, tiap hari, tanpa pernah bosan: aku.",
    "Bubu kalau kangen Dudu, dia ngitung jam sampai Dudu pulang. Aku kalau kangen kamu: semua itu, plus buka situs ini.",
    "Bubu kalau kangen Dudu, dia meluk guling erat-erat. Aku kalau kangen kamu: semua itu, plus buka situs ini.",
    "Bubu kalau kangen Dudu, dia lihat foto Dudu terus senyum sendiri. Aku kalau kangen kamu: semua itu, plus buka situs ini.",
    "Bubu kalau kangen Dudu, dia duduk di dekat pintu. Aku kalau kangen kamu: semua itu, plus buka situs ini.",
    "Jarak kita akhir pekan ini mungkin jauh, tapi rinduku punya kendaraan cepat: dia sampai ke kamu tiap aku dengar lagu kita.",
    "Jarak kita hari ini mungkin jauh, tapi rinduku punya kendaraan cepat: dia sampai ke kamu tiap aku lihat stiker Bubu.",
    "Jarak kita nanti malam mungkin jauh, tapi rinduku punya kendaraan cepat: dia sampai ke kamu tiap aku lewat tempat biasa kita.",
    "Kangen versi hari ini: aku di pagi yang buru-buru dan tiba-tiba kepikiran caramu bilang maaci. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kalau kangen ini stiker, dia pasti stiker Bubu yang lihat ke arah pintu — dan aku pengirimnya, berulang kali, setiap hari.",
    "Rinduku tidak pakai tanggal merah. Dia kerja lembur pas aku sibuk — selalu tentang orang yang sama: kamu.",
    "Jarak mengajariku satu hal: suara notifikasi darimu adalah suara favoritku nomor satu, mengalahkan suara kucing mengeong. Jadi tolong, bunyikan sering-sering.",
    "Kangen versi hari ini: aku di pagi yang buru-buru dan tiba-tiba kepikiran caramu memilih stiker sebelum kirim chat. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kalau kangen ini stiker, dia pasti stiker Bubu yang manyun menunggu — dan aku pengirimnya, berulang kali, setiap hari.",
    "Kalau kangen ini stiker, dia pasti stiker Bubu yang pegang HP terus — dan aku pengirimnya, berulang kali, setiap hari.",
    "Jarak kita pas hujan turun mungkin jauh, tapi rinduku punya kendaraan cepat: dia sampai ke kamu tiap aku lihat jam dan ingat kamu.",
    "Kangen versi hari ini: aku di tengah keramaian pasar malam dan tiba-tiba kepikiran tawa pendekmu pas dengar hal lucu. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas lagu favorit terputar di radio dan tiba-tiba kepikiran caramu bilang 'bentar ya'. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen itu seperti lagu yang terputar terus: makin ditunggu makin terasa lama. Obatnya cuma satu: kamu.",
    "Kangen versi hari ini: aku di dalam bus yang penuh dan tiba-tiba kepikiran caramu merapikan rambut. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas lagu favorit terputar di radio dan tiba-tiba kepikiran caramu menepuk bahu orang yang sedih. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku habis hujan dan tiba-tiba kepikiran suara humming-mu pas lagi santai. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di antrean kasir dan tiba-tiba kepikiran kedipan pelanmu pas ngantuk. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di antrean kasir dan tiba-tiba kepikiran caramu bilang 'bentar ya'. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas lampu merah dan tiba-tiba kepikiran caramu mengerutkan hidung pas tertawa. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di tengah keramaian pasar malam dan tiba-tiba kepikiran tatapan fokusmu pas membaca. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di antrean kasir dan tiba-tiba kepikiran gaya jalan cepatmu pas lagi semangat. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas nunggu makanan datang dan tiba-tiba kepikiran caramu menyimpan camilan buat nanti. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di antrean kasir dan tiba-tiba kepikiran senyum kecil pas bangun tidur. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas buka kulkas tengah malam dan tiba-tiba kepikiran suara humming-mu pas lagi santai. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas nunggu makanan datang dan tiba-tiba kepikiran cara kamu bilang 'sudah mam'. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di bangku taman sore hari dan tiba-tiba kepikiran kedipan pelanmu pas ngantuk. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas mati lampu dan tiba-tiba kepikiran caramu menyimpan camilan buat nanti. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas menunggu hujan reda dan tiba-tiba kepikiran caramu memilih stiker sebelum kirim chat. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di dalam bus yang penuh dan tiba-tiba kepikiran caramu menepuk bahu orang yang sedih. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di pagi yang buru-buru dan tiba-tiba kepikiran suara langkahmu di rumah. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas HP hampir habis baterai dan tiba-tiba kepikiran caramu menepuk bahu orang yang sedih. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku habis hujan dan tiba-tiba kepikiran anggukanmu pas setuju. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di tengah keramaian pasar malam dan tiba-tiba kepikiran caramu memilih stiker sebelum kirim chat. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas menunggu hujan reda dan tiba-tiba kepikiran caramu menyimpan camilan buat nanti. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di bangku taman sore hari dan tiba-tiba kepikiran bisikanmu pas cerita rahasia. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas HP hampir habis baterai dan tiba-tiba kepikiran caramu memilih stiker sebelum kirim chat. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas buka kulkas tengah malam dan tiba-tiba kepikiran caramu mengerutkan hidung pas tertawa. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas mati lampu dan tiba-tiba kepikiran tatapan fokusmu pas membaca. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas menunggu hujan reda dan tiba-tiba kepikiran caramu melipat lengan baju. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Jarak kita habis mam nanti mungkin jauh, tapi rinduku punya kendaraan cepat: dia sampai ke kamu tiap aku dengar lagu kita.",
    "Kangen versi hari ini: aku pas buka kulkas tengah malam dan tiba-tiba kepikiran caramu merapikan rambut. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas mati lampu dan tiba-tiba kepikiran cara kamu bilang 'sudah mam'. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas nunggu makanan datang dan tiba-tiba kepikiran senyum kecil pas bangun tidur. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas menunggu hujan reda dan tiba-tiba kepikiran caramu mengerutkan hidung pas tertawa. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas nunggu makanan datang dan tiba-tiba kepikiran caramu menepuk bahu orang yang sedih. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas menunggu hujan reda dan tiba-tiba kepikiran tatapan fokusmu pas membaca. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di perjalanan pulang dan tiba-tiba kepikiran caramu melipat lengan baju. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di tengah keramaian pasar malam dan tiba-tiba kepikiran gaya jalan cepatmu pas lagi semangat. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas lampu merah dan tiba-tiba kepikiran manyun tiga detikmu. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas lagu favorit terputar di radio dan tiba-tiba kepikiran senyum kecil pas bangun tidur. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di tengah keramaian pasar malam dan tiba-tiba kepikiran bisikanmu pas cerita rahasia. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di antrean kasir dan tiba-tiba kepikiran bisikanmu pas cerita rahasia. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas buka kulkas tengah malam dan tiba-tiba kepikiran caramu menepuk bahu orang yang sedih. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di bangku taman sore hari dan tiba-tiba kepikiran suara langkahmu di rumah. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas HP hampir habis baterai dan tiba-tiba kepikiran caramu memegang gelas dengan dua tangan. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas nunggu makanan datang dan tiba-tiba kepikiran kedipan pelanmu pas ngantuk. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku habis hujan dan tiba-tiba kepikiran tawa pendekmu pas dengar hal lucu. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas menunggu hujan reda dan tiba-tiba kepikiran caramu menepuk bahu orang yang sedih. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas buka kulkas tengah malam dan tiba-tiba kepikiran caramu memegang gelas dengan dua tangan. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas HP hampir habis baterai dan tiba-tiba kepikiran caramu menyimpan camilan buat nanti. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas lagu favorit terputar di radio dan tiba-tiba kepikiran caramu mengerutkan hidung pas tertawa. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di bangku taman sore hari dan tiba-tiba kepikiran anggukanmu pas setuju. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas nunggu makanan datang dan tiba-tiba kepikiran manyun tiga detikmu. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas menunggu hujan reda dan tiba-tiba kepikiran caramu bilang 'bentar ya'. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas nunggu makanan datang dan tiba-tiba kepikiran tatapan fokusmu pas membaca. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas lagu favorit terputar di radio dan tiba-tiba kepikiran caramu memegang gelas dengan dua tangan. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas lagu favorit terputar di radio dan tiba-tiba kepikiran kedipan pelanmu pas ngantuk. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di tengah keramaian pasar malam dan tiba-tiba kepikiran caramu menyimpan camilan buat nanti. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di tengah keramaian pasar malam dan tiba-tiba kepikiran caramu bilang 'bentar ya'. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas menunggu hujan reda dan tiba-tiba kepikiran kedipan pelanmu pas ngantuk. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas lagu favorit terputar di radio dan tiba-tiba kepikiran caramu memilih stiker sebelum kirim chat. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas nunggu makanan datang dan tiba-tiba kepikiran gaya jalan cepatmu pas lagi semangat. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas lagu favorit terputar di radio dan tiba-tiba kepikiran suara langkahmu di rumah. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas nunggu makanan datang dan tiba-tiba kepikiran caramu memegang gelas dengan dua tangan. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku pas nunggu makanan datang dan tiba-tiba kepikiran suara langkahmu di rumah. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk.",
    "Kangen versi hari ini: aku di bangku taman sore hari dan tiba-tiba kepikiran caramu merapikan rambut. Begitu saja, tanpa aba-aba. Kamu memang ahli muncul di kepala tanpa mengetuk."
  ],
  mimpi: [
    "Mimpi indah ya, Bebi. Semoga di mimpi itu kita lagi jalan di tempat favorit, dan kamu ketawa sampai merem kayak biasanya.",
    "Semoga mimpimu malam ini selembut bantal — isinya hal-hal baik, orang-orang sayang, dan aku di salah satu sudutnya.",
    "Kalau mimpi itu film, semoga malam ini film-mu genre bahagia dari awal sampai credits. Aku penonton sekaligus pemain pendukungnya.",
    "Mimpi indah itu hak semua orang yang udah berjuang seharian. Kamu paling berhak. Selamat mimpi, Bebi.",
    "Di mimpi nanti, kalau kamu ketemu aku, sapa ya. Aku yang di mimpi juga sayang kamu, konsisten di semua alam.",
    "Semoga malam ini kamu mimpi liburan jauh yang menyenangkan — bangun-bangun badan seger, hati ikut seger.",
    "Mimpi indah, Bebi. Dan kalau mimpinya terlalu indah sampai nggak mau bangun, ingat: di dunia nyata ada aku yang nungguin.",
    "Semoga bintang-bintang malam ini ngirim mimpi paling manis ke alamat yang tepat: ke tidurmu.",
    "Malam ini aku titip satu mimpi buat kamu: mimpi di mana semua yang kamu cita-citakan udah kejadian, dan kamu tersenyum bangga.",
    "Mimpi indah ya. Besok ceritain ke aku kalau masih ingat — aku suka dengar cerita mimpi kamu, sekacau apa pun alurnya.",
    "Kalau mimpi buruk berani mampir, dia harus lewat aku dulu. Dan aku nggak akan kasih izin. Malam ini khusus mimpi indah.",
    "Semoga tidurmu membawa kamu ke tempat yang tenang, dan bangunmu membawa kamu kembali ke aku. Paket lengkap.",
    "Mimpi indah, Bebi. Di dalam mimpi atau di luar mimpi, kamu tetap orang yang sama: favoritku.",
    "Malam ini, semoga kamu mimpi makan enak sepuasnya tanpa kenyang. Itu definisi bahagia versi perut, dan kamu pantas dapat itu.",
    "Tidur yang nyenyak, mimpi yang indah, bangun yang segar. Tiga harapan kecilku buat kamu malam ini, urutannya nggak boleh tertukar.",
    "Sampai jumpa di mimpi, Bebi. Aku tunggu di tempat biasa — yang ada kita berdua dan nggak ada jarak."
  ,
    "Semalam aku mimpi kita sepedaan di kebun binatang. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, senja keemasan, ketoprak masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Mimpi terbaik itu bukan yang indah — tapi yang ada kamunya. Semalam kamu muncul dari awal sampai akhir dan itu cukup buat pagiku jadi bagus.",
    "Di mimpiku semalam, Bubu dan Dudu piknik di atas awan — dan aku kebangun sambil mikir: kita juga bisa, versi manusia.",
    "Di mimpiku semalam, Bubu dan Dudu buka kedai tutu kecil — dan aku kebangun sambil mikir: kita juga bisa, versi manusia.",
    "Di mimpiku semalam, Bubu dan Dudu keliling taman naik sepeda tandem — dan aku kebangun sambil mikir: kita juga bisa, versi manusia.",
    "Semalam aku mimpi kita main hujan-hujanan di kafe kecil di pojok jalan. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita lipat baju sambil cerita di warung bakso langganan kita. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita masak mie tengah malam di rumah makan padang. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semoga malam ini mimpimu seindah danau tenang pas subuh — dan kalau aku muncul di dalamnya, semoga versi mimpiku berperilaku baik dan membawakanmu tutu.",
    "Semoga malam ini mimpimu seindah langit Braga pas senja — dan kalau aku muncul di dalamnya, semoga versi mimpiku berperilaku baik dan membawakanmu tutu.",
    "Semoga malam ini mimpimu seindah taman bunga pas musim mekar — dan kalau aku muncul di dalamnya, semoga versi mimpiku berperilaku baik dan membawakanmu tutu.",
    "Di mimpiku, kita menanam kebun bunga di halaman — dan kamu tertawa persis seperti aslinya. Mimpi itu tahu betul seleraku.",
    "Semalam aku mimpi kita bikin prakarya di balkon kos. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita jalan sore di bioskop. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Di mimpiku, kita mengajar anak bulu kita trik baru — dan kamu tertawa persis seperti aslinya. Mimpi itu tahu betul seleraku.",
    "Semalam aku mimpi kita berkebun di rumah makan padang. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, kabut tipis, asinan masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Di mimpiku semalam, Bubu dan Dudu bangun rumah pohon — dan aku kebangun sambil mikir: kita juga bisa, versi manusia.",
    "Di mimpiku, kita membuka kedai kecil berdua — dan kamu tertawa persis seperti aslinya. Mimpi itu tahu betul seleraku.",
    "Mimpi terbaik itu bukan yang indah — tapi yang ada kamunya. Semalam kamu muncul di bagian paling seru dan itu cukup buat pagiku jadi bagus.",
    "Semalam aku mimpi kita nyiram tanaman di kedai kopi. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, mendung manja, cendol dawet masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Semalam aku mimpi kita nyari camilan malam di taman bunga. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, rintik hujan, donat gula masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, mendung galau, kolak pisang masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Semalam aku mimpi kita lihat bintang di taman bunga. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Di mimpiku, kita keliling kota naik motor tua — dan kamu tertawa persis seperti aslinya. Mimpi itu tahu betul seleraku.",
    "Semalam aku mimpi kita bersih-bersih rumah di pasar malam. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Aku mimpi kita tinggal di rumah kecil dekat kebun binatang, punya burung kecil satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Semalam aku mimpi kita ke pasar malam di taman safari mini. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Aku mimpi kita tinggal di rumah kecil dekat tepi danau, punya lebah satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Aku mimpi kita tinggal di rumah kecil dekat bangku taman, punya kupu-kupu satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, angin sore, sushi masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, hujan gerimis, rawon masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, cerah setelah hujan, bandrek masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Aku mimpi kita tinggal di rumah kecil dekat stasiun, punya kura-kura kecil satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Semalam aku mimpi kita masak mie tengah malam di warung tenda. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, embun pagi, es doger masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Aku mimpi kita tinggal di rumah kecil dekat pasar malam, punya beruang kecil satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, berangin sepoi, lemon tea masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Aku mimpi kita tinggal di rumah kecil dekat kedai kopi, punya bebek satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Semalam aku mimpi kita piknik di taman di taman kota. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Aku mimpi kita tinggal di rumah kecil dekat kafe kecil di pojok jalan, punya beruang kecil satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Semalam aku mimpi kita main kartu di Lembang. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, siang yang terik, kue cubit masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Aku mimpi kita tinggal di rumah kecil dekat pinggir pantai, punya panda kecil satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, malam berbintang, kerak telor masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, subuh yang sejuk, jus alpukat masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Semalam aku mimpi kita dengerin lagu lama di bukit kecil. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, hujan deras, cokelat panas masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Semalam aku mimpi kita bersih-bersih rumah di kafe kecil di pojok jalan. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita karaoke di rumah di bangku taman. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Aku mimpi kita tinggal di rumah kecil dekat warung tenda, punya ikan cupang satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Semalam aku mimpi kita nonton kartun beruang di kafe kecil di pojok jalan. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita baca buku berdua di taman bunga. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, pelangi sore, sop iga masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Semalam aku mimpi kita main hujan-hujanan di toko buku. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Aku mimpi kita tinggal di rumah kecil dekat toko buku, punya kelinci satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Semalam aku mimpi kita jemur kasur di teras rumah. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, siang yang terik, bubur kacang hijau masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, berangin sepoi, ayam goreng tepung masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, rintik hujan, mie goreng jawa masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Aku mimpi kita tinggal di rumah kecil dekat food court mall, punya anak ayam satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Semalam aku mimpi kita lipat baju sambil cerita di pasar malam. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, cerah ceria, iga bakar masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Semalam aku mimpi kita gambar bareng di stasiun. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita main game di bukit kecil. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Aku mimpi kita tinggal di rumah kecil dekat warung bakso langganan kita, punya panda kecil satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Semalam aku mimpi kita berkebun di galeri seni. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita nonton film di taman bermain. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Aku mimpi kita tinggal di rumah kecil dekat rooftop gedung, punya anjing kecil satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Aku mimpi kita tinggal di rumah kecil dekat kaki gunung, punya anak ayam satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Semalam aku mimpi kita foto-foto di jembatan tua. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Aku mimpi kita tinggal di rumah kecil dekat kebun teh, punya landak mini satu, dan tetangga kita Bubu-Dudu. Bangun-bangun aku langsung ingin mewujudkannya satu per satu.",
    "Semalam aku mimpi kita nonton kartun beruang di teras rumah. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita belanja ke pasar di pinggir pantai. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita masak bareng di warung kopi. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita main game di food court mall. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, mendung manja, roti bakar cokelat masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Semalam aku mimpi kita belanja ke pasar di warung bakso langganan kita. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita lipat baju sambil cerita di rumah makan padang. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita nyari camilan malam di warung bakso langganan kita. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, pelangi sore, es teh manis masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Semalam aku mimpi kita lipat baju sambil cerita di kafe kecil di pojok jalan. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Kalau mimpi bisa dipesan, malam ini aku pesan satu: kita berdua, malam berbintang, es kelapa muda masih hangat, dan tidak ada alarm yang berani bunyi. Selamat memesan mimpi yang sama, Bebi.",
    "Semalam aku mimpi kita lipat baju sambil cerita di food court mall. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita nonton kartun beruang di food court mall. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita main hujan-hujanan di taman safari mini. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?",
    "Semalam aku mimpi kita dengerin lagu lama di food court mall. Pas bangun aku senyum sendiri — terus langsung ingin mewujudkannya versi nyata. Kamu mau yang mana duluan?"
  ],
  pelukKata: [
    "Peyuk virtual terkirim: hangatnya asli, jaraknya yang palsu. Nanti yang asli menyusul, janji.",
    "Ini peyuk jarak jauh dengan kualitas terbaik: tanpa jeda, tanpa buffer, langsung sampai ke hati.",
    "Peyuk ini berlaku 24 jam, bisa diperpanjang otomatis setiap kamu ingat aku. Syarat dan ketentuan: tidak ada.",
    "Kalau peyuk bisa diukur, peyukku sekarang skala gempa — tapi gempa yang bikin tenang, bukan panik.",
    "Peyuk buat Bebi yang lagi capek: dunia boleh berat, tapi di peyuk ini kamu boleh jadi ringan sebentar.",
    "Satu peyuk, tanpa kata. Kadang yang paling dibutuhkan memang bukan nasihat, tapi lengan yang bilang 'aku di sini'.",
    "Peyuk ini aku kirim pakai kurir tercepat bernama sayang. Estimasi sampai: sekarang juga. Cek hati kamu.",
    "Peyuk spesial edisi hari ini: lebih erat dari kemarin, lebih hangat dari besok pagi. Edisi terbatas buat satu orang.",
    "Kalau kamu lagi pengen nangis, peyuk ini juga berfungsi sebagai bahu. Pakai sepuasnya, nggak usah izin.",
    "Peyuk dari jauh memang nggak sempurna, tapi niatnya 100%. Sisanya kita sempurnakan pas ketemu.",
    "Ini peyuk 'selamat, kamu hebat' — buat semua hal yang berhasil kamu lewati hari ini tanpa menyerah.",
    "Peyuk pengantar bobok: erat, hangat, dan ada bisikan kecil 'bobok ya, aku jagain'.",
    "Setiap peyuk virtual yang aku kirim adalah janji: suatu hari nanti, versi aslinya yang akan sering datang.",
    "Peyuk ini nggak pakai baterai, nggak perlu sinyal, dan nggak pernah lowbat. Sama kayak sayangku. Konsisten.",
    "Peyuk buat Bebi yang lagi kangen rumah, kangen suasana, atau kangen aku — tiga-tiganya aku wakili di peyuk ini.",
    "Terima peyuk ini sebagai tanda terima: tanda bahwa kamu diterima apa adanya, sepenuhnya, setiap hari."
  ,
    "Satu peyuk buat kamu yang lagi menahan kantuk. Peyuk ini tidak menyelesaikan masalah, tapi pundak dan dadanya resmi jadi tempatmu bersandar.",
    "Peyuk virtual terkirim pas hujan turun: kekuatan maksimal. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali.",
    "Instruksi peyuk: buka tangan lebar-lebar, tutup mata, bayangkan aku. Sudah? Bagus — sekarang kita resmi berpelukan, jarak tidak diundang dalam acara ini.",
    "Dudu tidak pernah menghitung peyukannya ke Bubu. Aku juga tidak. Yang aku hitung cuma satu: sudah berapa lama sejak peyukan terakhir — dan jawabannya selalu \"terlalu lama\".",
    "Peyuk ini khusus edisi capek: lebih erat, lebih lama, dan bonus usapan punggung pelan-pelan sampai kamu tenang.",
    "Peyuk virtual terkirim siang ini: kekuatan level Dudu meyuk Bubu pas kangen. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali.",
    "Peyuk virtual terkirim habis mam nanti: kekuatan kuat. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali.",
    "Ada jenis peyuk yang tidak menyelesaikan apa-apa tapi menyembuhkan banyak hal. Ini salah satunya. Terima ya, Bebi — dari aku, yang selalu siap jadi tempatmu bersandar.",
    "Kalau Bubu sedih, Dudu tidak banyak bicara — dia langsung meyuk. Aku belajar dari yang terbaik: ini peyukku, tanpa ceramah, tanpa solusi instan, cuma kehadiran penuh.",
    "Peyuk edisi khusus: dilengkapi keheningan yang nyaman. Simpan baik-baik, tidak ada tanggal kedaluwarsanya.",
    "Peyuk edisi khusus: dilengkapi usapan punggung pelan. Simpan baik-baik, tidak ada tanggal kedaluwarsanya.",
    "Peyuk ini aku kirim pas lampu merah — semoga sampai tepat waktu, pas kamu lagi butuh-butuhnya. Kalau kurang erat, beri tahu aku, aku kirim ulang dengan kekuatan penuh.",
    "Peyuk virtual terkirim nanti malam: kekuatan sedang. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali.",
    "Peyuk ini aku kirim pas nunggu makanan datang — semoga sampai tepat waktu, pas kamu lagi butuh-butuhnya. Kalau kurang erat, beri tahu aku, aku kirim ulang dengan kekuatan penuh.",
    "Peyuk ini aku kirim pas HP hampir habis baterai — semoga sampai tepat waktu, pas kamu lagi butuh-butuhnya. Kalau kurang erat, beri tahu aku, aku kirim ulang dengan kekuatan penuh.",
    "Peyuk edisi khusus: dilengkapi janji tidak akan pergi ke mana-mana. Simpan baik-baik, tidak ada tanggal kedaluwarsanya.",
    "Peyuk ini aku kirim di tengah keramaian pasar malam — semoga sampai tepat waktu, pas kamu lagi butuh-butuhnya. Kalau kurang erat, beri tahu aku, aku kirim ulang dengan kekuatan penuh.",
    "Peyuk virtual terkirim akhir pekan ini: kekuatan kuat. Rasakan? Itu aku, dari jauh, tanpa mengurangi rasa sama sekali.",
    "Peyuk ini aku kirim pas lagu favorit terputar di radio — semoga sampai tepat waktu, pas kamu lagi butuh-butuhnya. Kalau kurang erat, beri tahu aku, aku kirim ulang dengan kekuatan penuh.",
    "Peyuk ini aku kirim di bangku taman sore hari — semoga sampai tepat waktu, pas kamu lagi butuh-butuhnya. Kalau kurang erat, beri tahu aku, aku kirim ulang dengan kekuatan penuh.",
    "Peyuk ini aku kirim pas menunggu hujan reda — semoga sampai tepat waktu, pas kamu lagi butuh-butuhnya. Kalau kurang erat, beri tahu aku, aku kirim ulang dengan kekuatan penuh.",
    "Peyuk ini dikirim dari taman kota, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Anggap saja ini peyukan yang menyamar jadi tulisan.",
    "Peyuk ini dikirim dari bioskop, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Berlaku seumur hidup, tidak bisa dikembalikan.",
    "Bubu kalau dipeluk Dudu langsung merem. Peyuk virtual ini kubuat dengan standar yang sama — kalau kamu belum tenang juga, aku kirim versi dobel tanpa biaya tambahan.",
    "Kalau peyuk bisa dibungkus, paketmu hari ini isinya: kehangatan level selimut baru dicuci — ditambah kartu kecil bertuliskan namamu. Terima paketnya ya, Bebi.",
    "Peyuk ini dikirim dari balkon kos, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Anggap saja ini peyukan yang menyamar jadi tulisan.",
    "Kalau peyuk bisa dibungkus, paketmu hari ini isinya: ketenangan level Minggu pagi — ditambah kartu kecil bertuliskan namamu. Terima paketnya ya, Bebi.",
    "Peyuk ini dikirim dari pasar tradisional, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Tidak perlu dibalas sekarang — rasakan saja dulu.",
    "Kalau peyuk bisa dibungkus, paketmu hari ini isinya: rasa aman level di rumah sendiri — ditambah kartu kecil bertuliskan namamu. Terima paketnya ya, Bebi.",
    "Peyuk ini dikirim dari dermaga, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ditulis dengan tinta paling serius yang aku punya.",
    "Peyuk ini dikirim dari warung tenda, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Kalau hari ini kamu lupa, besok aku ingatkan lagi.",
    "Peyuk ini dikirim dari kedai kopi, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Boleh di-screenshot, boleh disimpan, boleh dipamerkan ke anak bulu.",
    "Kalau peyuk bisa dibungkus, paketmu hari ini isinya: sayang level tidak terukur — ditambah kartu kecil bertuliskan namamu. Terima paketnya ya, Bebi.",
    "Peyuk ini dikirim dari kafe kecil di pojok jalan, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Tidak perlu dibalas sekarang — rasakan saja dulu.",
    "Peyuk ini dikirim dari galeri seni, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ini bukan sekadar kata — ini kebiasaan yang aku jaga.",
    "Peyuk ini dikirim dari kebun binatang, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ini bukan sekadar kata — ini kebiasaan yang aku jaga.",
    "Peyuk ini dikirim dari taman bermain, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Tidak ada syarat dan ketentuan tersembunyi.",
    "Peyuk ini dikirim dari rooftop gedung, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Bubu saja mengangguk setuju membaca ini.",
    "Peyuk ini dikirim dari halte bus, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Percaya saja dulu, buktinya menyusul setiap hari.",
    "Peyuk ini dikirim dari warung bakso langganan kita, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Dunia boleh berubah, yang ini tetap.",
    "Peyuk ini dikirim dari taman safari mini, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Percaya saja dulu, buktinya menyusul setiap hari.",
    "Peyuk ini dikirim dari balkon kos, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Boleh di-screenshot, boleh disimpan, boleh dipamerkan ke anak bulu.",
    "Peyuk ini dikirim dari kafe kecil di pojok jalan, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ini berlaku juga pas kamu lagi ngambek — terutama pas lagi ngambek.",
    "Peyuk ini dikirim dari warung kopi, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Percaya saja dulu, buktinya menyusul setiap hari.",
    "Peyuk ini dikirim dari pasar tradisional, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Sudah terbukti di aku, setiap hari, tanpa gagal.",
    "Peyuk ini dikirim dari warung bakso langganan kita, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Itu berlaku hari ini, besok, dan seterusnya.",
    "Peyuk ini dikirim dari taman bermain, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Itu berlaku hari ini, besok, dan seterusnya.",
    "Peyuk ini dikirim dari pasar tradisional, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Itu berlaku hari ini, besok, dan seterusnya.",
    "Peyuk ini dikirim dari kebun teh, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Kalau tidak percaya, tanya saja sama Dudu.",
    "Peyuk ini dikirim dari rooftop gedung, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Percaya saja dulu, buktinya menyusul setiap hari.",
    "Peyuk ini dikirim dari kedai kopi, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ini berlaku juga pas kamu lagi ngambek — terutama pas lagi ngambek.",
    "Peyuk ini dikirim dari rumah makan padang, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ditulis dengan tinta paling serius yang aku punya.",
    "Peyuk ini dikirim dari rumah makan padang, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Catat itu baik-baik ya, Bebi.",
    "Peyuk ini dikirim dari stasiun, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Efek sampingnya: senyum yang susah hilang.",
    "Peyuk ini dikirim dari warung bakso langganan kita, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Bubu saja mengangguk setuju membaca ini.",
    "Peyuk ini dikirim dari taman kota, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Berlaku seumur hidup, tidak bisa dikembalikan.",
    "Peyuk ini dikirim dari rooftop gedung, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Kalau hari ini kamu lupa, besok aku ingatkan lagi.",
    "Peyuk ini dikirim dari kafe kecil di pojok jalan, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Kalau hari ini kamu lupa, besok aku ingatkan lagi.",
    "Peyuk ini dikirim dari balkon kos, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Percaya saja dulu, buktinya menyusul setiap hari.",
    "Peyuk ini dikirim dari Lembang, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Dunia boleh berubah, yang ini tetap.",
    "Peyuk ini dikirim dari halte bus, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Satu-satunya hal yang tidak akan aku ubah pikiran soal itu.",
    "Peyuk ini dikirim dari tepi danau, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Sudah terbukti di aku, setiap hari, tanpa gagal.",
    "Peyuk ini dikirim dari kedai kopi, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ini janji yang aku ucapkan sambil senyum.",
    "Peyuk ini dikirim dari kebun teh, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ini berlaku juga pas kamu lagi ngambek — terutama pas lagi ngambek.",
    "Peyuk ini dikirim dari kedai kopi, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ditulis dengan tinta paling serius yang aku punya.",
    "Peyuk ini dikirim dari angkringan, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Efek sampingnya: senyum yang susah hilang.",
    "Peyuk ini dikirim dari food court mall, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Dunia boleh berubah, yang ini tetap.",
    "Peyuk ini dikirim dari bioskop, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Tidak ada syarat dan ketentuan tersembunyi.",
    "Peyuk ini dikirim dari rumah makan padang, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Bubu saja mengangguk setuju membaca ini.",
    "Peyuk ini dikirim dari kebun teh, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Tidak ada syarat dan ketentuan tersembunyi.",
    "Peyuk ini dikirim dari tepi sawah, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Catat itu baik-baik ya, Bebi.",
    "Peyuk ini dikirim dari pasar malam, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Dunia boleh berubah, yang ini tetap.",
    "Peyuk ini dikirim dari tepi danau, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Itu berlaku hari ini, besok, dan seterusnya.",
    "Peyuk ini dikirim dari rumah makan padang, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Percaya saja dulu, buktinya menyusul setiap hari.",
    "Peyuk ini dikirim dari alun-alun, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ini janji yang aku ucapkan sambil senyum.",
    "Peyuk ini dikirim dari pasar malam, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Boleh di-screenshot, boleh disimpan, boleh dipamerkan ke anak bulu.",
    "Peyuk ini dikirim dari tepi danau, melewati kemacetan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Simpan pesan ini buat dibaca ulang pas kamu butuh.",
    "Peyuk ini dikirim dari rooftop gedung, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ditulis dengan tinta paling serius yang aku punya.",
    "Peyuk ini dikirim dari kafe kecil di pojok jalan, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ini janji yang aku ucapkan sambil senyum.",
    "Peyuk ini dikirim dari teras rumah, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Kalau tidak percaya, tanya saja sama Dudu.",
    "Peyuk ini dikirim dari halte bus, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Boleh di-screenshot, boleh disimpan, boleh dipamerkan ke anak bulu.",
    "Peyuk ini dikirim dari museum, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Ini berlaku juga pas kamu lagi ngambek — terutama pas lagi ngambek.",
    "Peyuk ini dikirim dari dermaga, melewati waktu yang berjalan lambat — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Efek sampingnya: senyum yang susah hilang.",
    "Peyuk ini dikirim dari warung kopi, melewati jarak yang tidak seberapa — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Tidak perlu dibalas sekarang — rasakan saja dulu.",
    "Peyuk ini dikirim dari Kota Tua, melewati hujan — dan sampai ke kamu tanpa kurang sedikit pun hangatnya. Bubu saja mengangguk setuju membaca ini."
  ],
  maaciKata: [
    "Maaci ya, Bebi, udah milih aku di antara semua kemungkinan. Itu keputusan terbaik yang pernah menguntungkan aku.",
    "Maaci udah selalu ada — pas aku senang kamu ikut senang, pas aku jatuh kamu nggak ikut pergi.",
    "Maaci buat semua tawa yang kamu bagi. Kamu nggak tahu seberapa banyak hari buruk yang udah kamu selamatkan.",
    "Maaci udah sabar sama aku — sama telat balesku, sama mood-ku, sama semua kurangku. Kamu luar biasa.",
    "Maaci udah percaya sama aku. Kepercayaanmu itu amanah paling berat sekaligus paling membahagiakan.",
    "Maaci buat semua hal kecil yang kamu lakukan tanpa pernah minta dihitung — aku hitung semuanya, diam-diam.",
    "Maaci udah jadi rumah. Ke mana pun aku pergi, pulangnya selalu ke kamu — dan kamu selalu bukakan pintu.",
    "Maaci udah ngajarin aku banyak hal: sabar, dengerin, dan bahwa sayang itu kata kerja, bukan cuma kata sifat.",
    "Maaci buat foto-foto candid-mu yang memenuhi galeriku. Itu arsip kebahagiaan paling berharga yang aku punya.",
    "Maaci udah bertahan di cerita ini sampai halaman kesekian. Masih panjang, dan aku bersyukur pemeran utamanya tetap kamu.",
    "Maaci buat 'nggak apa-apa' kamu yang seringnya bohong — aku tahu kamu capek, dan aku berterima kasih kamu tetap kuat.",
    "Maaci udah ketawa di leluconku yang sebenarnya nggak lucu-lucu amat. Itu bentuk sayang yang paling underrated.",
    "Maaci, Bebi. Dua kata kecil buat utang rasa yang nggak akan pernah bisa aku bayar lunas — dan aku nggak keberatan.",
    "Maaci udah jadi alasan aku pengen jadi versi terbaikku. Semua perbaikan diriku, sumbernya kamu."
  ,
    "Terima kasih sudah jadi seperti Bubu buat Dudu: yang kehadirannya bikin rumah terasa rumah. Maaci, dari Dudu versimu.",
    "Maaci ya, Bebi, sudah tertawa di hari-hari susah. Daftar terima kasihku ke kamu tidak akan pernah selesai ditulis.",
    "Satu maaci buat nanti malam: terima kasih untuk kehadiranmu — hal kecil buatmu, hal besar buatku. Selalu begitu.",
    "Terima kasih sudah jadi seperti Bubu buat Dudu: yang sabarnya lebih besar dari badannya. Maaci, dari Dudu versimu.",
    "Terima kasih sudah jadi seperti Bubu buat Dudu: yang manyunnya saja bikin gemas, apalagi senyumnya. Maaci, dari Dudu versimu.",
    "Terima kasih sudah jadi seperti Bubu buat Dudu: yang selalu pulang ke peyukan yang sama. Maaci, dari Dudu versimu.",
    "Kalau maaci bisa diantar pakai kurir, rumahmu sudah penuh paket dari aku. Isinya semua sama: terima kasih untuk hari ini — dan langganan seumur hidup untuk hari-hari berikutnya.",
    "Dudu bilang maaci ke Bubu dengan cara meyuk lebih erat. Aku bilang maaci ke kamu dengan cara yang sama, ditambah tulisan ini biar bisa kamu baca ulang kapan pun.",
    "Maaci untuk caramu bilang maaci — hal yang mungkin tidak kamu sadari, tapi aku catat semuanya di buku besar hatiku. Buku itu tebal sekali dan semuanya tentang kamu.",
    "Terima kasih sudah menemaniku di hari yang biasa-biasa saja. Maaci, Bebi — yang ini dari hati paling dalam.",
    "Satu maaci buat hari ini: terima kasih untuk tawamu — hal kecil buatmu, hal besar buatku. Selalu begitu.",
    "Terima kasih sudah tertawa di leluconku yang sebenarnya biasa saja. Maaci, Bebi — yang ini dari hati paling dalam.",
    "Terima kasih sudah percaya padaku di saat aku ragu pada diriku. Maaci, Bebi — yang ini dari hati paling dalam.",
    "Maaci ya, Bebi, sudah memilihku tiap hari tanpa diumumkan. Daftar terima kasihku ke kamu tidak akan pernah selesai ditulis.",
    "Maaci untuk gaya jalan cepatmu pas lagi semangat — hal yang mungkin tidak kamu sadari, tapi aku catat semuanya di buku besar hatiku. Buku itu tebal sekali dan semuanya tentang kamu.",
    "Maaci ya, Bebi, sudah tetap di sini. Daftar terima kasihku ke kamu tidak akan pernah selesai ditulis.",
    "Dudu bilang maaci ke Bubu dengan cara menemani sampai bobok. Aku bilang maaci ke kamu dengan cara yang sama, ditambah tulisan ini biar bisa kamu baca ulang kapan pun.",
    "Satu maaci buat sebelum bobok: terima kasih untuk senyummu tadi — hal kecil buatmu, hal besar buatku. Selalu begitu.",
    "Dudu bilang maaci ke Bubu dengan cara membawakan tutu tanpa diminta. Aku bilang maaci ke kamu dengan cara yang sama, ditambah tulisan ini biar bisa kamu baca ulang kapan pun.",
    "Terima kasih sudah menjadi tenangku di tengah ramai. Maaci, Bebi — yang ini dari hati paling dalam.",
    "Maaci untuk caramu menepuk bahu orang yang sedih — hal yang mungkin tidak kamu sadari, tapi aku catat semuanya di buku besar hatiku. Buku itu tebal sekali dan semuanya tentang kamu.",
    "Terima kasih sudah pulang ke aku setiap hari tanpa bosan. Maaci, Bebi — yang ini dari hati paling dalam.",
    "Maaci untuk tawa pendekmu pas dengar hal lucu — hal yang mungkin tidak kamu sadari, tapi aku catat semuanya di buku besar hatiku. Buku itu tebal sekali dan semuanya tentang kamu.",
    "Satu maaci buat besok pagi: terima kasih untuk ceritamu — hal kecil buatmu, hal besar buatku. Selalu begitu.",
    "Maaci untuk senyum kecil pas bangun tidur — hal yang mungkin tidak kamu sadari, tapi aku catat semuanya di buku besar hatiku. Buku itu tebal sekali dan semuanya tentang kamu.",
    "Satu maaci buat habis mam nanti: terima kasih untuk ceritamu — hal kecil buatmu, hal besar buatku. Selalu begitu.",
    "Maaci untuk caramu memilih stiker sebelum kirim chat — hal yang mungkin tidak kamu sadari, tapi aku catat semuanya di buku besar hatiku. Buku itu tebal sekali dan semuanya tentang kamu.",
    "Maaci untuk suara humming-mu pas lagi santai — hal yang mungkin tidak kamu sadari, tapi aku catat semuanya di buku besar hatiku. Buku itu tebal sekali dan semuanya tentang kamu.",
    "Maaci untuk bisikanmu pas cerita rahasia — hal yang mungkin tidak kamu sadari, tapi aku catat semuanya di buku besar hatiku. Buku itu tebal sekali dan semuanya tentang kamu.",
    "Maaci untuk tatapan fokusmu pas membaca — hal yang mungkin tidak kamu sadari, tapi aku catat semuanya di buku besar hatiku. Buku itu tebal sekali dan semuanya tentang kamu.",
    "Maaci untuk kedipan pelanmu pas ngantuk — hal yang mungkin tidak kamu sadari, tapi aku catat semuanya di buku besar hatiku. Buku itu tebal sekali dan semuanya tentang kamu.",
    "Satu maaci buat pas hujan turun: terima kasih untuk kesabaranmu — hal kecil buatmu, hal besar buatku. Selalu begitu.",
    "Maaci sudah menjadi tenangku — terima kasih yang ini tidak cukup diucapkan sekali, jadi aku akan mengucapkannya dalam versi-versi berbeda seumur hidup. Ini salah satunya.",
    "Terima kasih, Bebi, untuk hal-hal yang bahkan tidak kamu sadari: caramu membuat hari biasa terasa cukup. Semuanya tercatat, semuanya berarti.",
    "Terima kasih, Bebi, untuk hal-hal yang bahkan tidak kamu sadari: caramu mengingat hal kecil tentangku. Semuanya tercatat, semuanya berarti.",
    "Daftar maaci hari ini: satu untuk kedipan pelanmu pas ngantuk, satu untuk senyum kecil pas bangun tidur, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Terima kasih, Bebi, untuk hal-hal yang bahkan tidak kamu sadari: caramu pulang dengan cerita setiap hari. Semuanya tercatat, semuanya berarti.",
    "Maaci sudah menjadi orang yang kupilih setiap hari — terima kasih yang ini tidak cukup diucapkan sekali, jadi aku akan mengucapkannya dalam versi-versi berbeda seumur hidup. Ini salah satunya.",
    "Terima kasih, Bebi, untuk hal-hal yang bahkan tidak kamu sadari: caramu tertawa di saat yang tepat. Semuanya tercatat, semuanya berarti.",
    "Daftar maaci hari ini: satu untuk caramu melipat lengan baju, satu untuk suara langkahmu di rumah, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu melipat lengan baju, satu untuk caramu mengerutkan hidung pas tertawa, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu merapikan rambut, satu untuk caramu memegang gelas dengan dua tangan, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu memilih stiker sebelum kirim chat, satu untuk caramu memilih stiker sebelum kirim chat, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk manyun tiga detikmu, satu untuk suara humming-mu pas lagi santai, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk kedipan pelanmu pas ngantuk, satu untuk caramu bilang maaci, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu mengerutkan hidung pas tertawa, satu untuk gaya jalan cepatmu pas lagi semangat, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk anggukanmu pas setuju, satu untuk caramu merapikan rambut, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk senyum kecil pas bangun tidur, satu untuk caramu bilang 'bentar ya', dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu merapikan rambut, satu untuk caramu menepuk bahu orang yang sedih, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk senyum kecil pas bangun tidur, satu untuk gaya jalan cepatmu pas lagi semangat, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu melipat lengan baju, satu untuk tatapan fokusmu pas membaca, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk bisikanmu pas cerita rahasia, satu untuk caramu bilang 'bentar ya', dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu merapikan rambut, satu untuk cara kamu bilang 'sudah mam', dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk gaya jalan cepatmu pas lagi semangat, satu untuk caramu bilang 'bentar ya', dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk tawa pendekmu pas dengar hal lucu, satu untuk anggukanmu pas setuju, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu mengerutkan hidung pas tertawa, satu untuk suara humming-mu pas lagi santai, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk suara langkahmu di rumah, satu untuk bisikanmu pas cerita rahasia, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu menyimpan camilan buat nanti, satu untuk suara langkahmu di rumah, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu memegang gelas dengan dua tangan, satu untuk caramu menepuk bahu orang yang sedih, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk bisikanmu pas cerita rahasia, satu untuk manyun tiga detikmu, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu bilang 'bentar ya', satu untuk caramu melipat lengan baju, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu memegang gelas dengan dua tangan, satu untuk caramu mengerutkan hidung pas tertawa, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk gaya jalan cepatmu pas lagi semangat, satu untuk bisikanmu pas cerita rahasia, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu memegang gelas dengan dua tangan, satu untuk senyum kecil pas bangun tidur, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk suara humming-mu pas lagi santai, satu untuk senyum kecil pas bangun tidur, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk manyun tiga detikmu, satu untuk senyum kecil pas bangun tidur, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu menyimpan camilan buat nanti, satu untuk tawa pendekmu pas dengar hal lucu, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu menepuk bahu orang yang sedih, satu untuk kedipan pelanmu pas ngantuk, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk tawa pendekmu pas dengar hal lucu, satu untuk senyum kecil pas bangun tidur, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk suara langkahmu di rumah, satu untuk caramu menepuk bahu orang yang sedih, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu bilang maaci, satu untuk manyun tiga detikmu, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu melipat lengan baju, satu untuk caramu menyimpan camilan buat nanti, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk gaya jalan cepatmu pas lagi semangat, satu untuk caramu menepuk bahu orang yang sedih, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk suara humming-mu pas lagi santai, satu untuk cara kamu bilang 'sudah mam', dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya.",
    "Daftar maaci hari ini: satu untuk caramu mengerutkan hidung pas tertawa, satu untuk senyum kecil pas bangun tidur, dan satu besar untuk kehadiranmu yang tidak pernah setengah-setengah. Totalnya tidak akan pernah lunas — dan aku memang tidak berniat melunasinya."
  ],
  selamatPagi: [
    "Pagi, Bebi! Matahari udah terbit, dan kabar baiknya: kamu masih jadi orang favoritku. Hari ke sekian, konsisten.",
    "Selamat pagi! Hari ini kita mulai dengan tiga hal: senyum, sarapan, dan sayang. Urutannya boleh acak, yang penting lengkap.",
    "Pagi, Bebi. Kopi boleh pahit, teh boleh tawar — harimu jangan. Harimu harus manis, kayak yang lagi baca ini.",
    "Bangun, Bebi, dunia lagi nunggu senyummu biar bisa mulai berputar dengan benar.",
    "Selamat pagi! Semoga hari ini isinya hal-hal baik: kabar baik, mam enak, dan chat panjang sama aku.",
    "Pagi ini aku udah titip salam ke matahari buat kamu. Kalau terasa hangat, itu salamku yang sampai.",
    "Pagi, Bebi! Ingat agenda hari ini: berjuang secukupnya, istirahat seperlunya, sayang aku sebanyak-banyaknya.",
    "Selamat pagi buat orang yang bahkan pas baru bangun aja udah menang banyak di hatiku.",
    "Hari baru, halaman baru. Kemarin yang berat tinggal di kemarin — hari ini kita tulis yang bagus-bagus aja.",
    "Pagi, Bebi. Jangan lupa mam pagi ya. Mesin secanggih kamu tetap butuh bahan bakar.",
    "Selamat pagi! Kalau hari ini ada tantangan, hadapi dengan ingat satu hal: kamu punya aku di barisan pendukung paling depan.",
    "Pagi ini langit cerah, dan aku harap hatimu juga. Kalau belum, biar aku yang jadi cerahnya.",
    "Bangun tidur, cek HP, baca ini, senyum. Ritual pagi yang benar menurut penelitianku sendiri. Selamat pagi, Bebi.",
    "Selamat pagi! Hari ini aku ramal kamu bakal hebat seperti biasa. Ramalanku nggak pernah meleset soal ini."
  ,
    "Pagi ini aku sudah titip salam ke burung di jendela buat kamu. Kalau terasa hangat dan sejuk bergantian, itu salamku yang sampai.",
    "Pagi ini Bubu dibangunkan Dudu pakai tutu hangat. Kamu dibangunkan aku pakai pesan ini. Efeknya sama: hari dimulai dengan yang manis-manis.",
    "Selamat pagi, Bebi. Agenda resmi hari ini: mam enak dan mam enak. Semangat, kamu bisa.",
    "Selamat pagi buat orang yang bahkan sebelum mam saja sudah jadi alasan aku beruntung hari ini. Sekarang bangun, dunia menunggu versi terbaiknya: kamu.",
    "Bangun, Bebi. Matahari sudah kerja dari tadi, masa kalah semangat sama matahari. Becanda — bangun pelan-pelan saja, aku temani dari pesan ini sampai kamu benar-benar melek.",
    "Selamat pagi, Bebi. Agenda resmi hari ini: ingat kalau kamu disayang dan minum air yang cukup. Semangat, kamu bisa.",
    "Selamat pagi, Bebi. Agenda resmi hari ini: istirahat seperlunya dan senyum ke cermin. Semangat, kamu bisa.",
    "Selamat pagi, Bebi. Agenda resmi hari ini: kerja secukupnya dan kabar-kabaran sama aku. Semangat, kamu bisa.",
    "Bangun pagi itu berat, aku tahu. Makanya aku siapkan alasan bangun terbaik: hari ini ada satu hari lagi buat kita. Selamat pagi, Bebi.",
    "Pagi, Mayor Manis. Laporan pagi: matahari sudah terbit, burung sudah berisik, dan aku sudah kangen. Hari ini kita mulai dengan semangat yang cukup ya.",
    "Selamat pagi. Sebelum dunia meminta apa-apa darimu hari ini, aku duluan yang meminta: ingat ada aku di timmu. Sisanya urusan dunia, biar dunia yang antre.",
    "Selamat pagi. Sebelum dunia meminta apa-apa darimu hari ini, aku duluan yang meminta: mam jangan telat. Sisanya urusan dunia, biar dunia yang antre.",
    "Selamat pagi, Bebi. Agenda resmi hari ini: tertawa minimal tiga kali dan minum air yang cukup. Semangat, kamu bisa.",
    "Pagi, Pemilik Senyum Braga. Laporan pagi: matahari sudah terbit, burung sudah berisik, dan aku sudah kangen. Hari ini kita mulai dengan rencana yang ringan ya.",
    "Selamat pagi. Sebelum dunia meminta apa-apa darimu hari ini, aku duluan yang meminta: jaga dirimu baik-baik. Sisanya urusan dunia, biar dunia yang antre.",
    "Pagi, Mayor Gemas. Laporan pagi: matahari sudah terbit, burung sudah berisik, dan aku sudah kangen. Hari ini kita mulai dengan rencana yang ringan ya.",
    "Selamat pagi, Bebi. Agenda resmi hari ini: tertawa minimal tiga kali dan kabar-kabaran sama aku. Semangat, kamu bisa.",
    "Pagi, Ratu Rebahan. Laporan pagi: matahari sudah terbit, burung sudah berisik, dan aku sudah kangen. Hari ini kita mulai dengan mam yang enak ya.",
    "Pagi, Kapten Bobok. Laporan pagi: matahari sudah terbit, burung sudah berisik, dan aku sudah kangen. Hari ini kita mulai dengan senyum ke cermin ya.",
    "Pagi ini di warung bakso langganan kita cuacanya subuh yang sejuk — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bos Tutu.",
    "Alarm boleh berbunyi, matahari boleh terbit — tapi hari resmiku baru dimulai pas kamu membalas pesan pagi ini. Selamat pagi, Bebi. Aku tunggu tanda kehidupan darimu sambil lihat foto kita.",
    "Selamat pagi dari Dudu cabang manusia. Laporan: tutu sudah disiapkan, semangat sudah dipanaskan, dan sayang sudah dalam posisi siaga penuh. Bubu-ku boleh bangun sekarang — pelan-pelan saja, tidak ada yang mengejar.",
    "Pagi ini di pasar malam cuacanya pelangi sore — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nyonya Scrunch.",
    "Alarm boleh berbunyi, matahari boleh terbit — tapi hari resmiku baru dimulai pas kamu membalas pesan pagi ini. Selamat pagi, Bebi. Aku tunggu tanda kehidupan darimu sambil rencana hal manis buatmu.",
    "Pagi ini di kaki gunung cuacanya embun pagi — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Ratu Manyun.",
    "Pagi ini di tepi danau cuacanya senja keemasan — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nyonya Peyuk.",
    "Pagi ini di kaki gunung cuacanya hujan deras — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Putri Manyun.",
    "Pagi ini di kebun teh cuacanya mendung manja — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Putri Braga.",
    "Pagi ini di taman safari mini cuacanya malam berbintang — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nona Tutu.",
    "Pagi ini di kafe kecil di pojok jalan cuacanya siang yang terik — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bos Kecil.",
    "Pagi ini di Kota Tua cuacanya embun pagi — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Komandan Manja.",
    "Pagi ini di tepi danau cuacanya mendung manja — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nona Tutu.",
    "Pagi ini di galeri seni cuacanya angin sore — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bos Kecil.",
    "Pagi ini di halte bus cuacanya malam berbintang — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nona Tutu.",
    "Pagi ini di toko buku cuacanya kabut tipis — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Kapten Peyuk.",
    "Pagi ini di pasar tradisional cuacanya malam berbintang — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bos Kecil.",
    "Pagi ini di teras rumah cuacanya siang yang terik — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Mayor Gemas.",
    "Pagi ini di taman safari mini cuacanya mendung manja — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Duta Senyum.",
    "Pagi ini di warung kopi cuacanya hujan gerimis — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Mayor Manis.",
    "Pagi ini di rumah makan padang cuacanya cerah ceria — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nyonya Peyuk.",
    "Pagi ini di bukit kecil cuacanya hujan deras — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nona Tutu.",
    "Pagi ini di kafe kecil di pojok jalan cuacanya berangin sepoi — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bos Tutu.",
    "Pagi ini di stasiun cuacanya hujan deras — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nona Peluk.",
    "Pagi ini di angkringan cuacanya subuh yang sejuk — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Ratu Manyun.",
    "Pagi ini di rooftop gedung cuacanya mendung manja — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bos Tutu.",
    "Pagi ini di balkon kos cuacanya cerah ceria — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bos Tutu.",
    "Pagi ini di dermaga cuacanya cerah ceria — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bos Kecil.",
    "Pagi ini di taman kota cuacanya kabut tipis — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bebi Bubu.",
    "Pagi ini di taman bunga cuacanya cerah setelah hujan — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Mayor Gemas.",
    "Pagi ini di kebun teh cuacanya kabut tipis — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nyonya Peyuk.",
    "Pagi ini di Braga cuacanya berangin sepoi — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nona Tutu.",
    "Pagi ini di alun-alun cuacanya mendung manja — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Kapten Bobok.",
    "Pagi ini di food court mall cuacanya hujan deras — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Ratu Rebahan.",
    "Pagi ini di museum cuacanya cerah setelah hujan — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Putri Braga.",
    "Pagi ini di dermaga cuacanya pelangi sore — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nona Tutu.",
    "Pagi ini di taman safari mini cuacanya cerah ceria — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Mayor Manis.",
    "Pagi ini di dermaga cuacanya kabut tipis — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Mayor Gemas.",
    "Pagi ini di bukit kecil cuacanya embun pagi — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Kapten Peyuk.",
    "Pagi ini di kebun teh cuacanya hujan gerimis — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Kapten Peyuk.",
    "Pagi ini di pasar malam cuacanya angin sore — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nona Tutu.",
    "Pagi ini di taman bermain cuacanya mendung galau — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Putri Braga.",
    "Pagi ini di alun-alun cuacanya kabut tipis — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Putri Manyun.",
    "Pagi ini di bioskop cuacanya cerah ceria — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Kapten Peyuk.",
    "Pagi ini di jembatan tua cuacanya pelangi sore — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Kapten Bobok.",
    "Pagi ini di stasiun cuacanya mendung galau — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Komandan Manja.",
    "Pagi ini di taman bunga cuacanya rintik hujan — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Putri Braga.",
    "Pagi ini di bangku taman cuacanya cerah setelah hujan — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Kapten Peyuk.",
    "Pagi ini di warung tenda cuacanya embun pagi — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bos Kecil.",
    "Pagi ini di warung kopi cuacanya angin sore — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Kapten Peyuk.",
    "Pagi ini di dermaga cuacanya mendung galau — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Ratu Manyun.",
    "Pagi ini di rooftop gedung cuacanya rintik hujan — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Kapten Peyuk.",
    "Pagi ini di Kota Tua cuacanya malam berbintang — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bos Tutu.",
    "Pagi ini di Dago cuacanya subuh yang sejuk — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Duta Senyum.",
    "Pagi ini di kebun binatang cuacanya cerah setelah hujan — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Duta Cendol.",
    "Pagi ini di galeri seni cuacanya berangin sepoi — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Kapten Bobok.",
    "Pagi ini di bukit kecil cuacanya berangin sepoi — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Putri Braga.",
    "Pagi ini di warung kopi cuacanya subuh yang sejuk — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bos Kecil.",
    "Pagi ini di warung kopi cuacanya berangin sepoi — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Ratu Manyun.",
    "Pagi ini di Braga cuacanya kabut tipis — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Kapten Bobok.",
    "Pagi ini di taman bunga cuacanya siang yang terik — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Mayor Manis.",
    "Pagi ini di kebun binatang cuacanya subuh yang sejuk — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Bebi Bubu.",
    "Pagi ini di angkringan cuacanya mendung galau — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nyonya Scrunch.",
    "Pagi ini di taman safari mini cuacanya hujan deras — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Putri Manyun.",
    "Pagi ini di bangku taman cuacanya mendung manja — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nona Peluk.",
    "Pagi ini di tepi sawah cuacanya cerah setelah hujan — dan kabar terbaiknya: ada kamu yang bangun di dunia yang sama denganku. Sisanya bonus. Selamat pagi, Nona Tutu."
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
    ctx.fillText("✨ Gosok di sini, Bebi ✨", cv.width / 2, cv.height / 2 - 6);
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
        bear.src = popped % 2 ? "bubu/bubu-lucu.gif" : "bubu/love-alpha.webp";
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
          : "🎉 Takdir berkata: " + win + " — siap-siap ya, Bebi!";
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
    setTimeout(() => { if (caught < 10) { stop(); $("starMsg").textContent = "Waktunya habis — bintang: " + caught + "/10. Coba lagi, Bebi!"; } }, 25000);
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

const STICKER_WALL = [{"s": "bubu/mega/angry-1.webp", "m": "Ngambek 😤"}, {"s": "bubu/mega/angry-2.gif", "m": "Ngambek 😤"}, {"s": "bubu/mega/angry-3.gif", "m": "Ngambek 😤"}, {"s": "bubu/mega/baby-1.gif", "m": "Imut 🐣"}, {"s": "bubu/mega/baby-2.gif", "m": "Imut 🐣"}, {"s": "bubu/mega/baby-3.gif", "m": "Imut 🐣"}, {"s": "bubu/mega/birthday-3.webp", "m": "Ultah 🎂"}, {"s": "bubu/mega/blush-1.gif", "m": "Malu-malu 🙈"}, {"s": "bubu/mega/blush-2.gif", "m": "Malu-malu 🙈"}, {"s": "bubu/mega/blush-3.gif", "m": "Malu-malu 🙈"}, {"s": "bubu/mega/bye-1.gif", "m": "Dadah 👋"}, {"s": "bubu/mega/bye-2.gif", "m": "Dadah 👋"}, {"s": "bubu/mega/bye-3.webp", "m": "Dadah 👋"}, {"s": "bubu/mega/cooking-1.webp", "m": "Masak 🍳"}, {"s": "bubu/mega/cooking-2.gif", "m": "Masak 🍳"}, {"s": "bubu/mega/cry-3.webp", "m": "Sedih 🥺"}, {"s": "bubu/mega/dance-1.webp", "m": "Nari 💃"}, {"s": "bubu/mega/eating-1.gif", "m": "Makan 🍜"}, {"s": "bubu/mega/eating-2.gif", "m": "Makan 🍜"}, {"s": "bubu/mega/eating-3.gif", "m": "Makan 🍜"}, {"s": "bubu/mega/fighting-2.gif", "m": "Berantem 😾"}, {"s": "bubu/mega/flower-2.gif", "m": "Bunga 🌸"}, {"s": "bubu/mega/flower-3.gif", "m": "Bunga 🌸"}, {"s": "bubu/mega/gaming-1.webp", "m": "Main Game 🎮"}, {"s": "bubu/mega/gaming-2.gif", "m": "Main Game 🎮"}, {"s": "bubu/mega/gaming-3.gif", "m": "Main Game 🎮"}, {"s": "bubu/mega/goodmorning-1.gif", "m": "Pagi ☀️"}, {"s": "bubu/mega/goodmorning-2.gif", "m": "Pagi ☀️"}, {"s": "bubu/mega/goodmorning-3.webp", "m": "Pagi ☀️"}, {"s": "bubu/mega/goodnight-1.gif", "m": "Malem 🌙"}, {"s": "bubu/mega/goodnight-2.webp", "m": "Malem 🌙"}, {"s": "bubu/mega/happy-1.gif", "m": "Senang 😄"}, {"s": "bubu/mega/happy-2.gif", "m": "Senang 😄"}, {"s": "bubu/mega/happy-3.gif", "m": "Senang 😄"}, {"s": "bubu/mega/heart-1.webp", "m": "Hati 💗"}, {"s": "bubu/mega/heart-2.gif", "m": "Hati 💗"}, {"s": "bubu/mega/heart-3.gif", "m": "Hati 💗"}, {"s": "bubu/mega/hello-1.gif", "m": "Halo 👋"}, {"s": "bubu/mega/hug-1.gif", "m": "Peluk 🤗"}, {"s": "bubu/mega/hug-2.gif", "m": "Peluk 🤗"}, {"s": "bubu/mega/hug-3.gif", "m": "Peluk 🤗"}, {"s": "bubu/mega/jealous-1.gif", "m": "Cemburu 😒"}, {"s": "bubu/mega/jealous-2.gif", "m": "Cemburu 😒"}, {"s": "bubu/mega/jealous-3.gif", "m": "Cemburu 😒"}, {"s": "bubu/mega/kiss-1.webp", "m": "Cium 😘"}, {"s": "bubu/mega/kiss-2.gif", "m": "Cium 😘"}, {"s": "bubu/mega/kiss-3.gif", "m": "Cium 😘"}, {"s": "bubu/mega/laughing-1.webp", "m": "Ketawa 😂"}, {"s": "bubu/mega/laughing-2.gif", "m": "Ketawa 😂"}, {"s": "bubu/mega/laughing-3.gif", "m": "Ketawa 😂"}, {"s": "bubu/mega/love-1.gif", "m": "Cinta ❤️"}, {"s": "bubu/mega/love-2.gif", "m": "Cinta ❤️"}, {"s": "bubu/mega/love-3.gif", "m": "Cinta ❤️"}, {"s": "bubu/mega/missyou-1.gif", "m": "Kangen 🥹"}, {"s": "bubu/mega/missyou-2.gif", "m": "Kangen 🥹"}, {"s": "bubu/mega/music-1.gif", "m": "Musik 🎵"}, {"s": "bubu/mega/music-3.gif", "m": "Musik 🎵"}, {"s": "bubu/mega/playing-1.gif", "m": "Main 🧸"}, {"s": "bubu/mega/playing-2.gif", "m": "Main 🧸"}, {"s": "bubu/mega/playing-3.gif", "m": "Main 🧸"}, {"s": "bubu/mega/propose-1.webp", "m": "Lamaran 💍"}, {"s": "bubu/mega/propose-2.gif", "m": "Lamaran 💍"}, {"s": "bubu/mega/propose-3.gif", "m": "Lamaran 💍"}, {"s": "bubu/mega/rain-2.webp", "m": "Hujan 🌧️"}, {"s": "bubu/mega/running-2.gif", "m": "Lari 🏃"}, {"s": "bubu/mega/running-3.webp", "m": "Lari 🏃"}, {"s": "bubu/mega/sad-1.gif", "m": "Sedih 🥺"}, {"s": "bubu/mega/sad-2.gif", "m": "Sedih 🥺"}, {"s": "bubu/mega/sad-3.gif", "m": "Sedih 🥺"}, {"s": "bubu/mega/shy-1.gif", "m": "Malu 🙈"}, {"s": "bubu/mega/shy-2.gif", "m": "Malu 🙈"}, {"s": "bubu/mega/shy-3.gif", "m": "Malu 🙈"}, {"s": "bubu/mega/sick-2.webp", "m": "Sakit 🤒"}, {"s": "bubu/mega/sick-3.webp", "m": "Sakit 🤒"}, {"s": "bubu/mega/sleep-1.gif", "m": "Tidur 😴"}, {"s": "bubu/mega/sleep-2.gif", "m": "Tidur 😴"}, {"s": "bubu/mega/sleep-3.gif", "m": "Tidur 😴"}, {"s": "bubu/mega/sorry-2.gif", "m": "Maaf 🥺"}, {"s": "bubu/mega/sseeyall-1.gif", "m": "Sseeyall ✨"}, {"s": "bubu/mega/sseeyall-2.gif", "m": "Sseeyall ✨"}, {"s": "bubu/mega/sseeyall-3.gif", "m": "Sseeyall ✨"}, {"s": "bubu/mega/thankyou-1.webp", "m": "Makasih 🙏"}, {"s": "bubu/mega/walking-1.gif", "m": "Jalan 🚶"}, {"s": "bubu/mega/walking-2.gif", "m": "Jalan 🚶"}, {"s": "bubu/mega/walking-3.gif", "m": "Jalan 🚶"}, {"s": "bubu/mega/winter-3.webp", "m": "Dingin 🧣"}, {"s": "bubu/mega/working-1.gif", "m": "Kerja 💼"}, {"s": "bubu/mega/working-2.gif", "m": "Kerja 💼"}, {"s": "bubu/mega/working-3.gif", "m": "Kerja 💼"}, {"s": "bubu/mega/stat-angry-1.jpg", "m": "Ngambek 😤"}, {"s": "bubu/mega/stat-baby-1.gif", "m": "Imut 🐣"}, {"s": "bubu/mega/stat-birthday-1.jpg", "m": "Ultah 🎂"}, {"s": "bubu/mega/stat-blush-1.gif", "m": "Malu-malu 🙈"}, {"s": "bubu/mega/stat-bye-1.jpg", "m": "Dadah 👋"}, {"s": "bubu/mega/stat-cooking-1.webp", "m": "Masak 🍳"}, {"s": "bubu/mega/stat-cry-1.webp", "m": "Sedih 🥺"}, {"s": "bubu/mega/stat-dance-1.jpg", "m": "Nari 💃"}, {"s": "bubu/mega/stat-eating-1.gif", "m": "Makan 🍜"}, {"s": "bubu/mega/stat-fighting-1.jpg", "m": "Berantem 😾"}, {"s": "bubu/mega/stat-flower-1.jpg", "m": "Bunga 🌸"}, {"s": "bubu/mega/stat-goodnight-1.webp", "m": "Malem 🌙"}, {"s": "bubu/mega/stat-happy-1.gif", "m": "Senang 😄"}, {"s": "bubu/mega/stat-heart-1.webp", "m": "Hati 💗"}, {"s": "bubu/mega/stat-hello-1.jpg", "m": "Halo 👋"}, {"s": "bubu/mega/stat-jealous-1.webp", "m": "Cemburu 😒"}, {"s": "bubu/mega/stat-love-1.webp", "m": "Cinta ❤️"}, {"s": "bubu/mega/stat-missyou-1.jpg", "m": "Kangen 🥹"}, {"s": "bubu/mega/stat-music-1.jpg", "m": "Musik 🎵"}, {"s": "bubu/mega/stat-playing-1.gif", "m": "Main 🧸"}, {"s": "bubu/mega/stat-propose-1.jpg", "m": "Lamaran 💍"}, {"s": "bubu/mega/stat-rain-1.webp", "m": "Hujan 🌧️"}, {"s": "bubu/mega/stat-running-1.jpg", "m": "Lari 🏃"}, {"s": "bubu/mega/stat-shy-1.gif", "m": "Malu 🙈"}, {"s": "bubu/mega/stat-sick-1.jpg", "m": "Sakit 🤒"}, {"s": "bubu/mega/stat-sleep-1.gif", "m": "Tidur 😴"}, {"s": "bubu/mega/stat-sorry-1.gif", "m": "Maaf 🥺"}, {"s": "bubu/mega/stat-thankyou-1.jpg", "m": "Makasih 🙏"}, {"s": "bubu/mega/stat-walking-1.webp", "m": "Jalan 🚶"}, {"s": "bubu/mega/stat-winter-1.jpg", "m": "Dingin 🧣"}, {"s": "bubu/mega/stat-working-1.gif", "m": "Kerja 💼"}];

/* ============================================================
   GELOMBANG EKSPANSI — games, pabrik kata, utilitas
   ============================================================ */
const BUBU_ALL = ["bubu/bubu-peluk.gif","bubu/bubu-cium.gif","bubu/bubu-cium2.gif","bubu/bubu-cium3.gif","bubu/bubu-dekat.gif","bubu/bubu-mawar.gif","bubu/bubu-tenang.gif","bubu/bubu-halo.gif","bubu/bubu-tidur.gif","bubu/bubu-tidur2.gif","bubu/bubu-tidur3.webp","bubu/bubu-sedih.gif","bubu/bubu-khawatir.gif","bubu/bubu-datar.gif","bubu/bubu-malam.gif","bubu/bubu-makan.gif","bubu/bubu-makan2.gif","bubu/bubu-makan3.gif","bubu/bubu-main.gif","bubu/bubu-boba.gif","bubu/bubu-santai.gif","bubu/bubu-insomnia.gif","bubu/bubu-kue.gif","bubu/bubu-lucu.gif","bubu/bubu-ngantuk.gif","bubu/bubu-intip.gif","bubu/bubu-nyengir.gif","bubu/bubu-nempel.gif","bubu/bubu-tepok.gif","bubu/bubu-jalan2.gif","bubu/bubu-berdua.gif","bubu/bubu-tengkurap.gif","bubu/bubu-kamar.gif","bubu/bubu-sayang.gif","bubu/love-alpha.webp"];
/* ---- Dinding Stiker RAKSASA "Dunia Bubu Dudu" (mega + full pool) ---- */
const WALL_LABELS = { cium: "Cium 😘", peluk: "Peluk 🤗", sayang: "Sayang ❤️", tidur: "Bobok 😴", makan: "Mam 🍰", sedih: "Sedih 🥺", marah: "Ngambek 😤", ketawa: "Ketawa 😂", malu: "Malu 🙈", sakit: "Sakit 🤒", kerja: "Sibuk 💼", musik: "Musik 🎵", main: "Main 🎮", mandi: "Segar 🛁", hujan: "Hujan 🌧️", ultah: "Ultah 🎂", bunga: "Bunga 🌹", pagi: "Pagi 🌅", hai: "Hai 👋", kaget: "Kaget 😲", dingin: "Dingin ❄️", jalan: "Jalan 🛵", olahraga: "Sport 🏃", nikah: "Nikah 💍", campuran: "Campuran ✨" };
(function () {
  const wall = $("stickerWall"); if (!wall) return;
  const pool = [];
  if (typeof STICKER_WALL !== "undefined") STICKER_WALL.forEach(w => pool.push({ s: w.s, m: [w.m] }));
  if (typeof FULL_POOL !== "undefined") FULL_POOL.forEach(w => pool.push({ s: w.s, m: w.m.map(k => WALL_LABELS[k] || k) }));
  const counter = $("wallCounter");
  if (counter) counter.textContent = `🎉 ${pool.length.toLocaleString("id-ID")} stiker Bubu Dudu asli terkumpul di sini!`;
  const counts = {};
  pool.forEach(w => w.m.forEach(l => { counts[l] = (counts[l] || 0) + 1; }));
  const labels = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 18);
  let filter = "Semua", shown = 0;
  const PAGE = 24;
  const chips = $("wallChips");
  const moreBtn = document.createElement("button");
  moreBtn.className = "btn btn-ghost"; moreBtn.style.gridColumn = "1 / -1";
  function filtered() { return filter === "Semua" ? pool : pool.filter(w => w.m.includes(filter)); }
  function renderMore() {
    const list = filtered();
    const frag = document.createDocumentFragment();
    list.slice(shown, shown + PAGE).forEach(item => {
      const b = document.createElement("button");
      b.type = "button";
      const label = item.m[0] || "Bubu Dudu";
      b.innerHTML = `<img src="${item.s}" alt="Stiker Bubu Dudu — ${escapeHtml(label)}" loading="lazy" /><span style="font-size:11px;font-weight:700">${escapeHtml(label)}</span>`;
      b.addEventListener("click", () => {
        $("stickerMsg").textContent = `Stiker "${label}" — Bubu & Dudu ikut merayakan harimu, Bebi.`;
        popSound(); burstHearts(3);
      });
      frag.appendChild(b);
    });
    shown += PAGE;
    wall.insertBefore(frag, moreBtn);
    moreBtn.textContent = shown < list.length ? `Muat Lagi 🎞️ (${Math.min(shown, list.length)}/${list.length})` : `Udah semua — ${list.length} stiker! 🎉`;
    moreBtn.disabled = shown >= list.length;
  }
  if (chips) {
    ["Semua", ...labels].forEach(l => {
      const c = document.createElement("button");
      c.type = "button"; c.textContent = l === "Semua" ? `Semua (${pool.length})` : `${l} (${counts[l]})`;
      if (l === "Semua") c.className = "active";
      c.addEventListener("click", () => {
        filter = l; shown = 0;
        chips.querySelectorAll("button").forEach(x => x.classList.remove("active"));
        c.classList.add("active");
        wall.querySelectorAll("button:not(:last-child)").forEach(x => x.remove());
        renderMore(); popSound();
      });
      chips.appendChild(c);
    });
  }
  wall.appendChild(moreBtn);
  moreBtn.addEventListener("click", renderMore);
  renderMore();
})();

/* ---- Hujan stiker: HANYA aset ber-alpha asli (tidak ada kotak putih) ---- */
const MEGA_ALPHA = ["bubu/mega/angry-3.gif", "bubu/mega/birthday-3.webp", "bubu/mega/cooking-1.webp", "bubu/mega/cry-3.webp", "bubu/mega/gaming-1.webp", "bubu/mega/gaming-2.gif", "bubu/mega/goodmorning-1.gif", "bubu/mega/heart-1.webp", "bubu/mega/hug-2.gif", "bubu/mega/kiss-3.gif", "bubu/mega/laughing-3.gif", "bubu/mega/love-2.gif", "bubu/mega/love-3.gif", "bubu/mega/missyou-1.gif", "bubu/mega/propose-1.webp", "bubu/mega/rain-2.webp", "bubu/mega/running-2.gif", "bubu/mega/sick-2.webp", "bubu/mega/sick-3.webp", "bubu/mega/sleep-1.gif", "bubu/mega/stat-cooking-1.webp", "bubu/mega/stat-heart-1.webp", "bubu/mega/stat-walking-1.webp", "bubu/mega/thankyou-1.webp", "bubu/mega/winter-3.webp", "bubu/mega/working-1.gif", "bubu/mini/mini-circle.png", "bubu/mini/mini-halo.png", "bubu/mini/mini-pocky.png"];
const FULL_ALPHA = (typeof FULL_POOL !== "undefined") ? FULL_POOL.filter(w => w.a).map(w => w.s) : [];
const MEGA_RAIN = MEGA_ALPHA.concat(FULL_ALPHA);
function bearRainMega(n) {
  if (window.__fxRain) { window.__fxRain(n, MEGA_RAIN); return; }
  const layer = $("rainLayer"); if (!layer) return;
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
    let anyVisible = false;
    gal.querySelectorAll(".polaroid").forEach(card => {
      const src = card.querySelector("img").getAttribute("src");
      const show = f === "semua" || (f === "favorit" ? favSet.has(src) : card.dataset.cat === f);
      card.style.display = show ? "" : "none";
      if (show) anyVisible = true;
    });
    const ge = $("galleryEmpty"); if (ge) ge.hidden = anyVisible;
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
    $("tttMsg").textContent = "Giliran kamu, Bebi.";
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
      $("reactMsg").textContent = ms < 250 ? "Secepat itu?! Kangenmu memang level kilat. Aku juga, tahu." : ms < 450 ? "Cepat! Kangen yang terlatih dengan baik." : "Pelan-pelan aja, Bebi. Kangen nggak harus balapan — yang penting sampai.";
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
    if (!layer) return;
    // Jaga DOM tetap ramping: item mode hujan/salju yang masih hidup dibatasi,
    // sisanya yang paling tua dibuang dulu (efek visualnya tetap sama penuh).
    const alive = layer.querySelectorAll(".mode-rain-item, .mode-snow-item");
    const MAXMODE = 80;
    if (alive.length + n > MAXMODE) {
      const excess = alive.length + n - MAXMODE;
      for (let i = 0; i < excess && i < alive.length; i++) alive[i].remove();
    }
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = cls; s.textContent = txt;
      s.style.left = Math.random() * 96 + "vw";
      s.style.fontSize = (14 + Math.random() * 16) + "px";
      const dur = 1.8 + Math.random() * 2;
      s.style.animationDuration = dur + "s";
      layer.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
      // Cadangan: kalau animationend tidak sempat terpanggil (tab berpindah, dsb.), tetap dibersihkan.
      setTimeout(() => s.remove(), dur * 1000 + 600);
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
const BOTIL_PROTECT = ["Shalmaria Lastrima", "Shalmaria", "Mi Amor", "Bebi", "Farhan", "Bubu", "Dudu", "Yier", "Wingstop", "Mercu Buana", "S.Psi", "Braga"];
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

/* ============================================================
   WAVE 3 — MESIN EFEK ANTI-LAG (satu canvas, satu rAF, pooling)
   Semua efek partikel lama (confetti DOM, hati DOM, hujan stiker
   DOM) dialihkan ke sini. Anggaran global keras: maks 120
   partikel hidup; spam tombol digabung jadi satu pertunjukan.
   ============================================================ */
(function () {
  const MAX = 120;
  const PALETTE = ["#FF5C8A", "#FF9E00", "#FFC7D6", "#B07D4F", "#FF6B9D", "#F25C00"];
  let canvas = null, ctx = null, raf = 0, running = false, hidden = false;
  const pool = [];            // partikel hidup (objek dipakai ulang)
  const dead = [];            // objek bekas untuk dipakai lagi
  const imgCache = new Map(); // url -> Image
  const lastRun = { confetti: 0, hearts: 0, rain: 0, burst: 0 };
  const COOLDOWN = { confetti: 800, hearts: 350, rain: 1200, burst: 120 };

  function reducedMotion() {
    try {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
      if (document.body && /reduce|tenang/i.test(document.body.className)) return true;
    } catch (e) {}
    return false;
  }
  function ensureCanvas() {
    if (canvas) return ctx !== null;
    try {
      canvas = document.createElement("canvas");
      canvas.id = "fxCanvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(innerWidth * dpr);
      canvas.height = Math.floor(innerHeight * dpr);
      ctx = canvas.getContext ? canvas.getContext("2d") : null;
      if (ctx) ctx.scale(dpr, dpr);
    } catch (e) { ctx = null; }
    return ctx !== null;
  }
  let resizeT = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => { canvas = null; }, 250);
  });
  document.addEventListener("visibilitychange", () => {
    hidden = document.hidden;
    if (hidden && running) { cancelAnimationFrame(raf); running = false; }
    else if (!hidden && pool.length) start();
  });

  function obtain() {
    if (pool.length >= MAX) {
      const old = pool.shift();       // daur ulang yang paling tua, instan
      if (old) dead.push(old);
    }
    return dead.pop() || {};
  }
  function add(p) { const o = obtain(); Object.assign(o, p); pool.push(o); start(); }
  function countKind(k) { let n = 0; for (const p of pool) if (p.kind === k) n++; return n; }

  function start() {
    if (running || hidden || !pool.length) return;
    ensureCanvas();
    running = true;
    raf = requestAnimationFrame(tick);
  }
  let lastT = 0;
  function tick(t) {
    if (!running) return;
    const dt = Math.min(50, t - (lastT || t)); lastT = t;
    const f = dt / 16.7;
    for (let i = pool.length - 1; i >= 0; i--) {
      const p = pool[i];
      p.life -= dt;
      if (p.life <= 0) { pool.splice(i, 1); dead.push(p); continue; }
      p.vy += (p.grav || 0) * f;
      p.x += p.vx * f; p.y += p.vy * f;
      p.rot += (p.vr || 0) * f;
      if (p.kind === "confetti") p.x += Math.sin((p.life + p.seed) / 160) * 0.7 * f;
      if (p.kind === "img" && p.y > innerHeight + 90) { pool.splice(i, 1); dead.push(p); }
    }
    draw();
    if (pool.length) raf = requestAnimationFrame(tick);
    else { running = false; if (ctx) ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  function drawHeart(x, y, s, color, alpha) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = alpha;
    ctx.fillStyle = color; ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.bezierCurveTo(-5, -2, -2.6, -6, 0, -3.4);
    ctx.bezierCurveTo(2.6, -6, 5, -2, 0, 3);
    ctx.fill(); ctx.restore();
  }
  function draw() {
    if (!ctx) return;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of pool) {
      const a = Math.max(0, Math.min(1, p.life / 350));
      if (p.kind === "heart") drawHeart(p.x, p.y, p.size / 5, p.color, a);
      else if (p.kind === "confetti") {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = a;
        ctx.fillStyle = p.color; ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2); ctx.restore();
      } else if (p.kind === "spark") {
        ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size / 4, 0, 7); ctx.fill(); ctx.restore();
      } else if (p.kind === "star") {
        ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = p.color; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 9, p.y - p.vy * 9); ctx.stroke();
        drawHeart(p.x, p.y, 1.1, p.color, a); ctx.restore();
      } else if (p.kind === "img") {
        const im = imgCache.get(p.src);
        if (im && im.complete && im.naturalWidth) {
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.min(1, a + 0.25);
          ctx.drawImage(im, -p.size / 2, -p.size / 2, p.size, p.size); ctx.restore();
        }
      }
    }
  }
  function imgFor(src) {
    if (!imgCache.has(src)) {
      if (imgCache.size > 28) imgCache.delete(imgCache.keys().next().value);
      const im = new Image(); im.src = src; imgCache.set(src, im);
    }
    return imgCache.get(src);
  }
  const R = Math.random;

  /* ---- API efek (menimpa versi DOM lama) ---- */
  window.__fxSpawnConfetti = function (count) {
    if (reducedMotion()) count = Math.min(count, 10);
    const now = performance.now();
    if (now - lastRun.confetti < COOLDOWN.confetti) count = Math.min(count, Math.max(0, 46 - countKind("confetti")));
    lastRun.confetti = now;
    for (let i = 0; i < count; i++) add({
      kind: "confetti", x: R() * innerWidth, y: -20 - R() * innerHeight * 0.35,
      vx: (R() - 0.5) * 1.6, vy: 2 + R() * 2.6, grav: 0.012, rot: R() * 6.3, vr: (R() - 0.5) * 0.24,
      size: 7 + R() * 8, color: PALETTE[(R() * PALETTE.length) | 0], life: 2600 + R() * 1400, seed: R() * 900
    });
    return pool.length;
  };
  window.__fxBurstHearts = function (n, x, y) {
    if (reducedMotion()) n = Math.min(n, 4);
    const now = performance.now();
    if (now - lastRun.hearts < COOLDOWN.hearts) n = Math.min(n, Math.max(0, 30 - countKind("heart")));
    lastRun.hearts = now;
    const cx = x != null ? x : innerWidth / 2, cy = y != null ? y : innerHeight * 0.55;
    for (let i = 0; i < n; i++) add({
      kind: "heart", x: cx + (R() - 0.5) * 130, y: cy + (R() - 0.5) * 40,
      vx: (R() - 0.5) * 1.1, vy: -1.2 - R() * 1.8, grav: -0.008, rot: 0, vr: 0,
      size: 11 + R() * 15, color: PALETTE[(R() * PALETTE.length) | 0], life: 1500 + R() * 900, seed: R() * 900
    });
    return pool.length;
  };
  window.__fxTapHeart = function (x, y) {
    add({ kind: "heart", x, y, vx: (R() - 0.5) * 0.5, vy: -1.6, grav: -0.01, rot: 0, vr: 0, size: 15, color: "#FF5C8A", life: 950, seed: 0 });
    for (let i = 0; i < 3; i++) add({ kind: "spark", x, y, vx: (R() - 0.5) * 2.4, vy: -R() * 2, grav: 0.03, rot: 0, vr: 0, size: 8, color: PALETTE[(R() * 3) | 0], life: 550, seed: 0 });
  };
  window.__fxSparkBurst = function (x, y) {
    const now = performance.now();
    if (now - lastRun.burst < COOLDOWN.burst) return;
    lastRun.burst = now;
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.28;
      add({ kind: "spark", x, y, vx: Math.cos(a) * (1.4 + R()), vy: Math.sin(a) * (1.4 + R()), grav: 0.015, rot: 0, vr: 0, size: 9, color: PALETTE[(R() * PALETTE.length) | 0], life: 620, seed: 0 });
    }
  };
  window.__fxShootingStar = function () {
    add({ kind: "star", x: innerWidth * (0.25 + R() * 0.6), y: innerHeight * (0.08 + R() * 0.2), vx: 5.5 + R() * 3, vy: 2.4 + R() * 1.4, grav: 0, rot: 0, vr: 0, size: 10, color: "#FFD166", life: 1150, seed: 0 });
  };
  window.__fxRain = function (n, sources) {
    if (reducedMotion()) n = Math.min(n, 4);
    const now = performance.now();
    if (now - lastRun.rain < COOLDOWN.rain) n = Math.min(n, Math.max(0, 22 - countKind("img")));
    lastRun.rain = now;
    if (!sources || !sources.length) return;
    for (let i = 0; i < n; i++) {
      const src = sources[(R() * sources.length) | 0];
      imgFor(src);
      add({ kind: "img", src, x: R() * innerWidth, y: -70 - R() * innerHeight * 0.4, vx: (R() - 0.5) * 0.5, vy: 1.7 + R() * 1.7, grav: 0.004, rot: (R() - 0.5) * 0.5, vr: (R() - 0.5) * 0.01, size: 46 + R() * 42, life: 9000, seed: 0 });
    }
    return pool.length;
  };
  window.__fx = {
    MAX, alive: () => pool.length, countKind,
    reset: () => { pool.length = 0; dead.length = 0; }
  };
})();

/* Timpa fungsi efek lama dengan versi mesin canvas */
function spawnConfetti(count) { return window.__fxSpawnConfetti(count || 40); }
function burstHearts(n) { return window.__fxBurstHearts(n || 10); }
function spawnTapHeart(x, y) { return window.__fxTapHeart(x, y); }
function spawnSparkBurst(x, y) { return window.__fxSparkBurst(x, y); }
function spawnShootingStar() { return window.__fxShootingStar(); }
function bearRain(count) {
  const srcs = (typeof MEGA_RAIN !== "undefined" && MEGA_RAIN.length) ? MEGA_RAIN : ["bubu/love-alpha.webp"];
  return window.__fxRain(count || 10, srcs);
}

/* ============================================================
   WAVE 3 — TAMAN BERMAIN BEBI (bagian 1: generator & alat)
   ============================================================ */
(function () {
  const root = document.getElementById("tbRoot");
  if (!root || typeof WORDS === "undefined") return;
  const grid = document.createElement("div");
  grid.className = "tb-grid";
  root.appendChild(grid);
  const R = Math.random;
  const pick = arr => arr[(R() * arr.length) | 0];
  function card(title, desc) {
    const c = document.createElement("div");
    c.className = "tb-card";
    c.innerHTML = `<h3>${title}</h3>` + (desc ? `<p class="tb-desc">${desc}</p>` : "");
    grid.appendChild(c);
    return c;
  }
  function out(c, initial) {
    const o = document.createElement("div");
    o.className = "tb-out"; o.textContent = initial || "—";
    c.appendChild(o); return o;
  }
  function btn(c, label, fn) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn"; b.textContent = label;
    b.addEventListener("click", () => { popSound(); fn(); });
    c.appendChild(b); return b;
  }
  function genCard(title, desc, cat, label) {
    const c = card(title, desc), o = out(c, "Tekan tombolnya ya, Bebi.");
    btn(c, label || "Kasih 💌", () => { o.textContent = wordBag(cat); burstHearts(2); });
    return c;
  }
  const pad2 = n => String(n).padStart(2, "0");
  const todayKey = () => { const d = new Date(); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); };
  function seedRand(s) {
    let h = 2166136261;
    for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  }
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---- 13 generator dari bank kata baru ---- */
  genCard("Kata Sebelum Bobok 🌙", "Satu kalimat manis penutup hari, tiap tekan beda.", "bobok", "Bisikin 🌙");
  genCard("Alasan Senyum Hari Ini 😊", "Kalau lagi manyun, tekan ini. Senyumnya nular.", "senyum", "Cari Alasan 😊");
  genCard("Pembuka Chat Buat Farhan 💬", "Bingung mau chat apa? Pakai ini, tinggal salin.", "pembukaChat", "Kasih Pembuka 💬");
  genCard("Menu Mam Buat Bebi 🍜", "Keputusan mam hari ini biar nggak debat.", "menuMam", "Tentuin Menu 🍜");
  genCard("Cuaca Hati ☁️", "Ramalan cuaca khusus di hati Bebi hari ini.", "cuacaHati", "Cek Cuaca ☁️");
  genCard("Gombalan Receh 😜", "Receh tapi tulus. Efek samping: senyum-senyum sendiri.", "gombal", "Gombalin 😜");
  genCard("Pantun Mini Dua Baris 🎋", "Pantun pendek buat diselipin di chat.", "pantunMini", "Kasih Pantun 🎋");
  genCard("Kata Rindu 💭", "Buat hari-hari pas kita lagi jauh.", "rinduKata", "Ungkapin 💭");
  genCard("Kata Mimpi ✨", "Harapan kecil sebelum mimpi indah.", "mimpi", "Bisikin ✨");
  genCard("Kata Peluk 🤗", "Peluk dalam bentuk kata, sah dipakai kapan aja.", "pelukKata", "Peluk 🤗");
  genCard("Kata Maaci 🥹", "Terima kasih versi paling tulus.", "maaciKata", "Bilang Maaci 🥹");
  genCard("Selamat Pagi Spesial 🌅", "Sapaan pagi yang nggak itu-itu aja.", "selamatPagi", "Sapa Pagi 🌅");

  /* ---- Ramalan cinta harian (tetap sepanjang hari) ---- */
  (function () {
    const c = card("Ramalan Cinta Harian 🔮", "Ramalan hari ini tetap — kayak sayangku, nggak berubah-ubah.");
    const o = out(c, "Ramalan hari ini belum dibuka.");
    btn(c, "Buka Ramalan 🔮", () => {
      const rnd = seedRand("ramalan" + todayKey());
      const lines = WORDS.ramalan;
      o.textContent = lines[Math.floor(rnd() * lines.length)];
      burstHearts(4);
    });
  })();

  /* ---- Puisi nama (akrostik SHALMARIA) ---- */
  (function () {
    const c = card("Puisi Nama Buat Bebi 📝", "Setiap huruf namamu punya barisnya sendiri.");
    const o = out(c, "Tekan tombolnya, puisinya kebuka baris demi baris.");
    const AKRO = [
      ["S", "Selalu jadi alasan senyumku pulang kerja."],
      ["H", "Hadirmu bikin hari yang biasa jadi istimewa."],
      ["A", "Aku bersyukur semesta mempertemukan kita."],
      ["L", "Lelahku hilang tiap dengar suaramu."],
      ["M", "Manismu nggak pernah gagal bikin aku meleleh."],
      ["A", "Aku janji nemenin langkahmu, termasuk sidang-sidang hidup berikutnya."],
      ["R", "Rumah buatku itu sederhana: di mana ada kamu."],
      ["I", "Indah itu kamu, tanpa perlu definisi lain."],
      ["A", "Akhirnya selalu kamu — hari ini, besok, seterusnya."]
    ];
    btn(c, "Baca Puisinya 📝", () => {
      o.innerHTML = AKRO.map(([l, t]) => `<b>${l}</b> — ${escapeHtml(t)}`).join("<br>");
      burstHearts(5);
    });
  })();

  /* ---- Pantun nama ---- */
  (function () {
    const c = card("Pantun Nama 🎋", "Pantun yang bintang utamanya nama Bebi.");
    const o = out(c, "Satu pantun, khusus hari ini.");
    const T = [
      "Pergi ke pasar beli pepaya,\npulangnya mampir beli kelapa.\nShalmaria senyum sedikit saja,\nhatiku langsung lupa dunia.",
      "Bunga melati di tepi taman,\nharumnya sampai ke ujung desa.\nShalmaria itu bukan sekadar teman,\ndia rumah, dia segalanya.",
      "Naik perahu ke tengah danau,\nlihat bintang jatuh satu-satu.\nShalmaria, kalau kamu mau tahu,\npikiranku tiap malam selalu tentangmu.",
      "Burung merpati terbang ke awan,\nhinggap sebentar di dahan jati.\nShalmaria lulusan kebanggaan,\nS.Psi cantik pemilik hati."
    ];
    let i = 0;
    btn(c, "Kasih Pantun 🎋", () => { o.innerHTML = escapeHtml(T[i++ % T.length]).replace(/\n/g, "<br>"); });
  })();

  /* ---- Bintang nama ---- */
  (function () {
    const c = card("Rasi Bintang Nama 🌌", "Tulis nama, langit malam gambar rasi bintangnya.");
    const inp = document.createElement("input");
    inp.type = "text"; inp.value = "Shalmaria"; inp.maxLength = 18; inp.setAttribute("aria-label", "Nama");
    c.appendChild(inp);
    const pre = document.createElement("pre");
    pre.className = "tb-out"; pre.style.fontFamily = "monospace"; pre.style.lineHeight = "1.25"; pre.textContent = "—";
    c.appendChild(pre);
    btn(c, "Gambar Rasinya 🌌", () => {
      const name = (inp.value || "Bebi").trim();
      const rnd = seedRand("rasi" + name.toLowerCase());
      let s = "";
      for (let y = 0; y < 7; y++) {
        for (let x = 0; x < 26; x++) s += rnd() < 0.13 ? (rnd() < 0.3 ? "✦" : "·") : " ";
        s += "\n";
      }
      pre.textContent = s + "✦ Rasi " + name + " — bersinar paling terang ✦";
      burstHearts(3);
    });
  })();

  /* ---- Nama bayi beruang ---- */
  (function () {
    const c = card("Nama Bayi Beruang 🧸", "Kalau Bubu & Dudu punya anak, namanya siapa ya?");
    const o = out(c, "Tekan buat kasih nama si kecil.");
    const A = ["Mochi", "Pipi", "Lulu", "Coco", "Boni", "Tata", "Kiki", "Nana", "Bubu Junior", "Dudut"];
    const B = ["si Gemas", "Peluk", "Manja", "Ngantuk", "Ceria", "Sayang", "Peyuk", "Tutu"];
    btn(c, "Kasih Nama 🧸", () => { o.textContent = `Namanya: ${pick(A)} ${pick(B)}! Pasti lutuk banget kayak Bebi. 🧸`; });
  })();

  /* ---- Kalkulator cinta ---- */
  (function () {
    const c = card("Kalkulator Cinta 💘", "Dua nama masuk, persen sayang keluar. Hasilnya ilmiah* (*kata Farhan).");
    const i1 = document.createElement("input"); i1.type = "text"; i1.value = "Farhan"; i1.setAttribute("aria-label", "Nama pertama");
    const i2 = document.createElement("input"); i2.type = "text"; i2.value = "Shalmaria"; i2.setAttribute("aria-label", "Nama kedua");
    c.appendChild(i1); c.appendChild(i2);
    const o = out(c, "—");
    btn(c, "Hitung 💘", () => {
      const a = (i1.value || "A").trim().toLowerCase(), b = (i2.value || "B").trim().toLowerCase();
      const rnd = seedRand("cinta" + [a, b].sort().join("+"));
      const pct = 86 + Math.floor(rnd() * 15);
      const verdict = pct >= 97 ? "Level: ditakdirkan. Jangan dipisahkan, berbahaya." : pct >= 92 ? "Level: lengket kayak perangko edisi terbatas." : "Level: manis stabil, tinggal ditambah peyuk.";
      o.innerHTML = `<span class="tb-count" style="font-size:26px">${pct}%</span> — ${verdict}`;
      burstHearts(8); spawnConfetti(24);
    });
  })();

  /* ---- Penerjemah botil ---- */
  (function () {
    const c = card("Penerjemah Botil 🍼", "Ketik kalimat biasa, keluar versi botil ala kita.");
    const t = document.createElement("textarea");
    t.rows = 3; t.placeholder = "Contoh: Aku kangen kamu, makasih ya sayang, semangat!";
    t.setAttribute("aria-label", "Kalimat yang mau dibotilkan");
    c.appendChild(t);
    const o = out(c, "Hasil botilnya muncul di sini.");
    btn(c, "Botilkan 🍼", () => {
      const v = t.value.trim();
      if (!v) { o.textContent = "Ketik dulu kalimatnya, Bebi."; return; }
      o.textContent = typeof window.botilizeText === "function" ? window.botilizeText(v, true) : v;
      burstHearts(3);
    });
  })();

  /* ---- Kuis botil ---- */
  (function () {
    const c = card("Kuis Botil 🎓", "Seberapa hafal Bebi sama bahasa botil kita?");
    const o = out(c, "Soal muncul di sini. Skor dicatat!");
    const PAIRS = [["kangen", "tanen"], ["semangat", "cemangat"], ["terima kasih", "maaci"], ["makan", "mam"], ["minum", "num"], ["susu", "tutu"], ["kamu", "kamo"], ["nggak", "ndak"], ["sayang", "cayang"], ["tidur", "bobok"], ["peluk", "peyuk"]];
    let score = 0, total = 0, current = null;
    const optBox = document.createElement("div"); c.appendChild(optBox);
    function next() {
      current = pick(PAIRS);
      total++;
      const wrongs = PAIRS.filter(p => p !== current).sort(() => R() - 0.5).slice(0, 2).map(p => p[1]);
      const opts = [current[1], ...wrongs].sort(() => R() - 0.5);
      o.textContent = `Soal ${total}: "${current[0]}" dalam bahasa botil artinya…`;
      optBox.innerHTML = "";
      opts.forEach(op => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "btn btn-ghost tb-quiz-opt"; b.textContent = op;
        b.addEventListener("click", () => {
          if (op === current[1]) { score++; o.textContent = `Betul! 🎉 Skor: ${score}/${total}. Pintell!`; burstHearts(4); }
          else o.textContent = `Ups, yang betul "${current[1]}". Skor: ${score}/${total}. Coba lagi!`;
          popSound();
          optBox.innerHTML = "";
          btn2.disabled = false;
        });
        optBox.appendChild(b);
      });
    }
    const btn2 = btn(c, "Mulai / Soal Berikutnya ➡️", () => { btn2.disabled = true; next(); });
  })();

  /* ---- Acak kata ---- */
  (function () {
    const c = card("Acak Kata Cayang 🔤", "Susun lagi huruf yang diacak jadi kata botil.");
    const o = out(c, "—");
    const inp = document.createElement("input");
    inp.type = "text"; inp.placeholder = "Tebakanmu…"; inp.setAttribute("aria-label", "Tebakan kata");
    c.appendChild(inp);
    const WORDS_ACAK = ["TANEN", "CEMANGAT", "MAACI", "PEYUK", "BOBOK", "TUTU", "KAMO", "CAYANG", "MAM", "NUM"];
    let target = "";
    function newWord() {
      target = pick(WORDS_ACAK);
      let s = target.split("").sort(() => R() - 0.5).join("");
      if (s === target) s = s.split("").reverse().join("");
      o.textContent = "Huruf acak: " + s.split("").join(" · ");
      inp.value = "";
    }
    btn(c, "Kata Baru 🎲", newWord);
    btn(c, "Cek Jawaban ✅", () => {
      if (!target) { o.textContent = "Tekan 'Kata Baru' dulu ya."; return; }
      if (inp.value.trim().toUpperCase() === target) { o.textContent = `Betul! Kata itu "${target}" 🎉`; burstHearts(6); target = ""; }
      else o.textContent = "Belum tepat, coba lagi. Petunjuk: ini kata botil.";
    });
    newWord();
  })();

  /* ---- Mood tracker ---- */
  (function () {
    const c = card("Pelacak Mood Bebi 📅", "Ketuk tanggalnya buat ganti mood. Tersimpan otomatis.");
    const MOODS = ["😊", "🥰", "😴", "🥺", "😤", "🤒", ""];
    const data = store.get("sc_moodcal_v1", {});
    const now = new Date(), y = now.getFullYear(), m = now.getMonth();
    const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    const label = document.createElement("p");
    label.className = "tb-score";
    label.textContent = now.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
    c.appendChild(label);
    const g = document.createElement("div"); g.className = "tb-mood-grid"; c.appendChild(g);
    for (let i = 0; i < first; i++) g.appendChild(document.createElement("span"));
    for (let d = 1; d <= days; d++) {
      const key = y + "-" + pad2(m + 1) + "-" + pad2(d);
      const b = document.createElement("button");
      b.type = "button";
      const render = () => { b.innerHTML = `<span class="tb-day-label">${d}</span>${data[key] || "·"}`; };
      render();
      b.addEventListener("click", () => {
        const cur = MOODS.indexOf(data[key] || "");
        const nxt = MOODS[(cur + 1) % MOODS.length];
        if (nxt) data[key] = nxt; else delete data[key];
        store.set("sc_moodcal_v1", data); render(); popSound();
      });
      g.appendChild(b);
    }
  })();

  /* ---- Diary mini ---- */
  (function () {
    const c = card("Diary Mini Bebi 📔", "Catatan kecil per tanggal. Cuma tersimpan di HP ini.");
    const dateInp = document.createElement("input");
    dateInp.type = "date"; dateInp.value = todayKey(); dateInp.setAttribute("aria-label", "Tanggal diary");
    c.appendChild(dateInp);
    const t = document.createElement("textarea");
    t.rows = 3; t.placeholder = "Hari ini Bebi ngapain aja…"; t.setAttribute("aria-label", "Isi diary");
    c.appendChild(t);
    const o = out(c, "—");
    const data = store.get("sc_diary_v1", {});
    function load() { t.value = data[dateInp.value] || ""; o.textContent = data[dateInp.value] ? "Catatan tanggal ini sudah ada, tinggal ubah kalau mau." : "Belum ada catatan di tanggal ini."; }
    dateInp.addEventListener("change", load);
    btn(c, "Simpan 📔", () => {
      if (t.value.trim()) data[dateInp.value] = t.value.trim(); else delete data[dateInp.value];
      store.set("sc_diary_v1", data);
      o.textContent = "Tersimpan! 📔 Total catatan: " + Object.keys(data).length + ".";
      burstHearts(3);
    });
    load();
  })();

  /* ---- Tantangan 7 hari sayang ---- */
  (function () {
    const c = card("Tantangan 7 Hari Sayang 💪", "Tujuh misi manis. Centang tiap selesai — progresnya tersimpan.");
    const ITEMS = [
      "Hari 1: Kirim satu chat pembuka paling manis ke Farhan.",
      "Hari 2: Foto selfie paling lutuk, kirim ke Farhan.",
      "Hari 3: Bilang 'maaci' pakai bahasa botil di chat.",
      "Hari 4: Ceritain satu hal kecil yang bikin senyum hari ini.",
      "Hari 5: Minta dipeluk (virtual sah) tanpa alasan.",
      "Hari 6: Pilih menu mam buat berdua dari generator di taman ini.",
      "Hari 7: Tulis satu janji kecil buat minggu depan."
    ];
    const state = store.get("sc_tant7_v1", [false, false, false, false, false, false, false]);
    const o = out(c, "");
    function progress() {
      const n = state.filter(Boolean).length;
      o.textContent = `Progres: ${n}/7 selesai.` + (n === 7 ? " SEMUA SELESAI! Bebi juaraaa 🏆" : "");
      if (n === 7) spawnConfetti(40);
    }
    ITEMS.forEach((txt, i) => {
      const row = document.createElement("label");
      row.className = "tb-check";
      const cb = document.createElement("input");
      cb.type = "checkbox"; cb.checked = !!state[i];
      cb.addEventListener("change", () => { state[i] = cb.checked; store.set("sc_tant7_v1", state); progress(); popSound(); });
      row.appendChild(cb);
      row.appendChild(document.createTextNode(txt));
      c.appendChild(row);
    });
    progress();
    btn(c, "Ulang dari Awal 🔁", () => {
      for (let i = 0; i < 7; i++) state[i] = false;
      store.set("sc_tant7_v1", state);
      c.querySelectorAll("input[type=checkbox]").forEach(x => { x.checked = false; });
      progress();
    });
  })();

  /* ---- Hitung mundur ketemu ---- */
  (function () {
    const c = card("Hitung Mundur Ketemu ⏳", "Atur tanggal ketemu berikutnya — situs yang menghitung sisanya.");
    const inp = document.createElement("input");
    inp.type = "date"; inp.setAttribute("aria-label", "Tanggal ketemu");
    const saved = store.get("sc_ketemu_v1", "");
    if (saved) inp.value = saved;
    c.appendChild(inp);
    const o = out(c, "Atur tanggalnya dulu ya, Bebi.");
    function update() {
      if (!inp.value) return;
      const target = new Date(inp.value + "T00:00:00");
      const diff = target - new Date();
      if (diff <= 0) { o.textContent = "Hari ini harinya! 🎉 Peyuk yang banyak ya."; return; }
      const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, mm = Math.floor(diff / 6e4) % 60, ss = Math.floor(diff / 1e3) % 60;
      o.innerHTML = `Ketemu lagi dalam <span class="tb-count">${d} hari ${h} jam ${mm} menit ${ss} detik</span> — sabar ya, tanennya lagi ditabung.`;
    }
    btn(c, "Simpan Tanggalnya ⏳", () => { store.set("sc_ketemu_v1", inp.value); update(); burstHearts(3); });
    update();
    setInterval(update, 1000);
  })();

  /* ---- Pengingat minum tutu ---- */
  (function () {
    const c = card("Pengingat Minum Tutu 🥛", "Atur pengingat — nanti beruangnya yang teriak.");
    const sel = document.createElement("select");
    sel.setAttribute("aria-label", "Jeda pengingat");
    sel.innerHTML = `<option value="60">1 menit (tes)</option><option value="1800">30 menit</option><option value="3600">1 jam</option><option value="7200">2 jam</option>`;
    c.appendChild(sel);
    const o = out(c, "Pengingat belum jalan.");
    let timer = null, bear = null;
    btn(c, "Mulai Pengingat ⏰", () => {
      clearTimeout(timer);
      const secs = parseInt(sel.value, 10);
      o.textContent = `Siap! Pengingat bunyi ${secs >= 60 ? Math.round(secs / 60) + " menit" : secs + " detik"} lagi.`;
      timer = setTimeout(() => {
        o.innerHTML = "🥛 Waktunya num tutu / air putih, Bebi! Jangan sampai dehidrasi.";
        if (!bear) { bear = document.createElement("img"); bear.style.width = "84px"; bear.src = "bubu/love-alpha.webp"; bear.alt = ""; c.appendChild(bear); }
        burstHearts(10); popSound(); setTimeout(popSound, 250); setTimeout(popSound, 500);
      }, secs * 1000);
    });
  })();

  /* ---- Stopwatch tanen ---- */
  (function () {
    const c = card("Stopwatch Tanen ⏱️", "Berapa lama Bebi bisa nahan tanen? Mulai… sekarang!");
    const o = out(c, "00:00.0");
    o.style.fontSize = "26px"; o.style.textAlign = "center"; o.classList.add("tb-count");
    let start = 0, intv = null;
    const row = document.createElement("div"); row.className = "tb-row"; c.appendChild(row);
    function mkb(label, fn) { const b = document.createElement("button"); b.type = "button"; b.className = "btn"; b.textContent = label; b.addEventListener("click", () => { popSound(); fn(); }); row.appendChild(b); return b; }
    mkb("Mulai ▶️", () => {
      if (intv) return;
      start = Date.now();
      intv = setInterval(() => {
        const e = Date.now() - start;
        o.textContent = `${pad2(Math.floor(e / 6e4))}:${pad2(Math.floor(e / 1e3) % 60)}.${Math.floor((e % 1000) / 100)}`;
      }, 47);
    });
    mkb("Berhenti ⏹️", () => {
      if (!intv) return;
      clearInterval(intv); intv = null;
      const e = (Date.now() - start) / 1000;
      o.textContent += e < 60 ? " — baru sebentar udah tanen? Sama, aku juga." : " — kuat banget nahannya. Peyuk sebagai hadiah!";
      burstHearts(5);
    });
  })();

  /* ---- Timer peyuk (tahan tombol) ---- */
  (function () {
    const c = card("Peyuk Virtual 🤗", "Tekan dan TAHAN tombolnya 5 detik — peyuknya lagi diisi.");
    const o = out(c, "Peyuk: 0%");
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn"; b.textContent = "TAHAN BUAT PEYUK 🤗";
    b.style.width = "100%"; b.style.minHeight = "56px";
    c.appendChild(b);
    let intv = null, pct = 0;
    function begin(e) {
      e.preventDefault();
      if (intv) return;
      pct = 0;
      intv = setInterval(() => {
        pct += 4;
        o.textContent = "Peyuk: " + Math.min(100, pct) + "% " + "🤗".repeat(Math.ceil(pct / 25));
        if (pct >= 100) {
          clearInterval(intv); intv = null;
          o.textContent = "Peyuk 100% terkirim! Hangatnya sampai sana kan? 🤗🤎";
          burstHearts(14); spawnConfetti(20);
        }
      }, 200);
    }
    function end() { if (intv && pct < 100) { clearInterval(intv); intv = null; o.textContent = "Yah, lepas di " + pct + "%. Tahan lagi sampai penuh ya."; } }
    b.addEventListener("pointerdown", begin);
    b.addEventListener("pointerup", end);
    b.addEventListener("pointerleave", end);
  })();

  /* ---- Undangan kencan ---- */
  (function () {
    const c = card("Undangan Kencan 💌", "Pilih tanggal, jam, dan tempat — undangannya terkirim ke WhatsApp Farhan.");
    const d = document.createElement("input"); d.type = "date"; d.setAttribute("aria-label", "Tanggal kencan");
    const t = document.createElement("input"); t.type = "time"; t.setAttribute("aria-label", "Jam kencan");
    const p = document.createElement("input"); p.type = "text"; p.placeholder = "Tempatnya di mana?"; p.setAttribute("aria-label", "Tempat kencan");
    c.appendChild(d); c.appendChild(t); c.appendChild(p);
    const a = document.createElement("a");
    a.className = "btn"; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Kirim Undangan via WA 💌";
    a.style.display = "inline-block"; a.style.textDecoration = "none";
    c.appendChild(a);
    function sync() {
      const msg = `Hai sayang! 💌 Undangan kencan resmi buat kamu:\n📅 Tanggal: ${d.value || "(belum dipilih)"}\n🕖 Jam: ${t.value || "(belum dipilih)"}\n📍 Tempat: ${p.value || "(rahasia dulu)"}\nDress code: paling ganteng. Konfirmasi ya! — Bebi 🤎`;
      a.href = "https://wa.me/6282258934843?text=" + encodeURIComponent(msg);
    }
    [d, t, p].forEach(x => x.addEventListener("input", sync));
    sync();
  })();

  /* ---- Kotak kejutan harian ---- */
  (function () {
    const c = card("Kotak Kejutan Harian 🎁", "Satu kejutan per hari. Besok isinya beda lagi.");
    const o = out(c, "Kotaknya masih tertutup…");
    const img = document.createElement("img");
    img.style.width = "110px"; img.style.display = "none"; img.alt = "";
    c.appendChild(img);
    btn(c, "Buka Kotaknya 🎁", () => {
      const rnd = seedRand("kejutan" + todayKey());
      const kind = Math.floor(rnd() * 3);
      img.style.display = "none";
      if (kind === 0) {
        const cats = Object.keys(WORDS);
        o.textContent = "Kejutan kata: " + WORDS[cats[Math.floor(rnd() * cats.length)]][Math.floor(rnd() * 10)];
      } else if (kind === 1 && typeof FULL_POOL !== "undefined" && FULL_POOL.length) {
        const s = FULL_POOL[Math.floor(rnd() * FULL_POOL.length)];
        img.src = s.s; img.style.display = "block";
        o.textContent = "Kejutan stiker hari ini! Simpan di hati ya.";
      } else {
        o.textContent = "Kejutan misi: hari ini Bebi wajib senyum tiap ingat Farhan. Minimal 10 kali.";
      }
      burstHearts(8); spawnConfetti(18);
    });
  })();

  /* ---- Roda hadiah kecil ---- */
  (function () {
    const c = card("Roda Hadiah Kecil 🎡", "Putar rodanya, dapat hadiah receh yang sah ditagih ke Farhan.");
    const PRIZES = ["Satu peyuk ekstra", "Dibeliin camilan", "Satu lagu dinyanyiin", "Pijatan 5 menit", "Satu pujian spesial", "Bebas milih menu mam", "Satu cium kening", "Cerita sebelum bobok"];
    const wheel = document.createElement("div");
    wheel.style.cssText = "position:relative;width:170px;height:170px;margin:8px auto;border-radius:50%;border:5px solid var(--cokelat);background:conic-gradient(#FFC7D6 0 45deg,#FFE3A3 45deg 90deg,#FFD6E8 90deg 135deg,#FFF1DC 135deg 180deg,#FFC7D6 180deg 225deg,#FFE3A3 225deg 270deg,#FFD6E8 270deg 315deg,#FFF1DC 315deg 360deg);transition:transform 3.4s cubic-bezier(.15,.9,.25,1);display:flex;align-items:center;justify-content:center;font-size:34px;";
    wheel.textContent = "🎡";
    c.appendChild(wheel);
    const o = out(c, "Hadiahnya menunggu diputar.");
    let rot = 0, spinning = false;
    btn(c, "Putar Rodanya 🎡", () => {
      if (spinning) return;
      spinning = true;
      const idx = (R() * PRIZES.length) | 0;
      rot += 360 * 5 + (360 - idx * 45 - 22);
      wheel.style.transform = `rotate(${rot}deg)`;
      o.textContent = "Berputar… berputar…";
      setTimeout(() => {
        spinning = false;
        o.textContent = "🎁 Hadiah Bebi: " + PRIZES[idx] + "! Tagih ke Farhan, sah.";
        burstHearts(8);
      }, 3500);
    });
  })();

  /* ---- Sertifikat Bebi Terlucu ---- */
  (function () {
    const c = card("Sertifikat Bebi Terlucu 🏆", "Sertifikat resmi, bisa diunduh dan dipamerin.");
    const inp = document.createElement("input");
    inp.type = "text"; inp.value = "Shalmaria Lastrima"; inp.setAttribute("aria-label", "Nama di sertifikat");
    c.appendChild(inp);
    const link = document.createElement("a");
    link.className = "btn"; link.textContent = "Unduh Sertifikat 🏆"; link.style.display = "none"; link.style.textDecoration = "none";
    c.appendChild(link);
    btn(c, "Buatkan Sertifikat 🏆", () => {
      const cv = document.createElement("canvas"); cv.width = 1000; cv.height = 700;
      const x = cv.getContext("2d");
      const grad = x.createLinearGradient(0, 0, 0, 700);
      grad.addColorStop(0, "#FFFDF8"); grad.addColorStop(1, "#FFE9F2");
      x.fillStyle = grad; x.fillRect(0, 0, 1000, 700);
      x.strokeStyle = "#B07D4F"; x.lineWidth = 10; x.strokeRect(24, 24, 952, 652);
      x.strokeStyle = "#FFC7D6"; x.lineWidth = 3; x.strokeRect(44, 44, 912, 612);
      x.fillStyle = "#8A5A33"; x.textAlign = "center";
      x.font = "bold 44px Georgia, serif"; x.fillText("SERTIFIKAT RESMI", 500, 130);
      x.font = "26px Georgia, serif"; x.fillText("dengan bangga diberikan kepada", 500, 190);
      x.font = "bold 58px Georgia, serif"; x.fillStyle = "#E56B9F";
      x.fillText(inp.value || "Bebi", 500, 280);
      x.fillStyle = "#8A5A33"; x.font = "bold 40px Georgia, serif";
      x.fillText("🏆 BEBI TERLUCU SEDUNIA 🏆", 500, 350);
      x.font = "23px Georgia, serif";
      x.fillText("Atas prestasinya yang konsisten: bikin Farhan senyum,", 500, 420);
      x.fillText("meleleh, dan bersyukur setiap hari tanpa libur.", 500, 455);
      x.font = "20px Georgia, serif";
      x.fillText(new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }), 500, 540);
      x.font = "italic 24px Georgia, serif"; x.fillText("— Farhan, yang paling sayang —", 500, 600);
      link.href = cv.toDataURL("image/png");
      link.download = "sertifikat-bebi-terlucu.png";
      link.style.display = "inline-block";
      burstHearts(10); spawnConfetti(30);
    });
  })();
})();

/* ============================================================
   WAVE 3 — TAMAN BERMAIN BEBI (bagian 2: permainan)
   ============================================================ */
(function () {
  const root = document.getElementById("tbRoot");
  if (!root) return;
  const grid = root.querySelector(".tb-grid");
  if (!grid) return;
  const R = Math.random;
  const pick = arr => arr[(R() * arr.length) | 0];
  function card(title, desc) {
    const c = document.createElement("div");
    c.className = "tb-card";
    c.innerHTML = `<h3>${title}</h3>` + (desc ? `<p class="tb-desc">${desc}</p>` : "");
    grid.appendChild(c);
    return c;
  }
  function out(c, initial) {
    const o = document.createElement("div");
    o.className = "tb-out"; o.textContent = initial || "—";
    c.appendChild(o); return o;
  }
  function btn(c, label, fn) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn"; b.textContent = label;
    b.addEventListener("click", () => { popSound(); fn(); });
    c.appendChild(b); return b;
  }
  function stage(c, cls) {
    const s = document.createElement("div");
    s.className = "tb-stage" + (cls ? " " + cls : "");
    c.appendChild(s); return s;
  }
  let AC = null;
  function tone(freq, dur, type, vol, when) {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const t = AC.currentTime + (when || 0);
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type || "sine"; o.frequency.value = freq;
      g.gain.setValueAtTime(vol || 0.15, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + (dur || 0.3));
      o.connect(g); g.connect(AC.destination);
      o.start(t); o.stop(t + (dur || 0.3));
    } catch (e) {}
  }

  /* ---- Tangkap tutu ---- */
  (function () {
    const c = card("Tangkap Tutu 🍼", "Geser keranjangnya, tangkap botol tutu yang jatuh. Jangan sampai 3 lolos!");
    const s = stage(c);
    const basket = document.createElement("div");
    basket.className = "tb-basket"; basket.textContent = "🧺";
    basket.style.left = "50%"; s.appendChild(basket);
    const o = out(c, "Tekan Mulai, lalu geser jarimu di arena.");
    let playing = false, score = 0, missed = 0, bx = 50, bottles = [], last = 0, spawnT = 0;
    s.addEventListener("pointermove", e => {
      const r = s.getBoundingClientRect();
      bx = Math.max(4, Math.min(96, (e.clientX - r.left) / r.width * 100));
      basket.style.left = bx + "%";
    });
    function loop(t) {
      if (!playing) return;
      const dt = Math.min(40, t - last); last = t;
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = 620 + R() * 500;
        const b = document.createElement("div");
        b.className = "tb-fall"; b.textContent = "🍼";
        b.style.left = (6 + R() * 88) + "%"; b.style.top = "-34px";
        s.appendChild(b);
        bottles.push({ el: b, y: -34, x: parseFloat(b.style.left), v: 0.11 + R() * 0.09 });
      }
      const H = s.clientHeight;
      bottles = bottles.filter(bt => {
        bt.y += bt.v * dt;
        bt.el.style.top = bt.y + "px";
        if (bt.y > H - 52 && Math.abs(bt.x - bx) < 11) {
          score++; bt.el.remove(); tone(880, 0.12, "sine", 0.12);
          o.textContent = `Skor: ${score} 🍼 | Lolos: ${missed}/3`;
          return false;
        }
        if (bt.y > H - 8) {
          missed++; bt.el.remove();
          o.textContent = `Skor: ${score} 🍼 | Lolos: ${missed}/3`;
          if (missed >= 3) { playing = false; o.textContent = `Selesai! Bebi nangkap ${score} tutu. Lumayan buat stok peyuk. 🍼`; burstHearts(6); }
          return false;
        }
        return true;
      });
      if (playing) requestAnimationFrame(loop);
    }
    btn(c, "Mulai Main 🍼", () => {
      bottles.forEach(b => b.el.remove()); bottles = [];
      score = 0; missed = 0; playing = true; last = performance.now();
      o.textContent = "Skor: 0 🍼 | Lolos: 0/3";
      requestAnimationFrame(loop);
    });
  })();

  /* ---- Balapan beruang ---- */
  (function () {
    const c = card("Balapan Beruang 🏁", "Ketuk tombol secepatnya — beruang Bebi harus menang dari beruang tetangga!");
    const o = out(c, "Siap di garis start…");
    const mk = (emoji, label) => {
      const row = document.createElement("div");
      row.className = "tb-racer";
      row.innerHTML = `<span style="display:inline-block;transition:margin .15s">${emoji}</span> ${label}`;
      c.insertBefore(row, o);
      return row.querySelector("span");
    };
    const mine = mk("🐻", "Beruang Bebi");
    const cpu = mk("🐼", "Beruang Tetangga");
    let my = 0, cp = 0, racing = false, cpuInt = null;
    btn(c, "KETUK BUAT LARI! 🏃", () => {
      if (!racing) {
        racing = true; my = 0; cp = 0;
        cpuInt = setInterval(() => {
          cp += 1.4 + R() * 2.6;
          cpu.style.marginLeft = Math.min(82, cp) + "%";
          if (cp >= 82 && racing) finish(false);
        }, 210);
        o.textContent = "Balapan jalan! Ketuk terus!";
      }
      my += 2.6 + R() * 2.2;
      mine.style.marginLeft = Math.min(82, my) + "%";
      if (my >= 82 && racing) finish(true);
    });
    function finish(won) {
      racing = false; clearInterval(cpuInt);
      o.textContent = won ? "MENANG! 🏆 Beruang Bebi juara — hadiahnya peyuk dari Farhan." : "Yah, kalah tipis. Beruang tetangga lagi hoki. Balas di ronde berikutnya!";
      if (won) { burstHearts(10); spawnConfetti(26); }
    }
  })();

  /* ---- Mancing hati ---- */
  (function () {
    const c = card("Mancing Hati 🎣", "Hati muncul sebentar-sebentar di kolam. Ketuk buat nangkap, 20 detik!");
    const s = stage(c);
    const o = out(c, "Tekan Mulai buat mancing.");
    let playing = false, score = 0, endT = 0, spawnInt = null;
    btn(c, "Mulai Mancing 🎣", () => {
      if (playing) return;
      playing = true; score = 0; endT = Date.now() + 20000;
      o.textContent = "Waktu jalan… tangkap hatinya!";
      clearInterval(spawnInt);
      spawnInt = setInterval(() => {
        if (Date.now() > endT) {
          clearInterval(spawnInt); playing = false;
          s.querySelectorAll(".tb-fall").forEach(x => x.remove());
          o.textContent = `Waktu habis! Bebi nangkap ${score} hati. Semua hatinya buat Farhan ya. 🎣`;
          burstHearts(6);
          return;
        }
        const h = document.createElement("div");
        h.className = "tb-fall"; h.textContent = pick(["❤️", "💖", "💗", "🤎"]);
        h.style.left = (8 + R() * 84) + "%"; h.style.top = (8 + R() * 70) + "%";
        h.style.cursor = "pointer"; h.style.fontSize = "30px";
        h.addEventListener("pointerdown", () => {
          score++; tone(990, 0.1, "sine", 0.1); h.remove();
          o.textContent = `Ketangkap: ${score} ❤️ | Sisa ${Math.ceil((endT - Date.now()) / 1000)} dtk`;
        });
        s.appendChild(h);
        setTimeout(() => h.remove(), 950);
      }, 620);
    });
  })();

  /* ---- Lempar cincin hati ---- */
  (function () {
    const c = card("Lempar Cincin Hati 💍", "Jarumnya jalan bolak-balik. Lempar pas jarum di zona tengah!");
    const bar = document.createElement("div");
    bar.style.cssText = "position:relative;height:26px;border-radius:999px;background:linear-gradient(90deg,#FFE3A3,#FFC7D6 42%,#FF5C8A 50%,#FFC7D6 58%,#FFE3A3);margin:10px 0;border:2px solid var(--cokelat-soft)";
    const needle = document.createElement("div");
    needle.style.cssText = "position:absolute;top:-6px;width:6px;height:36px;background:#5A3A1A;border-radius:3px;left:0%";
    bar.appendChild(needle); c.appendChild(bar);
    const o = out(c, "5 lemparan. Zona merah muda di tengah = pas di hati Bebi.");
    let pos = 0, dir = 1, throws = 0, score = 0, raf = null;
    function anim() {
      pos += dir * 1.6;
      if (pos > 98) { pos = 98; dir = -1; }
      if (pos < 0) { pos = 0; dir = 1; }
      needle.style.left = pos + "%";
      raf = requestAnimationFrame(anim);
    }
    anim();
    btn(c, "Lempar! 💍", () => {
      if (throws >= 5) { throws = 0; score = 0; o.textContent = "Ronde baru! 5 lemparan lagi."; return; }
      throws++;
      const d = Math.abs(pos - 50);
      if (d <= 5) { score += 3; o.textContent = `PAS DI TENGAH! 💍 +3 poin (lemparan ${throws}/5, total ${score})`; burstHearts(6); }
      else if (d <= 14) { score += 1; o.textContent = `Kena pinggir hati! +1 poin (lemparan ${throws}/5, total ${score})`; }
      else o.textContent = `Meleset… hati Bebi geser dikit (lemparan ${throws}/5, total ${score})`;
      if (throws === 5) o.textContent += score >= 9 ? " — JUARA CINCIN! 💍🏆" : " — tekan Lempar buat ronde baru.";
    });
  })();

  /* ---- Piano hati ---- */
  (function () {
    const c = card("Piano Hati 🎹", "Mainkan nada-nada manis. Beruangnya ikut joget tiap nada.");
    const bear = document.createElement("img");
    bear.src = "bubu/love-alpha.webp"; bear.alt = ""; bear.style.cssText = "width:74px;display:block;margin:0 auto 6px;transition:transform .15s";
    c.appendChild(bear);
    const keys = document.createElement("div");
    keys.className = "tb-piano"; c.appendChild(keys);
    const NOTES = [[261.6, "Do"], [293.7, "Re"], [329.6, "Mi"], [349.2, "Fa"], [392, "Sol"], [440, "La"], [493.9, "Si"], [523.3, "Do"]];
    NOTES.forEach(([f, name], i) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = ["🎵", "🎶", "💗", "🎵", "🎶", "💗", "🎵", "🎶"][i];
      b.setAttribute("aria-label", "Nada " + name);
      b.addEventListener("pointerdown", () => {
        tone(f, 0.5, "triangle", 0.18);
        bear.style.transform = `translateY(-8px) rotate(${i % 2 ? 5 : -5}deg)`;
        setTimeout(() => { bear.style.transform = ""; }, 160);
      });
      keys.appendChild(b);
    });
    const o = out(c, "Coba mainkan: Do Mi Sol Do — itu nada 'aku sayang kamu'.");
    o.style.marginTop = "10px";
  })();

  /* ---- Mesin gelembung ---- */
  (function () {
    const c = card("Mesin Gelembung 🫧", "Gelembung naik terus. Letupkan sebanyak-banyaknya!");
    const s = stage(c);
    const o = out(c, "Gelembung diletupkan: 0");
    let popped = 0, visible = false;
    function spawnBubble() {
      if (!visible || s.querySelectorAll(".tb-bubble").length > 13) return;
      const b = document.createElement("div");
      b.className = "tb-bubble";
      const size = 26 + R() * 36;
      b.style.width = b.style.height = size + "px";
      b.style.left = (4 + R() * 88) + "%";
      b.style.bottom = "-50px";
      s.appendChild(b);
      const rise = b.animate([{ transform: "translateY(0)" }, { transform: `translateY(-${s.clientHeight + 70}px)` }], { duration: 4200 + R() * 2600, easing: "linear" });
      rise.onfinish = () => b.remove();
      b.addEventListener("pointerdown", () => {
        popped++; tone(1200 + R() * 500, 0.08, "sine", 0.08);
        o.textContent = "Gelembung diletupkan: " + popped + " 🫧";
        b.remove();
      });
    }
    setInterval(spawnBubble, 750);
    new IntersectionObserver(en => { visible = en[0].isIntersecting; }, { threshold: 0.2 }).observe(s);
  })();

  /* ---- Kembang api sentuh ---- */
  (function () {
    const c = card("Kembang Api Sentuh 🎆", "Ketuk langitnya — tiap ketukan jadi kembang api hati.");
    const s = stage(c, "sky");
    s.style.minHeight = "190px"; s.style.cursor = "pointer";
    s.innerHTML = `<div style="position:absolute;inset:auto 0 8px;text-align:center;font-size:26px">🐻🐼</div><p style="color:#FFE3A3;text-align:center;margin-top:12px;font-size:13px">✦ ketuk di mana aja di langit ini ✦</p>`;
    const o = out(c, "Langitnya masih sepi. Ketuk ya.");
    let n = 0;
    s.addEventListener("pointerdown", e => {
      n++;
      window.__fxSparkBurst(e.clientX, e.clientY);
      setTimeout(() => window.__fxSparkBurst(e.clientX + 24, e.clientY - 14), 90);
      window.__fxBurstHearts(3, e.clientX, e.clientY);
      tone(520 + R() * 300, 0.25, "sine", 0.06);
      o.textContent = `Kembang api ke-${n} meledak buat Bebi. 🎆`;
    });
  })();

  /* ---- Papan gambar bebi ---- */
  (function () {
    const c = card("Papan Gambar Bebi 🎨", "Gambar apa aja — hati, beruang, atau wajah Farhan (opsional).");
    const cv = document.createElement("canvas");
    cv.className = "tb-canvas"; cv.width = 640; cv.height = 420;
    c.appendChild(cv);
    const x = cv.getContext("2d");
    x.fillStyle = "#FFFDF8"; x.fillRect(0, 0, 640, 420);
    x.lineWidth = 5; x.lineCap = "round"; x.strokeStyle = "#FF5C8A";
    const row = document.createElement("div"); row.className = "tb-row"; c.appendChild(row);
    ["#FF5C8A", "#FF9E00", "#8A5A33", "#5B8DEF", "#3FA34D", "#5A3A1A"].forEach(col => {
      const b = document.createElement("button");
      b.type = "button"; b.style.cssText = `background:${col};min-height:44px;border-radius:10px;border:2px solid #FFFDF8`;
      b.setAttribute("aria-label", "Warna " + col);
      b.addEventListener("click", () => { x.strokeStyle = col; popSound(); });
      row.appendChild(b);
    });
    let drawing = false, lx = 0, ly = 0;
    function pos(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 640 / r.width, (e.clientY - r.top) * 420 / r.height]; }
    cv.addEventListener("pointerdown", e => { drawing = true; [lx, ly] = pos(e); cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", e => {
      if (!drawing) return;
      const [nx, ny] = pos(e);
      x.beginPath(); x.moveTo(lx, ly); x.lineTo(nx, ny); x.stroke();
      lx = nx; ly = ny;
    });
    cv.addEventListener("pointerup", () => { drawing = false; });
    const row2 = document.createElement("div"); row2.className = "tb-row"; c.appendChild(row2);
    const clear = document.createElement("button");
    clear.type = "button"; clear.className = "btn btn-ghost"; clear.textContent = "Hapus Semua 🧹";
    clear.addEventListener("click", () => { x.fillStyle = "#FFFDF8"; x.fillRect(0, 0, 640, 420); popSound(); });
    row2.appendChild(clear);
    const dl = document.createElement("a");
    dl.className = "btn"; dl.textContent = "Unduh Gambar 💾"; dl.style.textDecoration = "none";
    dl.addEventListener("click", () => { dl.href = cv.toDataURL("image/png"); dl.download = "gambar-bebi.png"; });
    row2.appendChild(dl);
  })();

  /* ---- Tebak foto zoom ---- */
  (function () {
    const c = card("Tebak Foto Zoom 🔍", "Foto ini dizoom jauh. Tebak ini foto apa!");
    const wrap = document.createElement("div");
    wrap.className = "tb-photo-zoom";
    const img = document.createElement("img");
    img.alt = "Foto zoom buat ditebak";
    wrap.appendChild(img); c.appendChild(wrap);
    const o = out(c, "Perhatikan baik-baik…");
    const optBox = document.createElement("div"); c.appendChild(optBox);
    let current = null;
    function round() {
      current = pick(PHOTOS);
      img.src = current[0];
      img.style.transform = `scale(3.4)`;
      img.style.transformOrigin = `${15 + R() * 70}% ${15 + R() * 70}%`;
      const others = PHOTOS.filter(p => p !== current).sort(() => R() - 0.5).slice(0, 2);
      const opts = [current, ...others].sort(() => R() - 0.5);
      o.textContent = "Foto apa ini?";
      optBox.innerHTML = "";
      opts.forEach(p => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "btn btn-ghost tb-quiz-opt";
        b.textContent = p[1].replace(/\s*[^\p{L}\p{N} ,.!?'’-].*$/u, "").slice(0, 60) || p[1].slice(0, 60);
        b.addEventListener("click", () => {
          if (p === current) {
            img.style.transform = "scale(1)";
            o.textContent = "Betul! 🎉 " + current[1];
            burstHearts(6); optBox.innerHTML = "";
            const nx = document.createElement("button");
            nx.type = "button"; nx.className = "btn"; nx.textContent = "Foto Berikutnya ➡️";
            nx.addEventListener("click", round);
            optBox.appendChild(nx);
          } else o.textContent = "Belum tepat — perhatikan lagi detailnya.";
          popSound();
        });
        optBox.appendChild(b);
      });
    }
    btn(c, "Mulai / Acak Lagi 🔍", round);
  })();

  /* ---- Susun menara hati ---- */
  (function () {
    const c = card("Menara Hati 🏗️", "Bloknya jalan sendiri. Ketuk arena buat menjatuhkan — tumpuk setinggi mungkin!");
    const s = document.createElement("div");
    s.className = "tb-stack-zone"; c.appendChild(s);
    const o = out(c, "Tekan Mulai, lalu ketuk arena buat menjatuhkan blok.");
    let blocks = [], cur = null, raf = null, playing = false, floor = 0;
    function newBlock() {
      const prev = blocks[blocks.length - 1];
      const w = prev ? prev.w : 46;
      cur = { x: 0, w, dir: 1 };
      const el = document.createElement("div");
      el.className = "tb-block"; el.textContent = "💗";
      el.style.width = w + "%"; el.style.bottom = (floor * 21) + "px"; el.style.left = "0%";
      s.appendChild(el); cur.el = el;
    }
    function anim() {
      if (!playing || !cur) return;
      cur.x += cur.dir * 1.15;
      if (cur.x + cur.w > 100) { cur.x = 100 - cur.w; cur.dir = -1; }
      if (cur.x < 0) { cur.x = 0; cur.dir = 1; }
      cur.el.style.left = cur.x + "%";
      raf = requestAnimationFrame(anim);
    }
    function drop() {
      if (!playing || !cur) return;
      const prev = blocks[blocks.length - 1];
      if (prev) {
        const left = Math.max(cur.x, prev.x), right = Math.min(cur.x + cur.w, prev.x + prev.w);
        if (right <= left) {
          playing = false; cancelAnimationFrame(raf);
          o.textContent = `Bloknya jatuh! Menara Bebi setinggi ${floor} lantai. Lumayan — kayak sayang kita, fondasinya kuat.`;
          burstHearts(5);
          return;
        }
        cur.x = left; cur.w = right - left;
        cur.el.style.left = cur.x + "%"; cur.el.style.width = cur.w + "%";
      }
      blocks.push({ x: cur.x, w: cur.w });
      floor++;
      tone(500 + floor * 40, 0.12, "sine", 0.1);
      o.textContent = `Lantai ${floor} berdiri! Terus tumpuk.`;
      if (floor >= 8) {
        playing = false;
        o.textContent = "🏆 MENARA PENUH! 8 lantai hati buat Bebi. Sempurna.";
        spawnConfetti(36); burstHearts(10);
        return;
      }
      newBlock();
    }
    s.addEventListener("pointerdown", drop);
    btn(c, "Mulai Bangun 🏗️", () => {
      s.querySelectorAll(".tb-block").forEach(x => x.remove());
      blocks = []; floor = 0; playing = true;
      newBlock(); cancelAnimationFrame(raf); anim();
    });
  })();

  /* ---- Lompat beruang ---- */
  (function () {
    const c = card("Lompat Beruang 🐻", "Ketuk arena biar beruangnya lompat melewati batu. Jangan nabrak!");
    const s = stage(c);
    s.style.minHeight = "150px"; s.style.cursor = "pointer";
    const bear = document.createElement("div");
    bear.style.cssText = "position:absolute;left:12%;bottom:8px;font-size:36px";
    bear.textContent = "🐻";
    s.appendChild(bear);
    const o = out(c, "Tekan Mulai, ketuk arena buat lompat.");
    let playing = false, by = 0, vy = 0, obs = [], score = 0, last = 0, spawnT = 0;
    function loop(t) {
      if (!playing) return;
      const dt = Math.min(40, t - last); last = t;
      vy -= 0.0035 * dt; by += vy * dt;
      if (by <= 0) { by = 0; vy = 0; }
      bear.style.bottom = (8 + by) + "px";
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = 1300 + R() * 900;
        const ob = document.createElement("div");
        ob.style.cssText = "position:absolute;bottom:8px;font-size:26px;left:96%";
        ob.textContent = "🪨";
        s.appendChild(ob);
        obs.push({ el: ob, x: 96 });
      }
      obs = obs.filter(ob => {
        ob.x -= 0.055 * dt;
        ob.el.style.left = ob.x + "%";
        if (ob.x < 16 && ob.x > 6 && by < 26) {
          playing = false;
          o.textContent = `Nabrak! Skor Bebi: ${score}. Beruangnya pusing dikit, tapi tetap lutuk.`;
          burstHearts(3);
          return false;
        }
        if (ob.x < 4) { score++; o.textContent = "Skor: " + score + " 🪨 terlewati"; ob.el.remove(); return false; }
        return true;
      });
      if (playing) requestAnimationFrame(loop);
    }
    s.addEventListener("pointerdown", () => { if (playing && by === 0) vy = 0.62; });
    btn(c, "Mulai Lompat 🐻", () => {
      obs.forEach(x => x.el.remove()); obs = [];
      score = 0; by = 0; vy = 0; playing = true; last = performance.now();
      o.textContent = "Lompat… lompat…";
      requestAnimationFrame(loop);
    });
  })();

  /* ---- Labirin hati ---- */
  (function () {
    const c = card("Labirin Hati 🌀", "Jalanin beruangnya pakai tombol arah sampai ketemu hati di ujung.");
    const MAZE = [
      [1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 1, 0, 1],
      [1, 0, 1, 0, 1, 0, 1],
      [1, 0, 1, 0, 0, 0, 1],
      [1, 0, 1, 1, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 1]
    ];
    const g = document.createElement("div");
    g.className = "tb-maze"; g.style.gridTemplateColumns = "repeat(7, 1fr)";
    c.appendChild(g);
    const o = out(c, "🐻 mulai dari kiri atas. ❤️ di kanan bawah.");
    let px = 1, py = 1;
    function render() {
      g.innerHTML = "";
      MAZE.forEach((row, y) => row.forEach((cell, x) => {
        const d = document.createElement("div");
        d.className = cell ? "wall" : "path";
        d.textContent = (x === px && y === py) ? "🐻" : (x === 5 && y === 5) ? "❤️" : "";
        g.appendChild(d);
      }));
    }
    function move(dx, dy) {
      const nx = px + dx, ny = py + dy;
      if (MAZE[ny] && MAZE[ny][nx] === 0) { px = nx; py = ny; popSound(); render(); }
      if (px === 5 && py === 5) { o.textContent = "Ketemu hatinya! 🎉 Kayak Farhan yang akhirnya ketemu Bebi."; burstHearts(10); }
    }
    render();
    const pad = document.createElement("div");
    pad.className = "tb-maze-pad";
    pad.style.cssText = "display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;margin-top:8px";
    pad.innerHTML = `<span></span><button type="button" class="btn" data-m="0,-1">⬆️</button><span></span><button type="button" class="btn" data-m="-1,0">⬅️</button><button type="button" class="btn" data-m="0,1">⬇️</button><button type="button" class="btn" data-m="1,0">➡️</button>`;
    pad.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { const [dx, dy] = b.dataset.m.split(",").map(Number); move(dx, dy); }));
    c.appendChild(pad);
    btn(c, "Ulang dari Awal 🔁", () => { px = 1; py = 1; render(); o.textContent = "Dari awal lagi. Pelan-pelan ya."; });
  })();
})();

/* ============================================================
   WAVE 3 — TAMAN BERMAIN BEBI (bagian 3: mainan visual)
   ============================================================ */
(function () {
  const root = document.getElementById("tbRoot");
  if (!root) return;
  const grid = root.querySelector(".tb-grid");
  if (!grid) return;
  const R = Math.random;
  const pick = arr => arr[(R() * arr.length) | 0];
  function card(title, desc) {
    const c = document.createElement("div");
    c.className = "tb-card";
    c.innerHTML = `<h3>${title}</h3>` + (desc ? `<p class="tb-desc">${desc}</p>` : "");
    grid.appendChild(c);
    return c;
  }
  function out(c, initial) {
    const o = document.createElement("div");
    o.className = "tb-out"; o.textContent = initial || "—";
    c.appendChild(o); return o;
  }
  function btn(c, label, fn) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn"; b.textContent = label;
    b.addEventListener("click", () => { popSound(); fn(); });
    c.appendChild(b); return b;
  }
  function stage(c, cls) {
    const s = document.createElement("div");
    s.className = "tb-stage" + (cls ? " " + cls : "");
    c.appendChild(s); return s;
  }
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const ALPHA_BEARS = (typeof MEGA_RAIN !== "undefined" && MEGA_RAIN.length) ? MEGA_RAIN : ["bubu/love-alpha.webp"];
  const CAT_PHOTOS = PHOTOS.filter(p => /kucing|anak bulu/i.test(p[1]) || /foto8[567]\.jpg/.test(p[0]));

  /* ---- Cari perbedaan ---- */
  (function () {
    const c = card("Cari Perbedaan 🔎", "Ada 3 lingkaran warna aneh di foto ini. Ketuk semuanya!");
    const wrap = document.createElement("div");
    wrap.className = "tb-diff-wrap";
    const photo = pick(PHOTOS);
    const base = document.createElement("img");
    base.src = photo[0]; base.alt = "Foto cari perbedaan";
    wrap.appendChild(base);
    const SPOTS = [{ x: 22, y: 30 }, { x: 64, y: 55 }, { x: 42, y: 78 }];
    let found = 0;
    SPOTS.forEach((sp, i) => {
      const layer = document.createElement("img");
      layer.src = photo[0]; layer.alt = "";
      layer.style.cssText = `position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:10px;clip-path:circle(9% at ${sp.x}% ${sp.y}%);filter:hue-rotate(${70 + i * 60}deg) saturate(1.8);pointer-events:none`;
      wrap.appendChild(layer);
      const hit = document.createElement("button");
      hit.type = "button"; hit.className = "tb-patch";
      hit.style.cssText = `left:${sp.x - 9}%;top:${sp.y - 9}%;width:18%;padding-top:18%`;
      hit.setAttribute("aria-label", "Area perbedaan");
      hit.addEventListener("click", () => {
        if (hit.classList.contains("found")) return;
        hit.classList.add("found"); found++;
        o.textContent = `Ketemu ${found}/3 perbedaan!`;
        popSound(); burstHearts(3);
        if (found === 3) { o.textContent = "SEMUA KETEMU! 🔎🎉 Mata Bebi jeli banget."; spawnConfetti(24); }
      });
      wrap.appendChild(hit);
    });
    c.appendChild(wrap);
    const o = out(c, "Baru 0/3. Perhatikan warna yang beda sendiri.");
  })();

  /* ---- Tebak lagu ---- */
  (function () {
    const c = card("Tebak Suara Lagu 🎧", "Dengar 3 detik pertama. Lagu kita yang keberapa ini?");
    const o = out(c, "Tekan Putar Cuplikan.");
    const optBox = document.createElement("div"); c.appendChild(optBox);
    let audio = null, current = -1;
    btn(c, "Putar Cuplikan 3 Detik 🎧", () => {
      current = (R() * CONFIG.SONGS.length) | 0;
      if (audio) { audio.pause(); }
      audio = new Audio(CONFIG.SONGS[current]);
      audio.play().catch(() => {});
      setTimeout(() => { if (audio) audio.pause(); }, 3000);
      o.textContent = "Lagi diputar… itu lagu nomor berapa?";
      optBox.innerHTML = "";
      CONFIG.SONGS.forEach((s, i) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "btn btn-ghost tb-quiz-opt"; b.textContent = "Lagu " + (i + 1);
        b.addEventListener("click", () => {
          if (i === current) { o.textContent = `Betul! Itu Lagu ${i + 1} 🎉`; burstHearts(6); }
          else o.textContent = `Bukan — itu tadi Lagu ${current + 1}. Dengar lagi yuk.`;
          optBox.innerHTML = "";
        });
        optBox.appendChild(b);
      });
    });
  })();

  /* ---- Radio Bebi ---- */
  (function () {
    const c = card("Radio Bebi 📻", "Backsound lucu diputar acak terus-menerus, kayak radio khusus Bebi.");
    const o = out(c, "Radio masih mati.");
    let audio = null, playing = false, order = [], oi = 0;
    function next() {
      if (oi >= order.length) { order = CONFIG.LUCU.map((_, i) => i).sort(() => R() - 0.5); oi = 0; }
      const t = CONFIG.LUCU[order[oi++]];
      if (audio) { audio.pause(); }
      audio = new Audio(t.src);
      audio.addEventListener("ended", () => { if (playing) next(); });
      audio.play().catch(() => {});
      o.textContent = "📻 Lagi main: " + t.title + " — backsound lucu buat nemenin Bebi.";
    }
    btn(c, "Nyalakan / Matikan Radio 📻", () => {
      playing = !playing;
      if (playing) next();
      else { if (audio) audio.pause(); o.textContent = "Radio dimatikan. Sepi… nyalakan lagi ya."; }
    });
  })();

  /* ---- Mode foto keluarga (kucing) ---- */
  (function () {
    const c = card("Foto Keluarga: Si Anak Bulu 🐱", "Slideshow khusus anggota keluarga paling berbulu.");
    const img = document.createElement("img");
    img.style.cssText = "width:100%;border-radius:12px;display:block";
    img.alt = "Foto kucing kesayangan";
    c.appendChild(img);
    const o = out(c, CAT_PHOTOS.length ? "" : "Foto kucingnya lagi disiapkan.");
    let i = 0, intv = null;
    function show() {
      if (!CAT_PHOTOS.length) return;
      img.src = CAT_PHOTOS[i % CAT_PHOTOS.length][0];
      o.textContent = CAT_PHOTOS[i % CAT_PHOTOS.length][1];
      i++;
    }
    show();
    btn(c, "Putar / Jeda Slideshow 🐱", () => {
      if (intv) { clearInterval(intv); intv = null; o.textContent += " (jeda)"; }
      else { intv = setInterval(show, 3200); }
    });
    btn(c, "Foto Berikutnya ➡️", show);
  })();

  /* ---- Surat suara ---- */
  (function () {
    const c = card("Surat Suara 🔊", "Surat mini yang dibacakan keras-keras. Pakai earphone biar makin berasa.");
    const bear = document.createElement("img");
    bear.src = "bubu/love-alpha.webp"; bear.alt = ""; bear.style.cssText = "width:76px;display:block;margin:0 auto";
    c.appendChild(bear);
    const o = out(c, "Suratnya masih dilipat.");
    const LINES = [
      "Buat Bebi,",
      "Makasih ya udah lahir ke dunia dan milih jalan yang ketemu aku.",
      "Kamu itu S.Psi paling hebat, pacar paling lutuk, dan rumah paling hangat.",
      "Hari ini, besok, dan seterusnya — aku di pihakmu.",
      "Sayang selalu, Farhan 🤎"
    ];
    btn(c, "Buka & Bacakan 🔊", () => {
      o.innerHTML = "";
      LINES.forEach((l, i) => setTimeout(() => {
        o.innerHTML += escapeHtml(l) + "<br>";
        bear.style.transform = `rotate(${i % 2 ? 4 : -4}deg) scale(1.06)`;
      }, i * 850));
      try {
        if ("speechSynthesis" in window) {
          speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(LINES.join(" "));
          u.lang = "id-ID"; u.rate = 0.96;
          speechSynthesis.speak(u);
        }
      } catch (e) {}
      setTimeout(() => burstHearts(8), LINES.length * 850);
    });
  })();

  /* ---- Pohon harapan ---- */
  (function () {
    const c = card("Pohon Harapan 🌳", "Tiap daun menyimpan satu harapan. Petik daunnya.");
    const tree = document.createElement("div");
    tree.style.cssText = "text-align:center;line-height:1.15";
    c.appendChild(tree);
    const o = out(c, "Ada 12 daun. Petik satu.");
    for (let i = 0; i < 12; i++) {
      const leaf = document.createElement("button");
      leaf.type = "button"; leaf.className = "tb-leaf"; leaf.textContent = "🌿";
      leaf.setAttribute("aria-label", "Daun harapan");
      leaf.addEventListener("click", () => {
        if (leaf.textContent !== "🌿") return;
        leaf.textContent = "💌";
        o.textContent = "Harapan: " + wordBag(R() < 0.5 ? "janji" : "afirmasi");
        popSound(); burstHearts(3);
      });
      tree.appendChild(leaf);
      if (i % 4 === 3) tree.appendChild(document.createElement("br"));
    }
    const trunk = document.createElement("div");
    trunk.textContent = "🪵🌳🪵"; trunk.style.fontSize = "20px";
    tree.appendChild(trunk);
  })();

  /* ---- Akuarium hati ---- */
  (function () {
    const c = card("Akuarium Hati 🐠", "Ketuk airnya buat kasih makan — ikan-ikan hati langsung berkumpul.");
    const s = stage(c);
    s.style.background = "linear-gradient(180deg,#BFE8FF,#7FC8F8)";
    s.style.minHeight = "170px"; s.style.cursor = "pointer";
    const fishes = [];
    for (let i = 0; i < 5; i++) {
      const f = document.createElement("div");
      f.className = "tb-fish";
      f.textContent = pick(["🐠", "🐟", "❤️", "🐡", "💗"]);
      f.style.left = (10 + R() * 75) + "%";
      f.style.top = (12 + R() * 65) + "%";
      s.appendChild(f); fishes.push(f);
    }
    const wander = setInterval(() => {
      fishes.forEach(f => {
        f.style.left = (6 + R() * 84) + "%";
        f.style.top = (8 + R() * 72) + "%";
      });
    }, 2600);
    const o = out(c, "Ikan-ikannya lagi santai berenang.");
    let fed = 0;
    s.addEventListener("pointerdown", e => {
      const r = s.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
      fed++;
      fishes.forEach(f => { f.style.left = (x - 6 + R() * 12) + "%"; f.style.top = (y - 6 + R() * 12) + "%"; });
      o.textContent = `Nyam! Sudah ${fed}x kasih makan. Ikan-ikan senang, kayak aku tiap ketemu Bebi.`;
      popSound();
    });
  })();

  /* ---- Jam pasir rindu ---- */
  (function () {
    const c = card("Jam Pasir Rindu ⏳", "Balik jamnya. Pasirnya habis dalam 10 detik — rindunya nggak pernah habis.");
    const o = out(c, "Jamnya masih diam.");
    const big = document.createElement("div");
    big.className = "tb-big-emoji"; big.textContent = "⏳";
    big.style.transition = "transform .6s";
    c.insertBefore(big, o);
    btn(c, "Balik Jamnya ⏳", () => {
      big.style.transform = "rotate(180deg)";
      let left = 10;
      o.textContent = "Pasirnya jalan… " + left + " detik.";
      const intv = setInterval(() => {
        left--;
        if (left <= 0) {
          clearInterval(intv);
          big.style.transform = "";
          o.textContent = "Pasir habis. Isi rindunya: " + wordBag("rinduKata");
          burstHearts(7);
        } else o.textContent = "Pasirnya jalan… " + left + " detik.";
      }, 1000);
    });
  })();

  /* ---- Lonceng beruang ---- */
  (function () {
    const c = card("Lonceng Beruang 🔔", "Bunyikan loncengnya — beruangnya langsung joget.");
    const bear = document.createElement("img");
    bear.src = pick(ALPHA_BEARS); bear.alt = "";
    bear.style.cssText = "width:96px;height:96px;object-fit:contain;display:block;margin:0 auto";
    c.appendChild(bear);
    const o = out(c, "Loncengnya belum bunyi.");
    let n = 0;
    btn(c, "Bunyikan 🔔", () => {
      n++;
      bear.src = pick(ALPHA_BEARS);
      try {
        const AC2 = window.__tbAC || (window.__tbAC = new (window.AudioContext || window.webkitAudioContext)());
        const t = AC2.currentTime, osc = AC2.createOscillator(), g = AC2.createGain();
        osc.frequency.value = 1568; osc.type = "sine";
        g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
        osc.connect(g); g.connect(AC2.destination); osc.start(t); osc.stop(t + 0.7);
      } catch (e) {}
      o.textContent = `Ding! 🔔 Lonceng bunyi ${n}x. Beruangnya joget terus.`;
      if (n % 10 === 0) { burstHearts(10); o.textContent += " 10x! Pesta kecil buat Bebi 🎉"; }
    });
  })();

  /* ---- Cermin ajaib ---- */
  (function () {
    const c = card("Cermin Ajaib 🪞", "Cermin, cermin di dinding — siapa paling lutuk hari ini?");
    const wrap = document.createElement("div");
    wrap.style.cssText = "position:relative;border-radius:50% 50% 14px 14px;overflow:hidden;border:6px solid var(--cokelat-soft)";
    const img = document.createElement("img");
    img.style.cssText = "width:100%;display:block";
    img.alt = "Foto di cermin ajaib";
    wrap.appendChild(img);
    const spark = document.createElement("div");
    spark.style.cssText = "position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:space-between;padding:8px;font-size:20px;pointer-events:none";
    spark.textContent = "✨ ✨";
    wrap.appendChild(spark);
    c.appendChild(wrap);
    const o = out(c, "Cerminnya lagi ngaca dulu…");
    btn(c, "Tanya Cermin 🪞", () => {
      const p = pick(PHOTOS);
      img.src = p[0];
      o.textContent = "Kata cermin: " + wordBag("pujian");
      burstHearts(5);
    });
  })();

  /* ---- Bingkai foto lucu ---- */
  (function () {
    const c = card("Bingkai Foto Lucu 🖼️", "Pasang bingkai lucu ke foto acak, unduh hasilnya.");
    const wrap = document.createElement("div");
    wrap.className = "tb-framepick";
    const img = document.createElement("img");
    img.alt = "Foto berbingkai";
    wrap.appendChild(img); c.appendChild(wrap);
    let current = pick(PHOTOS), frameCls = "tb-frame-1";
    img.src = current[0]; wrap.className = "tb-framepick " + frameCls;
    const row = document.createElement("div"); row.className = "tb-row"; c.appendChild(row);
    [["Oranye 🧡", "tb-frame-1"], ["Pink Manis 💗", "tb-frame-2"], ["Cokelat Klasik 🤎", "tb-frame-3"]].forEach(([label, cls]) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn btn-ghost"; b.textContent = label;
      b.addEventListener("click", () => { frameCls = cls; wrap.className = "tb-framepick " + cls; popSound(); });
      row.appendChild(b);
    });
    btn(c, "Foto Lain 🎲", () => { current = pick(PHOTOS); img.src = current[0]; });
    const dl = document.createElement("a");
    dl.className = "btn"; dl.textContent = "Unduh Berbingkai 💾"; dl.style.textDecoration = "none";
    dl.addEventListener("click", () => {
      const im = new Image();
      im.onload = () => {
        const cv = document.createElement("canvas");
        cv.width = im.naturalWidth + 48; cv.height = im.naturalHeight + 48;
        const x = cv.getContext("2d");
        x.fillStyle = frameCls === "tb-frame-2" ? "#E56B9F" : frameCls === "tb-frame-3" ? "#8A5A33" : "#FF9E00";
        x.fillRect(0, 0, cv.width, cv.height);
        x.drawImage(im, 24, 24);
        dl.href = cv.toDataURL("image/png"); dl.download = "foto-berbingkai.png";
      };
      im.src = current[0];
    });
    c.appendChild(dl);
  })();

  /* ---- Stiker maker ---- */
  (function () {
    const c = card("Stiker Maker 🐻", "Seret beruang-beruangnya ke atas foto. Susun selutuk mungkin!");
    const s = stage(c);
    s.style.minHeight = "230px";
    const bg = document.createElement("img");
    const photo = pick(PHOTOS);
    bg.src = photo[0]; bg.alt = "";
    bg.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover";
    s.appendChild(bg);
    const bears = [];
    for (let i = 0; i < 3; i++) {
      const b = document.createElement("img");
      b.src = ALPHA_BEARS[i % ALPHA_BEARS.length];
      b.className = "tb-sticker-drag"; b.alt = "";
      b.style.left = (12 + i * 30) + "%"; b.style.top = (55 + (i % 2) * 18) + "%";
      s.appendChild(b); bears.push(b);
      let drag = null;
      b.addEventListener("pointerdown", e => {
        drag = { dx: e.clientX - b.offsetLeft, dy: e.clientY - b.offsetTop };
        b.setPointerCapture(e.pointerId);
      });
      b.addEventListener("pointermove", e => {
        if (!drag) return;
        const r = s.getBoundingClientRect();
        b.style.left = Math.max(0, Math.min(r.width - 60, e.clientX - r.left - 30)) + "px";
        b.style.top = Math.max(0, Math.min(r.height - 60, e.clientY - r.top - 30)) + "px";
      });
      b.addEventListener("pointerup", () => { drag = null; popSound(); });
    }
    const o = out(c, "Seret beruangnya. Kalau sudah, unduh hasilnya.");
    const dl = document.createElement("a");
    dl.className = "btn"; dl.textContent = "Unduh Hasilnya 💾"; dl.style.textDecoration = "none";
    dl.addEventListener("click", () => {
      const im = new Image();
      im.onload = () => {
        const cv = document.createElement("canvas");
        cv.width = 800; cv.height = 600;
        const x = cv.getContext("2d");
        x.drawImage(im, 0, 0, 800, 600);
        let loaded = 0;
        bears.forEach(b => {
          const bi = new Image();
          bi.onload = () => {
            const r = s.getBoundingClientRect();
            x.drawImage(bi, parseFloat(b.style.left) / r.width * 800, parseFloat(b.style.top) / r.height * 600, 110, 110);
            if (++loaded === bears.length) { dl.href = cv.toDataURL("image/png"); dl.download = "stiker-maker.png"; o.textContent = "Hasilnya siap diunduh (tekan tombolnya sekali lagi kalau belum jalan)."; }
          };
          bi.src = b.src;
        });
      };
      im.src = photo[0];
    });
    c.appendChild(dl);
  })();

  /* ---- Koleksi stiker lencana ---- */
  (function () {
    const c = card("Koleksi Stiker Lencana 🏅", "Tiap hari ada satu stiker lencana baru buat dikoleksi. Kumpulkan semua 12!");
    const SET = ALPHA_BEARS.slice(0, 12);
    const got = new Set(store.get("sc_koleksi_v1", []));
    const g = document.createElement("div");
    g.className = "tb-collect"; c.appendChild(g);
    const o = out(c, "");
    function render() {
      g.innerHTML = "";
      SET.forEach((src, i) => {
        const f = document.createElement("figure");
        if (!got.has(i)) f.className = "locked";
        f.innerHTML = `<img src="${src}" alt="" loading="lazy" /><figcaption>${got.has(i) ? "Lencana " + (i + 1) : "???"}</figcaption>`;
        g.appendChild(f);
      });
      o.textContent = `Koleksi Bebi: ${got.size}/12 lencana.` + (got.size === 12 ? " LENGKAP! Kolektor sejati 🏆" : "");
    }
    render();
    btn(c, "Ambil Lencana Hari Ini 🏅", () => {
      const day = Math.floor(Date.now() / 864e5);
      const idx = day % 12;
      if (got.has(idx)) { o.textContent = "Lencana hari ini sudah diambil. Besok ada yang baru!"; return; }
      got.add(idx);
      store.set("sc_koleksi_v1", [...got]);
      render();
      o.textContent = `Dapat lencana nomor ${idx + 1}! Koleksi: ${got.size}/12.`;
      burstHearts(8);
    });
  })();
})();

/* ============================================================
   WAVE 3 — EFEK TAMBAHAN (kursor, ledakan seksi, idle, riak,
   banner musiman, kejutan semenit)
   ============================================================ */
(function () {
  const R = Math.random;
  const ALPHA = (typeof MEGA_RAIN !== "undefined" && MEGA_RAIN.length) ? MEGA_RAIN : ["bubu/love-alpha.webp"];

  /* ---- Banner musiman / hari spesial ---- */
  (function () {
    const el = document.getElementById("seasonBanner");
    if (!el) return;
    const now = new Date(), m = now.getMonth() + 1, d = now.getDate();
    let msg = "";
    if (m === 11 && d === 23) msg = "🎉 HARI JADI KITA! 23 November — hari paling bersejarah di semesta Farhan & Bebi. 🎉";
    else if (m === 12 && d >= 20) msg = "🎄 Musim liburan! Waktunya mam enak, bobok siang, dan peyuk ekstra.";
    else if (m === 1 && d <= 3) msg = "🎆 Tahun baru, sayangnya tetap sama: makin besar tiap hari.";
    else if (m === 2 && d === 14) msg = "💘 Hari Valentine — tapi di situs ini, tiap hari Valentine.";
    else if (now.getDay() === 5) msg = "🌙 Malam Jumat — eh, malam Sabtu maksudnya. Waktunya santai bareng Bebi.";
    else if (now.getDay() === 0 || now.getDay() === 6) msg = "🌞 Akhir pekan! Mode: rebahan + lutuk maksimal.";
    if (msg) { el.textContent = msg; el.hidden = false; }
  })();

  /* ---- Kejutan semenit ---- */
  (function () {
    const box = document.createElement("div");
    box.id = "surpriseBear";
    box.title = "Kejutan semenit — ketuk aku!";
    const img = document.createElement("img");
    img.alt = "Stiker kejutan";
    box.appendChild(img);
    document.body.appendChild(box);
    function rotate() { img.src = ALPHA[(R() * ALPHA.length) | 0]; }
    rotate();
    setInterval(rotate, 60000);
    box.addEventListener("click", e => {
      window.__fxSparkBurst(e.clientX, e.clientY);
      window.__fxBurstHearts(5, e.clientX, e.clientY);
      rotate(); popSound();
    });
  })();

  /* ---- Beruang idle (30 detik tanpa sentuhan) ---- */
  (function () {
    const box = document.createElement("div");
    box.id = "idleBears"; box.hidden = true;
    box.innerHTML = `<img src="${ALPHA[1] || ALPHA[0]}" alt="" /><img src="${ALPHA[4] || ALPHA[0]}" alt="" />`;
    document.body.appendChild(box);
    let timer = null;
    function arm() {
      clearTimeout(timer);
      box.hidden = true;
      timer = setTimeout(() => {
        box.querySelectorAll("img").forEach(im => { im.src = ALPHA[(R() * ALPHA.length) | 0]; });
        box.hidden = false;
      }, 30000);
    }
    ["pointerdown", "keydown", "scroll"].forEach(ev => window.addEventListener(ev, arm, { passive: true }));
    arm();
  })();

  /* ---- Riak hati saat mengetuk di mana saja (dijaga, halus) ---- */
  (function () {
    let last = 0;
    document.addEventListener("pointerdown", e => {
      const now = performance.now();
      if (now - last < 240) return;
      last = now;
      if (e.target.closest("button, a, input, textarea, select, canvas, .tb-stage")) return;
      window.__fxTapHeart(e.clientX, e.clientY);
    }, { passive: true });
  })();

  /* ---- Jejak kursor hati (khusus mouse) ---- */
  (function () {
    if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;
    let last = 0, lastX = 0, lastY = 0;
    document.addEventListener("pointermove", e => {
      const now = performance.now();
      if (now - last < 130) return;
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < 26) return;
      last = now; lastX = e.clientX; lastY = e.clientY;
      window.__fxTapHeart(e.clientX, e.clientY);
    }, { passive: true });
  })();

  /* ---- Ledakan stiker saat seksi masuk layar ---- */
  (function () {
    if (!("IntersectionObserver" in window)) return;
    const seen = new WeakSet();
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting || seen.has(en.target)) return;
        seen.add(en.target);
        const r = en.target.getBoundingClientRect();
        window.__fxBurstHearts(3, r.left + r.width / 2, Math.max(60, r.top + 30));
      });
    }, { threshold: 0.25 });
    document.querySelectorAll("main section").forEach(s => io.observe(s));
  })();
})();

/* ============================================================
   FOTO BARU — sorotan batch arsip (foto116+): strip sorotan,
   lencana BARU, filter "baru", perayaan sekali pakai mesin
   efek yang sudah ada (anti-lag tetap berlaku).
   ============================================================ */
(function () {
  var FIRST_NEW = 115; // indeks PHOTOS pertama dari batch baru
  var total = CONFIG.PHOTOS.length;
  var newCount = total - FIRST_NEW;
  var totalEl = document.getElementById("fbTotal");
  if (totalEl) totalEl.textContent = total + " foto";

  function makeBadge() {
    var b = document.createElement("span");
    b.className = "new-badge";
    b.textContent = "✨ BARU";
    return b;
  }

  // Strip sorotan: 24 foto pertama dari batch baru
  var strip = document.getElementById("newGallery");
  if (strip) {
    CONFIG.PHOTOS.slice(FIRST_NEW, FIRST_NEW + 24).forEach(function (pair, k) {
      var i = FIRST_NEW + k;
      var fig = document.createElement("figure");
      fig.className = "polaroid";
      var img = document.createElement("img");
      img.src = pair[0];
      img.alt = "Foto baru Shalmaria — " + pair[1];
      img.loading = "lazy";
      var cap = document.createElement("figcaption");
      cap.textContent = pair[1];
      fig.appendChild(img);
      fig.appendChild(cap);
      fig.appendChild(makeBadge());
      fig.addEventListener("click", function () { openLightbox(i); });
      strip.appendChild(fig);
    });
  }

  // Lencana BARU + penanda dataset di galeri utama
  var gal = document.getElementById("gallery");
  if (gal) {
    Array.prototype.forEach.call(gal.children, function (fig, i) {
      if (i >= FIRST_NEW) {
        fig.dataset.new = "1";
        fig.appendChild(makeBadge());
      }
    });
  }

  // Filter "✨ Foto Baru" (handler lama tetap jalan; ini menimpa tampilannya khusus filter baru)
  var filters = document.getElementById("galleryFilters");
  if (filters && gal) {
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-filter]") : null;
      if (!btn || btn.dataset.filter !== "baru") return;
      var anyVisible = false;
      Array.prototype.forEach.call(gal.children, function (fig) {
        fig.style.display = fig.dataset.new === "1" ? "" : "none";
        if (fig.style.display !== "none") anyVisible = true;
      });
      var ge = document.getElementById("galleryEmpty"); if (ge) ge.hidden = anyVisible;
    });
  }

  var toastTimer = null;
  function showToast(msg) {
    var t = document.querySelector(".fb-toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "fb-toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 4200);
  }

  function celebrate() {
    try { celebrateExplosion(); } catch (e) {}
    try { bearRain(8); } catch (e) {}
    try { burstHearts(8); } catch (e) {}
    showToast("🎉 " + newCount + " foto baru masuk galeri! Koleksi foto kita sekarang " + total + " foto! 🐼🐻");
  }
  var cBtn = document.getElementById("fbCelebrate");
  if (cBtn) cBtn.addEventListener("click", celebrate);

  var seeAll = document.getElementById("fbSeeAll");
  if (seeAll && gal) {
    seeAll.addEventListener("click", function () {
      gal.scrollIntoView({ behavior: "smooth" });
      var chip = document.querySelector('[data-filter="baru"]');
      if (chip) setTimeout(function () { chip.click(); }, 500);
    });
  }

  // Sekali saja: rayakan saat section Foto Baru pertama kali terlihat
  var sec = document.getElementById("fotoBaru");
  if (sec) {
    try {
      if (!localStorage.getItem("sc_fotobaru_seen")) {
        if ("IntersectionObserver" in window) {
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting) {
                try { localStorage.setItem("sc_fotobaru_seen", "1"); } catch (e) {}
                celebrate();
                io.disconnect();
              }
            });
          }, { threshold: 0.35 });
          io.observe(sec);
        } else {
          localStorage.setItem("sc_fotobaru_seen", "1");
        }
      }
    } catch (e) {}
  }
})();
