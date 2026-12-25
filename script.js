const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rp = n => "Rp " + n.toLocaleString("id-ID");
const adaWA = !!TOKO.whatsapp, adaHarga = PRODUK.some(p => p.harga), adaLabel = PRODUK.some(p => p.label.length);
const hg = (p, n = 1) => p.harga ? rp(p.harga * n) : adaWA ? "Tanya harga" : "Harga menyusul";
const jumlahkan = d => d.every(x => cari(x.id).harga) ? rp(d.reduce((a, x) => a + cari(x.id).harga * x.n, 0)) : adaWA ? "Dikonfirmasi toko" : "Harga menyusul";
const aman = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const cari = id => PRODUK.find(p => p.id === id);
const kecil = f => `foto/${f}-k.webp`, besar = f => `foto/${f}.webp`;
const jepit = (n, a, b) => Math.min(b, Math.max(a, n));
const tenang = matchMedia("(prefers-reduced-motion:reduce)");
const I = {
  panah: '<path d="m6 9 6 6 6-6"/>', kanan: '<path d="m9 6 6 6-6 6"/>', kiri: '<path d="m15 6-6 6 6 6"/>', cari: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  troli: '<path d="M3 4h2l2 11h11l2-8H6"/><circle cx="9" cy="19" r="1.500"/><circle cx="16.500" cy="19" r="1.500"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>', saring: '<path d="M6 4v5m0 4v7M12 4v9m0 4v3M18 4v3m0 4v9M4 11h4M10 15h4M16 9h4"/>', acak: '<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
  putar: '<path d="M8 5.500v13l11-6.500z" fill="currentColor"/>', tiktok: '<path d="M14 3v11.500a3.700 3.700 0 1 1-3.700-3.700M14 3c.3 3 2.300 5 5.500 5.200"/>',
  kotak: '<path d="m12 3 8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>', pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
  wa: '<path d="M4 20l1.200-4A8.500 8.500 0 1 1 8.300 19z"/><path d="M9 8.500c-.6 2.800 3.200 6.700 6.200 6.400.9-.1 1.200-1 .9-1.500l-1.500-.9-1 .8c-1-.4-2-1.400-2.400-2.500l.8-.9-.8-1.700c-.4-.6-1.900-.5-2.200.3z" fill="currentColor" stroke="none"/>'
};
const ikon = n => `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const panah = ikon("panah").replace("ikon", "ikon panah");

/* ---------- warna ---------- */
const RUMPUN = { Pink: "#e88fae", Merah: "#a8202f", Oranye: "#ee8f4e", Kuning: "#f0cf68", Hijau: "#2c8c7c", Biru: "#5b83d6", Ungu: "#a48ccb", Cokelat: "#74503f", "Putih & Krem": "#efe6da", "Hitam & Abu": "#2b2c31" };
const ATURAN = [[/pink|fuchsia|merah muda|salem|mauve/i, "Pink"], [/krem|putih/i, "Putih & Krem"], [/peach|oranye|madu/i, "Oranye"], [/merah|marun|burgundy/i, "Merah"], [/kuning/i, "Kuning"], [/hijau|mint|teal|toska|lime/i, "Hijau"], [/biru|navy|periwinkle/i, "Biru"], [/lilac|plum|ungu/i, "Ungu"], [/cokelat|mocha|taupe|multi/i, "Cokelat"], [/./, "Hitam & Abu"]];
const rumpun = n => ATURAN.find(a => a[0].test(n))[1];
const terang = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * .299 + ((n >> 8) & 255) * .587 + (n & 255) * .114) / 255; };
const gaya = h => `--w:${h};--tx:${terang(h) > .46 ? "#17181a" : "#fff"}`;
const link = (p, i) => `#/produk/${p.id}/${encodeURIComponent(p.warna[i].n)}`;
const sudah = new Set();
function siapkan(p) { if (sudah.has(p.id)) return; sudah.add(p.id); p.warna.forEach(w => { new Image().src = kecil(w.f[0]); }); }
/* tampilkan foto ringan dulu, lalu ganti ke foto tajam saat siap */
function tajam(img, f) {
  img.dataset.f = f; img.src = kecil(f);
  const b = new Image(); b.onload = () => { if (img.dataset.f === f) img.src = b.src; }; b.src = besar(f);
}
/* pita warna: input range asli, jadi bisa diseret, disentuh, dan dipakai dengan keyboard */
const pita = (p, i, jenis) => `<div class="pita" style="--n:${p.warna.length}"><div class="ruas" aria-hidden="true">${p.warna.map((w, k) => `<i style="background:${w.h}" class="${k === i ? "on" : ""}"></i>`).join("")}</div><input type="range" min="0" max="${p.warna.length - 1}" value="${i}" data-pita="${jenis}" aria-label="Warna ${p.nama}" aria-valuetext="${p.warna[i].n}"></div>`;
function setPita(r, p, i) {
  const e = $(".pita", r); if (!e) return;
  $$("i", e).forEach((x, k) => x.classList.toggle("on", k === i));
  const n = $("input", e); n.value = i; n.setAttribute("aria-valuetext", p.warna[i].n);
}

