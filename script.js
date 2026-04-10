// =============================================
// 1. DATA & STATE MANAGEMENT
// =============================================
let paketData = [
  {
    id: 1,
    nama: "Bali Spiritual 4D3N",
    destinasi: "Bali, Indonesia",
    harga: 3500000,
    durasi: "4D3N",
    kategori: "Budaya",
    badge: "Terlaris",
    img: "Bali.jpg",
    desc: "Menyusuri keindahan pura sakral, sawah berteras, dan ritual budaya Bali yang memukau."
  },
  {
    id: 2,
    nama: "Komodo Adventure 5D4N",
    destinasi: "NTT, Indonesia",
    harga: 6500000,
    durasi: "5D4N",
    kategori: "Petualangan",
    badge: "Eksklusif",
    img: "komodo.jpg", 
    desc: "Berjumpa komodo liar, snorkeling di perairan jernih Pink Beach, dan sunset di Padar Island."
  },
  {
    id: 3,
    nama: "Yogyakarta Heritage 3D2N",
    destinasi: "Yogyakarta, Indonesia",
    harga: 2200000,
    durasi: "3D2N",
    kategori: "Budaya",
    badge: "Favorit",
    img: "yogyakarta.jpg", 
    desc: "Borobudur saat fajar, Prambanan di senja, batik workshop, dan kuliner khas Jogja."
  },
  {
    id: 4,
    nama: "Raja Ampat Dive 7D6N",
    destinasi: "Papua Barat, Indonesia",
    harga: 12000000,
    durasi: "7D6N",
    kategori: "Alam",
    badge: "Premium",
    img: "raja_ampat.jpg", 
    desc: "Menyelami biodiversitas laut terkaya di dunia, berlayar antar pulau karang terpencil."
  },
  {
    id: 5,
    nama: "Labuan Bajo Sunset 4D3N",
    destinasi: "NTT, Indonesia",
    harga: 5500000,
    durasi: "4D3N",
    kategori: "Alam",
    badge: "Populer",
    img: "Labuan bajo.jpg", 
    desc: "Menikmati keindahan gugusan pulau dari bukit tertinggi dan pesona sunset di kapal phinisi."
  },
  {
    id: 6,
    nama: "Lake Toba Majestic 4D3N",
    destinasi: "Sumatera Utara, Indonesia",
    harga: 3800000,
    durasi: "4D3N",
    kategori: "Alam",
    badge: "Eksotis",
    img: "lake toba.jpg",
    desc: "Jelajahi keajaiban kaldera terbesar di dunia, kunjungi Pulau Samosir, dan nikmati ketenangan budaya Batak."
  }
];

let nextId = 7;

// =============================================
// 2. DOM HELPERS & RENDERING
// =============================================
function formatRupiah(num) {
  return 'Rp ' + Number(num).toLocaleString('id-ID');
}

function showToast(msg, isError = false) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className = 'toast' + (isError ? ' error' : '');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function renderPaket() {
  const grid = document.getElementById('paketGrid');
  if (!grid) return;
  grid.innerHTML = '';

  if (paketData.length === 0) {
    grid.innerHTML = '<p style="text-align:center; grid-column:1/-1; padding:3rem; color:var(--text-muted);">Belum ada paket wisata tersedia.</p>';
    return;
  }

  paketData.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.id = `card-${p.id}`;
    
    card.innerHTML = `
      <img src="${p.img}" alt="${p.nama}" class="card-img" onerror="this.src='https://via.placeholder.com/600x400?text=Gambar+Tidak+Ditemukan'">
      <span class="card-badge">${p.badge}</span>
      <div class="card-body">
        <div style="font-size:0.7rem; color:var(--sage); font-weight:700; margin-bottom:0.4rem; text-transform:uppercase;">📍 ${p.destinasi} • ${p.kategori}</div>
        <h3 class="card-title">${p.nama}</h3>
        <p style="font-size:0.875rem; color:var(--text-muted); margin-bottom:1rem;">${p.desc}</p>
        <div class="card-meta">
          <div class="card-price">${formatRupiah(p.harga)}</div>
          <div style="display:flex; gap:0.5rem; align-items:center;">
             <a href="#pemesanan" class="btn-primary" style="padding:0.5rem 1rem; font-size:0.75rem; text-decoration:none;">Pesan</a>
             <button class="card-delete-btn" onclick="hapusPaket(${p.id})" title="Hapus Paket">🗑️</button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// =============================================
// 3. CRUD LOGIC
// =============================================
function tambahPaket() {
  const nameInp = document.getElementById('add-name');
  const destInp = document.getElementById('add-dest');
  const priceInp = document.getElementById('add-price');
  const durInp = document.getElementById('add-duration');
  const catInp = document.getElementById('add-category');
  const errorEl = document.getElementById('add-error');

  if (!nameInp.value || !destInp.value || !priceInp.value || !durInp.value) {
    errorEl.textContent = "Mohon isi semua field paket!";
    errorEl.style.display = "block";
    return;
  }
  
  errorEl.style.display = "none";

  const newPaket = {
    id: nextId++,
    nama: nameInp.value,
    destinasi: destInp.value,
    harga: parseInt(priceInp.value),
    durasi: durInp.value,
    kategori: catInp.value,
    badge: 'Baru',
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?fm=jpg&w=600&q=80',
    desc: `Nikmati perjalanan seru ke ${destInp.value} dengan durasi ${durInp.value} bersama Traevelku.`
  };

  paketData.push(newPaket);
  renderPaket();
  showToast('✓ Paket berhasil ditambahkan!');

  nameInp.value = '';
  destInp.value = '';
  priceInp.value = '';
  durInp.value = '';
}

function hapusPaket(id) {
  if (confirm('Apakah Anda yakin ingin menghapus paket ini?')) {
    paketData = paketData.filter(p => p.id !== id);
    renderPaket();
    showToast('Paket telah dihapus', true);
  }
}

// =============================================
// 4. FORM VALIDATION & NAV
// =============================================
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
  bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    showToast('🎉 Pemesanan berhasil dikirim ke Traevelku!');
    this.reset();
    document.getElementById('successMsg').classList.add('show');
  });
}

document.getElementById('navToggle')?.addEventListener('click', function() {
  document.getElementById('navLinks').classList.toggle('open');
});

// Initial Render
renderPaket();