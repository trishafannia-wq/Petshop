/* =========================
   DATA TOKO & PRODUK
========================= */
const toko = [
  {
    id: 1,
    nama: "Pet Hub",
    produk: [
      { nama: "Whiskas Chicken", harga: 17000, desc: "Rasa ayam", img: "gambar/w1.jfif" },
      { nama: "Whiskas Tuna", harga: 18000, desc: "Rasa tuna", img: "gambar/wtuna.jpg" },
      { nama: "Me-O Salmon", harga: 19000, desc: "Rasa salmon", img: "gambar/m.jfif" },
      { nama: "Royal Canin", harga: 21000, desc: "Premium food", img: "gambar/rc.jpg" },
      { nama: "Snack Kucing", harga: 12000, desc: "Snack sehat", img: "gambar/sk.jfif" },
      { nama: "Pasir Kucing", harga: 25000, desc: "Anti bau", img: "gambar/pk.jfif" },
      { nama: "Vitamin Kucing", harga: 30000, desc: "Bulu sehat", img: "gambar/vk.jpg" },
      { nama: "Mainan Kucing", harga: 15000, desc: "Mainan lucu", img: "gambar/mk.jfif" }
    ]
  },
  {
    id: 2,
    nama: "Happy Pet Store",
    produk: [
      { nama: "Dog Food Beef", harga: 35000, desc: "Rasa sapi", img: "gambar/d1.jfif" },
      { nama: "Dog Food Chicken", harga: 34000, desc: "Rasa ayam", img: "gambar/d2.jfif" },
      { nama: "Snack Anjing", harga: 20000, desc: "Snack lezat", img: "gambar/d3.jfif" },
      { nama: "Vitamin Anjing", harga: 28000, desc: "Daya tahan tubuh", img: "gambar/d4.avif" },
      { nama: "Shampoo Anjing", harga: 22000, desc: "Bulu halus", img: "gambar/d5.jfif" },
      { nama: "Sisir Hewan", harga: 12000, desc: "Anti rontok", img: "gambar/d6.jfif"},
      { nama: "Kalung Anjing", harga: 18000, desc: "Aksesoris", img: "gambar/d7.jfif" },
      { nama: "Mainan Anjing", harga: 16000, desc: "Anti stress", img: "gambar/d8.jfif" }
    ]
  },
  {
    id: 3,
    nama: "Meow Mart",
    produk: [
      { nama: "Cat Food Premium", harga: 32000, desc: "Nutrisi lengkap", img: "gambar/m.jfif" },
      { nama: "Wet Food Tuna", harga: 14000, desc: "Basah & lezat", img: "gambar/m1.jfif" },
      { nama: "Wet Food Chicken", harga: 14000, desc: "Disukai kucing", img: "gambar/m2.jfif" },
      { nama: "Cat Litter Lavender", harga: 26000, desc: "Wangi lavender", img: "gambar/m3.jfif" },
      { nama: "Snack Dental Cat", harga: 18000, desc: "Sehatkan gigi", img: "gambar/m4.jfif" },
      { nama: "Vitamin Buluhal", harga: 29000, desc: "Bulu lembut", img: "gambar/m5.jpg" },
      { nama: "Tempat Makan Kucing", harga: 20000, desc: "Anti tumpah", img: "gambar/m6.jpg" },
      { nama: "Mainan Bola Kucing", harga: 13000, desc: "Interaktif", img: "gambar/m8.jfif" }
    ]
  },
  {
    id: 4,
    nama: "Doggo Store",
    produk: [
      { nama: "Dog Food Lamb", harga: 36000, desc: "Rasa domba", img: "gambar/m1.jfif" },
      { nama: "Wet Food Dog", harga: 22000, desc: "Makanan basah", img: "gambar/m2.jfif" },
      { nama: "Snack Tulang", harga: 19000, desc: "Kaya kalsium", img: "gambar/n3.jfif" },
      { nama: "Shampoo Anti Kutu", harga: 24000, desc: "Lindungi kulit", img: "gambar/n4.jfif" },
      { nama: "Vitamin Anjing", harga: 30000, desc: "Daya tahan", img: "gambar/n5.jfif" },
      { nama: "Tempat Minum", harga: 21000, desc: "Praktis", img: "gambar/n6.jfif" },
      { nama: "Kalung Anjing Kulit", harga: 25000, desc: "Kuat & stylish", img: "gambar/n7.jfif" },
      { nama: "Mainan Gigitan", harga: 17000, desc: "Anti bosan", img: "gambar/n8.jfif" }
    ]
  },
  {
    id: 5,
    nama: "Animal Care Shop",
    produk: [
      { nama: "Vitamin Multivitamin", harga: 35000, desc: "Untuk semua hewan", img: "gambar/11.jfif" },
      { nama: "Shampoo Herbal", harga: 26000, desc: "Bahan alami", img: "gambar/12.jfif" },
      { nama: "Sisir Premium", harga: 18000, desc: "Bulu rapi", img: "gambar/13.jfif" },
      { nama: "Kandang Lipat", harga: 85000, desc: "Praktis & kuat", img: "gambar/14.jfif"},
      { nama: "Tempat Makan Hewan", harga: 22000, desc: "Serbaguna", img: "gambar/15.jfif" },
      { nama: "Pasir Kucing Premium", harga: 30000, desc: "Anti bau", img: "gambar/16.jfif" },
      { nama: "Mainan Hewan", harga: 16000, desc: "Aman dimainkan", img: "gambar/17.jfif" },
      { nama: "Spray Anti Kutu", harga: 27000, desc: "Perlindungan ekstra", img: "gambar/18.jfif"}
    ]
  }
];