/* ---------- keranjang ---------- */
const KUNCI = "keranjang-toko-2"; let keranjang = [];
const adaWarna = i => cari(i.id)?.warna.find(w => w.n === i.warna);
try { keranjang = (JSON.parse(localStorage.getItem(KUNCI)) || []).filter(adaWarna); } catch {}
function simpan() {
  try { localStorage.setItem(KUNCI, JSON.stringify(keranjang)); } catch {}
  const e = $("#jml"), n = String(keranjang.reduce((a, i) => a + i.n, 0) || "");
  if (n && n !== e.textContent) { e.classList.remove("pop"); void e.offsetWidth; e.classList.add("pop"); }
  e.textContent = n;
}
function tambah(p, i, ukuran = p.ukuran[0] || "", n = 1) {
  const warna = p.warna[i].n, ada = keranjang.find(x => x.id === p.id && x.warna === warna && x.ukuran === ukuran);
  ada ? ada.n += n : keranjang.push({ id: p.id, warna, ukuran, n });
  simpan();
}
function isiLaci() {
  $("#laci").innerHTML = `<div class="dlg"><div class="dlg-atas"><h2>Keranjang</h2><button class="tutup" data-tutup aria-label="Tutup">${ikon("x")}</button></div>
  <div class="daftar">${keranjang.length ? keranjang.map((i, k) => { const p = cari(i.id); return `<div class="item"><div class="thumb"><img src="${kecil(adaWarna(i).f[0])}" alt=""></div><div><a href="#/produk/${p.id}/${encodeURIComponent(i.warna)}" data-tutup>${p.nama}</a><div class="kecil">${[i.warna, i.ukuran].filter(Boolean).join(", ")}</div><div class="item-bawah"><div class="qty"><button data-ubah="${k},-1" aria-label="Kurangi">−</button><output>${i.n}</output><button data-ubah="${k},1" aria-label="Tambah">+</button></div><b>${hg(p, i.n)}</b></div></div></div>`; }).join("") : `<p>Keranjang masih kosong.</p><a class="garis" href="#/" data-tutup>Lihat koleksi</a>`}</div>
  ${keranjang.length ? `<div class="total"><div><span>Total</span><span>${jumlahkan(keranjang)}</span></div><p class="kecil">Belum termasuk ongkos kirim.</p><button class="btn" data-pesan>Pesan lewat WhatsApp</button></div>` : ""}</div>`;
}
const bukaLaci = () => { isiLaci(); if (!$("#laci").open) $("#laci").showModal(); };

/* ---------- dialog, toast, WhatsApp ---------- */
function dialog(judul, isi) {
  if ($("#laci").open) $("#laci").close();
  const d = $("#dialog");
  d.innerHTML = `<div class="dlg"><div class="dlg-atas"><h2>${judul}</h2><button class="tutup" data-tutup aria-label="Tutup">${ikon("x")}</button></div>${isi}</div>`;
  if (!d.open) d.showModal();
}
let jam;
function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("muncul"); clearTimeout(jam); jam = setTimeout(() => e.classList.remove("muncul"), 2400); }
const waLink = teks => `https://wa.me/${TOKO.whatsapp}?text=${encodeURIComponent(teks)}`;
const kirimWA = teks => window.open(waLink(teks), "_blank", "noopener");
const pesanProduk = (p, i) => `Halo ${TOKO.nama}, saya mau pesan ${p.nama} warna ${p.warna[i].n}. Apakah masih ada?`;
const alamatProduk = (p, i) => location.origin + location.pathname + link(p, i);
const waProduk = (p, i) => waLink(`${pesanProduk(p, i)}\n${alamatProduk(p, i)}`);
const INFO = {
  layanan: () => kirimWA(`Halo ${TOKO.nama}, saya mau tanya soal produknya.`),
  cara: () => dialog("Cara Pesan", `<ol style="padding-left:20px;margin:0"><li>Pilih model dan warnanya.</li><li>Masukkan ke keranjang.</li><li>Kirim daftar pesanan lewat WhatsApp.</li><li>Toko mengonfirmasi stok, ongkos kirim, dan pembayaran.</li></ol>`),
  toko: () => dialog("Lokasi Toko", `<p>${TOKO.alamat}</p><p>${TOKO.jam}</p>`),
  tentang: () => dialog("Tentang Kami", `<p>${TOKO.tentang}</p>`),
  privasi: () => dialog("Kebijakan Privasi", `<p>Website ini tidak meminta data pribadi. Isi keranjang hanya disimpan di browser Anda. Halaman ini memuat huruf dari Google Fonts dan dilayani oleh GitHub Pages, yang bisa mencatat alamat IP pengunjung. Video baru dimuat dari TikTok saat Anda memutarnya, dan TikTok bisa memakai cookie sesuai kebijakannya sendiri.</p>`),
  cari: () => { dialog("Cari Produk", `<div class="cari"><input id="q" type="search" placeholder="Coba: dress pink, gingham" aria-label="Cari produk"></div><div class="hasil" id="hasil" style="margin-top:12px"></div>`); hasil(""); $("#q").focus(); },
  menu: () => dialog("Menu", `<nav class="menu-hp"><a href="#/" data-tutup>Semua Koleksi</a>${Object.entries(KATEGORI).map(([k, v]) => `<a href="#/kategori/${k}" data-tutup>${v}</a>`).join("")}<a href="#/warna" data-tutup>Dinding Warna</a><a href="#/padu" data-tutup>Padu Padan</a><a href="${akunTT}" target="_blank" rel="noopener">TikTok @${TOKO.tiktok}</a><button data-info="cara">Cara Pesan</button><button data-info="toko">Lokasi Toko</button></nav>`),
  saring: () => dialog("Saring & Urutkan", `<form>${SARING.map(k => `<fieldset><legend>${JUDUL[k]}</legend><div class="dua-kol">${pilihan(k)}</div></fieldset>`).join("")}<fieldset><legend>Urutkan</legend>${urutan()}</fieldset></form><button class="btn" style="width:100%" data-tutup>Lihat hasil</button>`)
};
function hasil(q) {
  const kata = q.toLowerCase().split(/\s+/).filter(Boolean), r = [];
  PRODUK.forEach(p => {
    const dasar = `${p.nama} ${KATEGORI[p.kategori]} ${p.motif}`.toLowerCase(), sisa = kata.filter(k => !dasar.includes(k));
    const cocok = teks => p.warna.findIndex(w => sisa.every(k => teks(w).toLowerCase().includes(k))), pas = cocok(w => w.n), i = pas >= 0 ? pas : cocok(w => w.n + " " + rumpun(w.n));
    if (i >= 0) r.push([p, i]);
  });
  $("#hasil").innerHTML = r.slice(0, 7).map(([p, i]) => `<a href="${link(p, i)}" data-tutup><span class="thumb"><img src="${kecil(p.warna[i].f[0])}" alt=""></span><span>${p.nama}, ${p.warna[i].n}<br><b>${hg(p)}</b></span></a>`).join("") || "<p>Produk tidak ditemukan. Coba kata lain, misalnya stripe atau navy.</p>";
}

/* ---------- banner: lipatan foto ---------- */
const HERO = ["gaia-polos", "rumi", "kyren-gingham", "sierra-polos", "cheongsam"];
const hero = { p: null, i: 0, jam: 0 };
function pilihHero(i) {
  const { p } = hero, h = $(".hero"); if (!h) return;
  hero.i = i; const w = p.warna[i]; h.style.cssText = gaya(w.h);
  $$(".lipat-foto button", h).forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-pressed", k === i); });
  const im = $$(".lipat-foto img", h)[i]; if (!im.dataset.f) tajam(im, w.f[0]);
  $("#hero-info").innerHTML = `<span>${p.nama} <b>${w.n}</b></span><span>${hg(p)}</span>`; $("#hero-cta").href = link(p, i);
  if (adaWA) { $("#hero-pesan").textContent = pesanProduk(p, i); $("#hero-wa").href = waProduk(p, i); }
}
function modelHero(id, sapu) {
  clearInterval(hero.jam); hero.p = cari(id); const p = hero.p, a = Math.floor(p.warna.length / 2);
  $("#lipat").innerHTML = p.warna.map((w, i) => `<button data-lipat="${i}" style="--d:${i * 35}ms" aria-label="${p.nama} ${w.n}"><img src="${kecil(w.f[0])}" alt="" draggable="false"></button>`).join("");
  $$("[data-model]").forEach(b => b.setAttribute("aria-pressed", b.dataset.model === id));
  $("#hero-n").textContent = p.warna.length;
  if (!sapu || tenang.matches) return pilihHero(a);
  /* perkenalan: menyapu warna satu kali, lalu berhenti */
  let i = 0; pilihHero(0);
  hero.jam = setInterval(() => { if (!$(".hero") || i >= a) return clearInterval(hero.jam); pilihHero(++i); }, 260);
}
const heroHTML = () => `<section class="hero"><div class="wrap"><div class="hero-atas"><h1>Geser.<br>Temukan warnamu.</h1><div><p>Satu model, <span id="hero-n"></span> warna. Geser fotonya${adaWA ? ", lalu pesan langsung lewat WhatsApp" : " untuk mencoba semuanya"}.</p><div class="hero-tab">${HERO.map(id => `<button data-model="${id}">${cari(id).nama.replace(" Polos", "")}</button>`).join("")}</div></div></div></div>
  <div class="lipat-foto" id="lipat" data-geser="hero"></div><div class="wrap hero-bawah"><div><div id="hero-info" aria-live="polite"></div><a class="hero-lihat" id="hero-cta">Lihat model ini</a></div>${adaWA ? `<div class="chat"><p id="hero-pesan"></p><a class="hero-wa" id="hero-wa" target="_blank" rel="noopener">${ikon("wa")}Kirim ke WhatsApp</a></div>` : ""}</div></section>`;

/* ---------- katalog ---------- */
const JUDUL = { motif: "Motif", warna: "Warna", label: "Label" };
const URUT = { awal: "Pilihan Toko", ...(adaHarga ? { murah: "Harga Terendah", mahal: "Harga Tertinggi" } : {}), nama: "Nama A-Z" };
const SARING = ["motif", "warna", ...(adaLabel ? ["label"] : [])];
const f = { motif: new Set(), warna: new Set(), label: new Set(), urut: "awal", tampil: 8, kat: null };
const OPSI = { motif: [...new Set(PRODUK.map(p => p.motif))], warna: Object.keys(RUMPUN), label: ["BARU", "PILIHAN"] };
const pilihan = k => OPSI[k].map(v => `<label class="pilihan"><input type="checkbox" data-f="${k}" value="${v}" ${f[k].has(v) ? "checked" : ""}>${k === "warna" ? `<span class="titik" style="background:${RUMPUN[v]}"></span>` : ""}${v}</label>`).join("");
const urutan = () => Object.entries(URUT).map(([k, v]) => `<label class="pilihan"><input type="radio" name="urut" data-f="urut" value="${k}" ${f.urut === k ? "checked" : ""}>${v}</label>`).join("");
function kartu(p, awal) {
  const i = awal ?? Math.max(0, f.warna.size ? p.warna.findIndex(w => f.warna.has(rumpun(w.n))) : 0), w = p.warna[i];
  return `<article class="kartu" data-id="${p.id}" data-i="${i}"><div class="label">${p.label.map(l => `<span class="${l}">${l}</span>`).join("")}</div>
  <a class="foto" href="${link(p, i)}" data-geser="kartu" style="--w:${w.h}"><img src="${kecil(w.f[0])}" alt="${p.nama} warna ${w.n}" loading="lazy" draggable="false"></a>${pita(p, i, "kartu")}
  <div class="info"><div class="nama"><a href="${link(p, i)}"><h3>${p.nama}</h3></a><b>${hg(p)}</b></div><div class="sub"><span class="nw">${w.n}</span><span>${p.warna.length} warna</span></div></div>
  <button class="tambah" data-tambah aria-label="Tambah ${p.nama} ke keranjang">+</button></article>`;
}
function setKartu(k, i) {
  const p = cari(k.dataset.id), w = p.warna[i], im = $(".foto img", k); k.dataset.i = i;
  im.src = kecil(w.f[0]); im.alt = `${p.nama} warna ${w.n}`; $(".foto", k).style.setProperty("--w", w.h);
  $(".nw", k).textContent = w.n; $$("a", k).forEach(a => a.href = link(p, i)); setPita(k, p, i);
}
function saring() {
  const r = PRODUK.filter(p => (!f.kat || p.kategori === f.kat) && (!f.motif.size || f.motif.has(p.motif)) && (!f.label.size || p.label.some(l => f.label.has(l))) && (!f.warna.size || p.warna.some(w => f.warna.has(rumpun(w.n)))));
  if (f.urut === "murah") r.sort((a, b) => a.harga - b.harga);
  if (f.urut === "mahal") r.sort((a, b) => b.harga - a.harga);
  if (f.urut === "nama") r.sort((a, b) => a.nama.localeCompare(b.nama, "id"));
  return r;
}
function isiGrid() {
  const r = saring(), t = r.slice(0, f.tampil), ada = ["motif", "warna", "label"].some(k => f[k].size);
  $("#grid").innerHTML = t.map(p => kartu(p)).join("") || `<div class="kosong"><p>Tidak ada produk yang cocok dengan saringan ini.</p><button class="hapus" data-reset>Hapus saringan</button></div>`;
  $$(".jml-produk").forEach(e => e.textContent = `${r.length} Model`);
  $("#lagi").innerHTML = r.length ? `<span>Menampilkan ${t.length} dari ${r.length} model</span>${t.length < r.length ? '<button class="garis" data-lagi>Tampilkan Lebih Banyak</button>' : ""}` : "";
  $$("[data-drop]").forEach(d => { const n = f[d.dataset.drop].size; d.classList.toggle("aktif", n > 0); $("span", d).textContent = JUDUL[d.dataset.drop] + (n ? ` (${n})` : ""); });
  $("#urut-nama").textContent = URUT[f.urut]; $("#reset").hidden = !ada;
}
const KAT = { blus: ["Potongan longgar, dari yang crop sampai peplum.", "kyren-gingham", 2], kemeja: ["Berkerah rapi dengan lengan yang bervolume.", "batwing", 0], dress: ["Panjang, jatuh, dan leluasa bergerak.", "sierra-polos", 0], celana: ["Kulot bergaris dengan pinggang karet.", "kaluna", 4] };
const ubin = () => `<nav class="ubin wrap" aria-label="Kategori">${Object.entries(KAT).map(([k, [, id, i]]) => { const w = cari(id).warna[i]; return `<a href="#/kategori/${k}" style="${gaya(w.h)}"><img src="${besar(w.f[0])}" alt="" loading="lazy"><span>${KATEGORI[k]}<small>${PRODUK.filter(p => p.kategori === k).length} model</small></span></a>`; }).join("")}</nav>`;
const spektrum = aktif => `<div class="spektrum">${Object.entries(RUMPUN).map(([n, h]) => `<a href="#/warna/${encodeURIComponent(n)}" style="${gaya(h)}" ${aktif === n ? 'aria-current="true"' : ""}><span>${n}</span></a>`).join("")}</div>`;
function katalog(kat) {
  if (f.kat !== kat) f.tampil = 8;
  f.kat = kat; let atas = heroHTML() + ubin() + videoHTML();
  if (kat) { const [t, id, i] = KAT[kat], w = cari(id).warna[i]; atas = `<div class="wrap"><section class="banner" style="${gaya(w.h)}"><div><h1>${KATEGORI[kat]}</h1><p>${t}</p></div><img src="${besar(w.f[0])}" alt=""></section></div>`; }
  $("#isi").innerHTML = `${atas}<div class="wrap" id="katalog"><div class="saring"><div class="desk"><span>Saring Berdasarkan:</span>${SARING.map(k => `<details class="drop" data-drop="${k}"><summary><span>${JUDUL[k]}</span>${panah}</summary><div class="isi-drop">${pilihan(k)}</div></details>`).join("")}<button class="hapus" id="reset" data-reset hidden>Hapus</button></div>
  <button class="saring-hp hp" data-info="saring">${ikon("saring")}Saring & Urutkan</button>
  <div><span class="jml-produk"></span><span class="desk">•</span><span class="desk">Urutkan</span><details class="drop urut desk"><summary><span id="urut-nama"></span>${panah}</summary><div class="isi-drop">${urutan()}</div></details></div></div>
  <section class="grid" id="grid" aria-label="Daftar produk"></section><div class="lagi" id="lagi"></div></div>
  ${kat ? "" : `<section class="wrap cari-warna"><h2>Mulai dari warna kesukaanmu.</h2>${spektrum()}</section>${paduHTML("h2")}`}`;
  isiGrid(); if (!kat) { modelHero(HERO[0], true); isiPadu(); }
  return kat ? KATEGORI[kat] : "Koleksi";
}