/* =========================
   VARIABEL GLOBAL
========================= */
let tokoAktif = null;
let produkAktif = [];
let keranjang = [];

/* =========================
   NAVIGASI HALAMAN
========================= */
function tampil(id) {
  document.querySelectorAll("section").forEach(s => s.classList.remove("aktif"));
  document.getElementById(id).classList.add("aktif");
}

function keBeranda() {
  tampil("beranda");
}

function keToko() {
  tampil("toko");
  renderToko();
}

function keProduk() {
  tampil("produk");
   renderProduk();
}

function keKeranjang() {
  tampil("keranjang");
  renderKeranjang();
}

/* =========================
   RENDER TOKO
========================= */
function renderToko() {
  const list = document.getElementById("listToko");
  list.innerHTML = "";

  toko.forEach((t, i) => {
    list.innerHTML += `
      <div class="card toko-card">
        <h3>🏪 ${t.nama}</h3>
        <p>${t.produk.length} Produk</p>
        <button class="btn-lihat" onclick="bukaProduk(${i})">
          Lihat Produk
        </button>
      </div>
    `;
  });
}

/* =========================
   RENDER PRODUK
========================= */
function bukaProduk(index) {
  tokoAktif = toko[index];
  produkAktif = tokoAktif.produk;

  document.getElementById("judulToko").innerText = "🏪 " + tokoAktif.nama;
  tampil("produk");
  renderProduk(produkAktif);
}

function renderProduk(data) {
  const list = document.getElementById("listProduk");
  list.innerHTML = "";

  data.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "card produk-card";

    const img = document.createElement("img");
    img.src = p.img;
    img.className = "produk-img";

    const h4 = document.createElement("h4");
    h4.textContent = p.nama;

    const price = document.createElement("p");
    price.textContent = "Rp " + p.harga;

    const btnLihat = document.createElement("button");
    btnLihat.className = "btn-lihat";
    btnLihat.type = "button"; // ⬅️ PENTING
    btnLihat.textContent = "👁 Lihat";

    const btnKeranjang = document.createElement("button");
    btnKeranjang.className = "btn-keranjang";
    btnKeranjang.type = "button"; // ⬅️ PENTING
    btnKeranjang.textContent = "➕ Keranjang";

    /* ===== EVENT LISTENER PALING AMAN ===== */
    btnLihat.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();   // ⬅️ INI KUNCI UTAMA
      lihatDetail(i);
    });

    btnKeranjang.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      tambahKeranjang(i);
    });

    card.appendChild(img);
    card.appendChild(h4);
    card.appendChild(price);
    card.appendChild(btnLihat);
    card.appendChild(btnKeranjang);

    list.appendChild(card);
    
  });
}

/* =========================
   DETAIL PRODUK
========================= */
function lihatDetail(index) {
  const p = produkAktif[index];
  document.getElementById("detailNama").innerText = p.nama;
  document.getElementById("detailDesc").innerText = p.desc;
  document.getElementById("detailHarga").innerText = p.harga;
  document.getElementById("detailImg").src = p.img;
  document.getElementById("detailModal").style.display = "flex";
}

function tutupDetail() {
  document.getElementById("detailModal").style.display = "none";
}

/* =========================
   KERANJANG
========================= */
function tambahKeranjang(index) {
  keranjang.push(produkAktif[index]);
  document.getElementById("cartCount").innerText = keranjang.length;
  alert("Produk ditambahkan ke keranjang");
}

function renderKeranjang() {
  const list = document.getElementById("isiKeranjang");
  let total = 0;
  list.innerHTML = "";

  keranjang.forEach(p => {
    list.innerHTML += `<p>${p.nama} - Rp ${p.harga}</p>`;
    total += p.harga;
  });

  document.getElementById("totalHarga").innerText = total;
}

/* =========================
   SEARCH PRODUK
========================= */
function cariProduk() {
  const key = document.getElementById("searchInput").value.toLowerCase();
  const hasil = produkAktif.filter(p => p.nama.toLowerCase().includes(key));
  renderProduk(hasil);
}
function bukaLogin() {
  document.getElementById("loginModal").style.display = "flex";
}

function tutupLogin() {
  document.getElementById("loginModal").style.display = "none";
}

function login() {
  const user = document.getElementById("username").value;
  if (user === "") {
    alert("Username wajib diisi");
    return;
  }
  document.getElementById("userInfo").innerText = "👤 " + user;
  tutupLogin();
  
}
function keKeranjang() {
  tampil("keranjang");
  renderKeranjang();
}
function checkout() {
  if (keranjang.length === 0) {
    alert("Keranjang masih kosong");
    return;
  }

  tampil("struk");

  const isiStruk = document.getElementById("isiStruk");
  let total = 0;
  isiStruk.innerHTML = "";

  keranjang.forEach(p => {
    isiStruk.innerHTML += `<p>${p.nama} - Rp ${p.harga}</p>`;
    total += p.harga;
  });

  document.getElementById("totalStruk").innerText = total;
}
function selesai() {
  keranjang = [];
  document.getElementById("cartCount").innerText = 0;
  tampil("beranda");
}
function cetakStruk() {
  window.print();
}