/* ---------- video TikTok ---------- */
const akunTT = `https://www.tiktok.com/@${TOKO.tiktok}`, tautVideo = v => `${akunTT}/video/${v.id}`;
const sampul = v => `foto/tiktok/${v.id}.webp`;
const barangVideo = v => { const p = v.produk && cari(v.produk); return p ? [p, Math.max(0, p.warna.findIndex(w => w.n === v.warna))] : null; };
const videoHTML = () => `<section class="video" id="video-tt"><div class="wrap video-atas"><h2>Lihat geraknya.</h2><div><p>Pilihan dari TikTok kami. Ketuk untuk memutar, lalu pesan baju yang tampil di videonya.</p><a class="tt" href="${akunTT}" target="_blank" rel="noopener">${ikon("tiktok")}Ikuti @${TOKO.tiktok}</a></div></div>
  <div class="rel-bungkus"><div class="rel" id="rel">${VIDEO.map((v, i) => `<button class="klip" data-video="${i}" aria-label="Putar video: ${v.judul}"><img src="${sampul(v)}" alt="" loading="lazy" draggable="false"><span class="putar">${ikon("putar")}</span><span class="klip-teks"><b>${v.judul}</b>${v.info ? `<small>${v.info}</small>` : ""}</span></button>`).join("")}
  <a class="klip klip-akhir" href="${akunTT}" target="_blank" rel="noopener">${ikon("tiktok")}<b>Lihat semua video di TikTok</b><small>@${TOKO.tiktok}</small></a></div>
  <button class="rel-tombol kiri" data-rel="-1" aria-label="Video sebelumnya">${ikon("kiri")}</button><button class="rel-tombol" data-rel="1" aria-label="Video berikutnya">${ikon("kanan")}</button></div></section>`;
let vi = 0;
function bukaVideo(i) {
  vi = (i + VIDEO.length) % VIDEO.length; const v = VIDEO[vi], b = barangVideo(v), d = $("#video");
  const isi = b ? `<div class="pemeran"><img src="${kecil(b[0].warna[b[1]].f[0])}" alt=""><div><small>Yang dipakai</small><b>${b[0].nama}</b><span>${b[0].warna[b[1]].n}, ${b[0].warna.length} pilihan warna</span></div></div>
    <a class="btn" href="${link(b[0], b[1])}" data-tutup>Lihat produk</a>${adaWA ? `<a class="hero-wa" href="${waProduk(b[0], b[1])}" target="_blank" rel="noopener">${ikon("wa")}Pesan lewat WhatsApp</a>` : ""}`
    : `<a class="btn" href="#/kategori/blus" data-tutup>Lihat koleksi blus</a>`;
  d.innerHTML = `<div class="pentas"><div class="layar" style="background-image:url(${sampul(v)})"><iframe src="https://www.tiktok.com/player/v1/${v.id}?autoplay=1&loop=1&rel=0&description=0&music_info=1" title="Video TikTok: ${v.judul}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe><span class="memuat">Memuat video</span><a class="cadangan" href="${tautVideo(v)}" target="_blank" rel="noopener"><span class="putar">${ikon("putar")}</span>Putar di TikTok</a></div>
  <div class="samping"><button class="tutup" data-tutup aria-label="Tutup">${ikon("x")}</button><h2>${v.judul}</h2>${isi}<a class="tt-buka" href="${tautVideo(v)}" target="_blank" rel="noopener">${ikon("tiktok")}Tonton di TikTok</a>
  <div class="pindah"><button data-geser-video="-1">${ikon("kiri")}Sebelumnya</button><button data-geser-video="1">Berikutnya${ikon("kanan")}</button></div></div></div>`;
  if (!d.open) d.showModal();
  clearTimeout(jamVideo); jamVideo = setTimeout(() => $(".layar:not(.siap)", d)?.classList.add("macet"), 7000);
}
/* sampul tetap terlihat sampai pemutar TikTok memberi kabar siap; kalau tidak, tampilkan tombol ke TikTok */
let jamVideo;
addEventListener("message", e => {
  const f = $("#video iframe");
  if (!f || e.source !== f.contentWindow || e.origin !== "https://www.tiktok.com") return;
  if (["onPlayerReady", "onStateChange", "onCurrentTime"].includes(e.data?.type)) { clearTimeout(jamVideo); f.parentNode.classList.remove("macet"); f.parentNode.classList.add("siap"); }
});
/* videonya dihentikan saat jendela ditutup */
$("#video").addEventListener("close", () => { clearTimeout(jamVideo); $("#video").innerHTML = ""; });

/* ---------- dinding warna ---------- */
const rona = h => { const n = parseInt(h.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, M = Math.max(r, g, b), d = M - Math.min(r, g, b); if (d < 12) return 0; const x = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return (x * 60 + 40) % 360; };
function dinding(n) {
  n = RUMPUN[n] ? n : null; const urut = Object.keys(RUMPUN), s = [];
  PRODUK.forEach(p => p.warna.forEach((w, i) => { const r = rumpun(w.n); if (!n || r === n) s.push([p, i, urut.indexOf(r) * 1e4 + (r.includes("&") || r === "Cokelat" ? (1 - terang(w.h)) * 360 : rona(w.h))]); }));
  s.sort((a, b) => a[2] - b[2]);
  $("#isi").innerHTML = `<div class="wrap dinding-atas"><h1>${n || "Dinding Warna"}</h1><p>${s.length} pilihan ${n ? "dalam nuansa ini" : "dari semua model, disusun menurut warna"}. Ketuk foto untuk melihat produknya.${n ? ' <a href="#/warna">Lihat semua warna</a>' : ""}</p>${spektrum(n)}</div>
  <div class="dinding">${s.map(([p, i]) => { const w = p.warna[i]; return `<a href="${link(p, i)}" style="${gaya(w.h)}"><img src="${kecil(w.f[0])}" alt="${p.nama} warna ${w.n}" loading="lazy"><span>${p.nama}<small>${w.n}</small></span></a>`; }).join("")}</div>`;
  return n || "Dinding Warna";
}

/* ---------- padu padan ---------- */
const ATAS = ["gaia-polkadot", "gaia-tartan", "gaia-polos", "rumi", "kyren-polos", "rose-polos"];
const pp = { a: "gaia-polkadot", ai: 1, bi: 0 };
const paduHTML = h => `<section class="padu"><div class="wrap"><div class="padu-teks"><${h}>Padu padan dulu, baru pilih.</${h}><p>Geser foto atas dan bawah, atau acak sampai ketemu yang cocok.</p>
  <div class="hero-tab" id="pp-model">${ATAS.map(id => `<button data-atas="${id}">${cari(id).nama}</button>`).join("")}</div>
  <div id="pp-info"></div><div class="padu-aksi"><button class="btn" data-padu-beli>Masukkan keduanya</button><button class="acak" data-acak>${ikon("acak")}Acak</button></div></div>
  <div class="buku">${["atas", "bawah"].map(x => `<div class="lembar l-${x}" data-geser="${x}"><img alt="" draggable="false"><button data-balik="${x},-1" aria-label="Warna ${x} sebelumnya">${ikon("kiri")}</button><button data-balik="${x},1" aria-label="Warna ${x} berikutnya">${ikon("kanan")}</button></div>`).join("")}</div></div></section>`;
function isiPadu(ubah) {
  if (!$(".padu")) return;
  const a = cari(pp.a), b = cari("kaluna"), wa = a.warna[pp.ai], wb = b.warna[pp.bi];
  [["atas", a, wa], ["bawah", b, wb]].forEach(([x, p, w]) => {
    const im = $(`.l-${x} img`); if (im.dataset.f !== w.f[0]) tajam(im, w.f[0]); im.alt = `${p.nama} warna ${w.n}`;
    if (ubah && !tenang.matches) im.animate([{ transform: "scale(1.04)" }, { transform: "none" }], { duration: 260, easing: "ease-out" });
  });
  $(".padu").style.cssText = gaya(wa.h) + `;--w2:${wb.h}`;
  $$("[data-atas]").forEach(e => e.setAttribute("aria-pressed", e.dataset.atas === pp.a));
  $("#pp-info").innerHTML = [["atas", a, pp.ai], ["bawah", b, pp.bi]].map(([x, p, i]) => `<div class="pp-baris" data-id="${p.id}"><div><a href="${link(p, i)}">${p.nama}</a><span>${p.warna[i].n}</span><b>${hg(p)}</b></div>${pita(p, i, x)}</div>`).join("") + `<div class="pp-total"><span>Total</span><b>${jumlahkan([{ id: a.id, n: 1 }, { id: b.id, n: 1 }])}</b></div>`;
}
function setPadu(x, i) { x === "atas" ? pp.ai = i : pp.bi = i; const fokus = document.activeElement?.dataset?.pita; isiPadu(true); if (fokus) $(`#pp-info [data-pita=${fokus}]`)?.focus(); }
function padu() { $("#isi").innerHTML = paduHTML("h1"); isiPadu(); return "Padu Padan"; }

/* ---------- detail produk ---------- */
let pd = {};
function setDetail(i) {
  const { p } = pd, w = p.warna[i]; pd.i = i;
  const u = $("#utama img"); tajam(u, w.f[0]); u.alt = `${p.nama} warna ${w.n}`; $("#utama").classList.remove("dekat");
  $(".detail").style.cssText = gaya(w.h); $("#nama-warna").textContent = w.n; if (adaWA) $("#wa-pd").href = waProduk(p, i); setPita($("#pita-pd"), p, i);
  $$("[data-pilih]").forEach((b, k) => b.setAttribute("aria-pressed", k === i));
  const lain = [...w.f, ...(w.kain ? [w.kain] : []), ...p.detail];
  $("#kecil-pd").innerHTML = lain.length > 1 ? lain.map((x, k) => `<button data-foto="${x}" aria-pressed="${!k}" aria-label="Foto ${k + 1}"><img src="foto/${x}${x.endsWith("kain") ? "" : "-k"}.webp" alt=""></button>`).join("") : "";
  const r = rumpun(w.n); $("#senada-judul").textContent = `Senada dengan ${w.n}`;
  $("#senada").innerHTML = PRODUK.filter(x => x.id !== p.id).map(x => [x, x.warna.findIndex(v => rumpun(v.n) === r)]).filter(x => x[1] >= 0).sort((a, b) => (a[0].kategori === p.kategori) - (b[0].kategori === p.kategori)).slice(0, 4).map(([x, k]) => kartu(x, k)).join("");
}
function produk(id, warna) {
  const p = cari(id); if (!p) { location.hash = "#/"; return ""; }
  pd = { p, i: Math.max(0, p.warna.findIndex(w => w.n === warna)), n: 1, ukuran: p.ukuran.length > 1 ? null : p.ukuran[0] || "" }; siapkan(p);
  $("#isi").innerHTML = `<div class="wrap"><nav class="remah" aria-label="Lokasi halaman"><a href="#/">Beranda</a> / <a href="#/kategori/${p.kategori}">${KATEGORI[p.kategori]}</a> / ${p.nama}</nav>
  <div class="detail"><div><div class="foto utama" id="utama" data-geser="utama"><img draggable="false"><span class="petunjuk"></span></div><div id="pita-pd">${pita(p, pd.i, "utama")}</div><div class="kecil-pd" id="kecil-pd"></div></div>
  <div class="beli"><div><h1>${p.nama}</h1><p class="teks">${p.desc}</p></div><div class="harga">${hg(p)}</div>
  <div><div class="judul"><div>Warna: <span id="nama-warna"></span></div><span>${p.warna.length} pilihan</span></div><div class="warna-besar">${p.warna.map((w, i) => `<button class="sw" data-pilih="${i}" style="--w:${w.h};${w.kain ? `background-image:url(foto/${w.kain}.webp)` : ""}" aria-label="${w.n}" title="${w.n}"></button>`).join("")}</div></div>
  ${p.ukuran.length ? `<div><div class="judul"><div>Ukuran: <span id="nama-ukuran">${pd.ukuran || "pilih ukuran"}</span></div></div><div class="ukuran">${p.ukuran.map(u => `<button data-ukuran="${u}" aria-pressed="${u === pd.ukuran}">${u}</button>`).join("")}</div></div>` : ""}
  <div class="baris-beli"><div class="qty"><button data-n="-1" aria-label="Kurangi jumlah">−</button><output id="n">1</output><button data-n="1" aria-label="Tambah jumlah">+</button></div><button class="btn" data-beli="keranjang">+ Keranjang</button><button class="btn kuning" data-beli="langsung">Beli Sekarang</button></div>
  ${adaWA ? `<a class="hero-wa" id="wa-pd" target="_blank" rel="noopener">${ikon("wa")}Tanya lewat WhatsApp</a>` : ""}
  ${VIDEO.map((v, i) => v.produk === p.id ? `<button class="kotak kotak-video" data-video="${i}"><img src="${sampul(v)}" alt=""><span>${v.judul}<small>Tonton videonya</small></span>${ikon("putar")}</button>` : "").join("")}${p.kategori === "dress" ? "" : `<a class="kotak" href="#/padu"><span>Padu Padan<small>Coba atasan dengan Kaluna Pants.</small></span>${ikon("kanan")}</a>`}</div></div>
  <section class="serupa"><h2 id="senada-judul"></h2><div class="grid" id="senada"></div></section></div>`;
  setDetail(pd.i); return p.nama;
}

/* ---------- header, footer, rute ---------- */
function kerangka() {
  const logo = `<a class="logo" href="#/" aria-label="${TOKO.nama}, beranda">${TOKO.nama}.</a>`, kat = Object.entries(KATEGORI).map(([k, v]) => `<a href="#/kategori/${k}">${v}</a>`).join("");
  $("#header").innerHTML = `<div class="kepala">${logo}<div class="kanan"><div class="atas"><button data-info="layanan">${ikon("wa")}Layanan Pelanggan</button><button data-info="cara">${ikon("kotak")}Cara Pesan</button><button data-info="toko">${ikon("pin")}Lokasi Toko</button><a href="${akunTT}" target="_blank" rel="noopener">${ikon("tiktok")}TikTok</a></div>
  <div class="bawah"><nav class="menu" aria-label="Menu utama"><details class="drop"><summary>Koleksi ${panah}</summary><div class="isi-drop"><a href="#/">Semua Koleksi</a>${PRODUK.slice(0, 12).map(p => `<a href="#/produk/${p.id}">${p.nama}</a>`).join("")}</div></details>${kat}<a href="#/warna">Dinding Warna</a></nav>
  <div class="aksi"><a class="pil" href="#/padu">Coba Padu Padan</a><div class="tombol-ikon"><button data-info="cari" aria-label="Cari produk">${ikon("cari")}</button><button data-laci aria-label="Keranjang">${ikon("troli")}<span class="jumlah" id="jml"></span></button><button class="hp" data-info="menu" aria-label="Buka menu">${ikon("menu")}</button></div></div></div></div></div>`;
  $("#footer").innerHTML = `<div class="wrap kaki"><div>${logo}<p>${TOKO.tentang}</p></div><div class="kolom"><div><section><h2>Koleksi</h2>${kat}</section></div>
  <div><section><h2>Jelajahi</h2><a href="#/warna">Dinding Warna</a><a href="#/padu">Padu Padan</a><a href="${akunTT}" target="_blank" rel="noopener">TikTok @${TOKO.tiktok}</a><button data-info="cara">Cara Pesan</button></section><section><h2>Toko</h2><button data-info="tentang">Tentang Kami</button><button data-info="toko">Lokasi Toko</button><button data-info="privasi">Kebijakan Privasi</button></section></div>
  <div><div class="panel"><h2>Bingung padanannya?</h2><p>Pasangkan atasan dan celana sebelum membeli.</p><a class="pil putih" href="#/padu">Coba Padu Padan</a></div>${TOKO.email || adaWA ? `<div class="panel"><h2>Layanan Pelanggan</h2><p class="kecil" style="margin:0">${[TOKO.email, adaWA ? `<a href="${waLink(`Halo ${TOKO.nama}, saya mau tanya soal produknya.`)}" target="_blank" rel="noopener">${TOKO.whatsapp.replace(/^62(\d{3})(\d{4})/, "0$1-$2-")}</a>` : ""].filter(Boolean).join("<br>")}</p></div>` : ""}</div></div></div>
  <div class="wrap"><div class="hak">${TOKO.nama}. Warna di layar bisa sedikit berbeda dari aslinya.</div></div>`;
  $(".wa").innerHTML = ikon("wa"); simpan();
}
/* tombol WhatsApp melayang bersembunyi saat tombol WhatsApp utama terlihat */
let mata;
function pantauWA() {
  mata?.disconnect(); document.body.classList.remove("wa-terlihat"); const t = $("#hero-wa, #wa-pd"); if (!t) return;
  mata = new IntersectionObserver(e => document.body.classList.toggle("wa-terlihat", e[e.length - 1].isIntersecting)); mata.observe(t);
}
function rute() {
  clearInterval(hero.jam);
  if (location.hash === "#isi") return $("#isi").focus();
  const [a, b, c] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
  const judul = a === "produk" ? produk(b, c) : a === "warna" ? dinding(b) : a === "padu" ? padu() : katalog(a === "kategori" && KATEGORI[b] ? b : null);
  document.title = `${judul} - ${TOKO.nama}`;
  pantauWA();
  $$(".menu>a").forEach(l => l.getAttribute("href") === `#/${a}${a === "kategori" ? "/" + b : ""}` ? l.setAttribute("aria-current", "page") : l.removeAttribute("aria-current"));
  scrollTo(0, 0);
}

/* ---------- geser: mouse cukup lewat, sentuhan diseret mendatar ---------- */
const GESER = {
  hero: { n: () => hero.p.warna.length, kini: () => hero.i, set: (e, i) => { clearInterval(hero.jam); pilihHero(i); }, lewat: true },
  kartu: { n: e => cari(e.closest(".kartu").dataset.id).warna.length, kini: e => +e.closest(".kartu").dataset.i, set: (e, i) => setKartu(e.closest(".kartu"), i), lewat: true },
  utama: { n: () => pd.p.warna.length, kini: () => pd.i, set: (e, i) => setDetail(i), sentuh: true },
  atas: { n: () => cari(pp.a).warna.length, kini: () => pp.ai, set: (e, i) => setPadu("atas", i) },
  bawah: { n: () => cari("kaluna").warna.length, kini: () => pp.bi, set: (e, i) => setPadu("bawah", i) }
};
let seret = null, batal = false;
document.addEventListener("pointerdown", e => {
  batal = false; const g = e.target.closest("[data-geser]"); if (!g || e.target.closest("[data-balik]")) return;
  const a = GESER[g.dataset.geser]; if (a.sentuh && e.pointerType === "mouse") return;
  seret = { g, a, x: e.clientX, i: a.kini(g) };
  if (g.dataset.geser === "hero" && e.pointerType !== "mouse") { const b = e.target.closest("[data-lipat]"); if (b && +b.dataset.lipat !== hero.i) { batal = true; a.set(g, +b.dataset.lipat); seret.i = hero.i; } }
});
document.addEventListener("pointermove", e => {
  const mouse = e.pointerType === "mouse", g = e.target.closest?.("[data-geser]");
  if (mouse && g && GESER[g.dataset.geser].lewat) {
    const a = GESER[g.dataset.geser], r = g.getBoundingClientRect(), n = a.n(g), i = jepit(Math.floor((e.clientX - r.left) / r.width * n), 0, n - 1);
    if (i !== a.kini(g)) a.set(g, i); return;
  }
  if (!seret || (mouse && !e.buttons)) return;
  const n = seret.a.n(seret.g), dx = e.clientX - seret.x; if (Math.abs(dx) > 8) batal = true;
  const i = jepit(seret.i - Math.round(dx / Math.max(18, seret.g.clientWidth / n)) * (seret.g.dataset.geser === "hero" ? -1 : 1), 0, n - 1);
  if (batal && i !== seret.a.kini(seret.g)) seret.a.set(seret.g, i);
});
["pointerup", "pointercancel"].forEach(t => document.addEventListener(t, () => seret = null));
document.addEventListener("click", e => { if (batal && e.target.closest("[data-geser]")) { e.preventDefault(); e.stopPropagation(); } batal = false; }, true);
document.addEventListener("pointerover", e => { const k = e.target.closest?.(".kartu"); if (k) siapkan(cari(k.dataset.id)); });
document.addEventListener("focusin", e => { const b = e.target.closest("[data-lipat]"); if (b && b.matches(":focus-visible")) { clearInterval(hero.jam); pilihHero(+b.dataset.lipat); } });
/* kaca pembesar di halaman detail */
document.addEventListener("mousemove", e => { const u = e.target.closest?.("#utama"); if (!u) return; const r = u.getBoundingClientRect(); u.style.setProperty("--x", (e.clientX - r.left) / r.width * 100 + "%"); u.style.setProperty("--y", (e.clientY - r.top) / r.height * 100 + "%"); });

document.addEventListener("click", e => {
  const t = e.target, q = s => t.closest(s); let b;
  $$("details.drop[open]").forEach(d => { if (!d.contains(t) || q(".isi-drop a")) d.open = false; });
  if (t.tagName === "DIALOG") return t.close();
  if (q("[data-tutup]")) q("dialog").close();
  if (b = q("[data-info]")) return INFO[b.dataset.info]();
  if (q("[data-laci]")) return bukaLaci();
  if (b = q("[data-lipat]")) { const i = +b.dataset.lipat; if (i !== hero.i) return pilihHero(i); return location.hash = link(hero.p, i); }
  if (b = q("[data-video]")) return bukaVideo(+b.dataset.video);
  if (b = q("[data-geser-video]")) return bukaVideo(vi + +b.dataset.geserVideo);
  if (b = q("[data-rel]")) { const e = $("#rel"); return e.scrollBy({ left: b.dataset.rel * e.clientWidth * .7, behavior: tenang.matches ? "auto" : "smooth" }); }
  if (b = q("[data-model]")) return modelHero(b.dataset.model);
  if (q("[data-lagi]")) { const n = f.tampil; f.tampil += 8; isiGrid(); $$("#grid .foto")[n]?.focus({ preventScroll: true }); return; }
  if (q("[data-reset]")) { ["motif", "warna", "label"].forEach(k => f[k].clear()); $$(".saring input[type=checkbox]").forEach(i => i.checked = false); return isiGrid(); }
  if (q("[data-tambah]")) { const k = q(".kartu"), p = cari(k.dataset.id), i = +k.dataset.i; if (p.ukuran.length > 1) return location.hash = link(p, i); tambah(p, i); return toast(`${p.nama} ${p.warna[i].n} masuk keranjang`); }
  if (b = q("[data-pilih]")) return setDetail(+b.dataset.pilih);
  if (b = q("[data-foto]")) { const x = b.dataset.foto, u = $("#utama img"); if (x.endsWith("kain")) { u.dataset.f = x; u.src = besar(x); } else tajam(u, x); return $$("[data-foto]").forEach(s => s.setAttribute("aria-pressed", s === b)); }
  if (q("#utama")) return $("#utama").classList.toggle("dekat");
  if (b = q("[data-ukuran]")) { pd.ukuran = b.dataset.ukuran; $("#nama-ukuran").textContent = pd.ukuran; return $$("[data-ukuran]").forEach(s => s.setAttribute("aria-pressed", s === b)); }
  if (b = q("[data-n]")) { pd.n = Math.max(1, pd.n + +b.dataset.n); return $("#n").textContent = pd.n; }
  if (b = q("[data-beli]")) {
    if (pd.ukuran === null) { toast("Pilih ukuran dulu"); return $("[data-ukuran]").focus(); }
    tambah(pd.p, pd.i, pd.ukuran, pd.n);
    return b.dataset.beli === "langsung" ? bukaLaci() : toast(`${pd.p.nama} ${pd.p.warna[pd.i].n} masuk keranjang`);
  }
  if (b = q("[data-atas]")) { pp.a = b.dataset.atas; pp.ai = Math.min(pp.ai, cari(pp.a).warna.length - 1); siapkan(cari(pp.a)); return isiPadu(true); }
  if (b = q("[data-balik]")) { const [x, d] = b.dataset.balik.split(","), n = GESER[x].n(); return setPadu(x, (GESER[x].kini() + +d + n) % n); }
  if (q("[data-acak]")) { const r = n => Math.floor(Math.random() * n); pp.a = ATAS[r(ATAS.length)]; pp.ai = r(cari(pp.a).warna.length); pp.bi = r(cari("kaluna").warna.length); return isiPadu(true); }
  if (q("[data-padu-beli]")) { tambah(cari(pp.a), pp.ai); tambah(cari("kaluna"), pp.bi); return bukaLaci(); }
  if (b = q("[data-ubah]")) { const [k, n] = b.dataset.ubah.split(",").map(Number); keranjang[k].n += n; if (keranjang[k].n < 1) keranjang.splice(k, 1); simpan(); return isiLaci(); }
  if (q("[data-pesan]")) return kirimWA(`Halo ${TOKO.nama}, saya mau pesan:\n${keranjang.map(i => `- ${[cari(i.id).nama, i.warna, i.ukuran, i.n + " pcs"].filter(Boolean).join(", ")}${cari(i.id).harga ? ": " + hg(cari(i.id), i.n) : ""}`).join("\n")}${keranjang.every(i => cari(i.id).harga) ? `\nTotal: ${jumlahkan(keranjang)} (belum ongkir)` : "\nBoleh minta info harga dan ongkirnya?"}`);
});
document.addEventListener("change", e => {
  const t = e.target, k = t.dataset.f; if (!k) return;
  k === "urut" ? f.urut = t.value : f[k][t.checked ? "add" : "delete"](t.value); f.tampil = 8;
  $$(`[data-f="${k}"]`).forEach(i => { if (i !== t && i.value === t.value) i.checked = t.checked; });
  if (k === "urut") $$("details.urut").forEach(d => d.open = false); isiGrid();
});
document.addEventListener("input", e => {
  const t = e.target, j = t.dataset.pita, i = +t.value;
  if (t.id === "q") hasil(t.value);
  if (j === "kartu") { const k = t.closest(".kartu"); siapkan(cari(k.dataset.id)); setKartu(k, i); }
  if (j === "utama") setDetail(i);
  if (j === "atas" || j === "bawah") { /* jangan ganti elemen yang sedang diseret */
    j === "atas" ? pp.ai = i : pp.bi = i; const p = cari(j === "atas" ? pp.a : "kaluna"), w = p.warna[i], r = t.closest(".pp-baris"), im = $(`.l-${j} img`);
    tajam(im, w.f[0]); im.alt = `${p.nama} warna ${w.n}`; $("span", r).textContent = w.n; $("a", r).href = link(p, i); setPita(r, p, i); if (j === "atas") $(".padu").style.cssText = gaya(w.h);
  }
});
document.addEventListener("keydown", e => {
  if ($("#video").open && /^Arrow(Left|Right)$/.test(e.key)) return bukaVideo(vi + (e.key === "ArrowRight" ? 1 : -1)); if (e.key === "Escape") $$("details.drop[open]").forEach(d => { d.open = false; $("summary", d).focus(); }); });
/* foto yang gagal dimuat dicoba lagi, maksimal tiga kali */
document.addEventListener("error", e => { const t = e.target; if (t.tagName !== "IMG" || +t.dataset.ulang >= 3) return; t.dataset.ulang = (+t.dataset.ulang || 0) + 1; const u = t.src; setTimeout(() => { if (t.src === u) t.src = u; }, 500 * t.dataset.ulang); }, true);
document.body.classList.toggle("tanpa-wa", !adaWA); document.body.classList.toggle("tanpa-toko", !TOKO.alamat);
kerangka(); rute(); addEventListener("hashchange", rute);
