const menus = [
  {
    id: 1,
    name: "Kopi Susu Gula Aren Spesial",
    category: "espresso",
    tag: "BEST SELLER",
    rating: "4.9",
    reviews: "(180+)",
    desc: "Espresso blend Arabika-Robusta, susu segar lembut, dan gula aren...",
    price: 20000,
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    name: "Manual Brew V60 Gayo",
    category: "manual",
    tag: "BARISTA CHOICE",
    rating: "4.8",
    reviews: "(95)",
    desc: "Single origin Aceh Gayo Washed, notes aroma floral, black tea, dan...",
    price: 35000,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    name: "Caramel Macchiato Iced",
    category: "espresso",
    tag: "FAVORITE",
    rating: "4.9",
    reviews: "(120)",
    desc: "Espresso shot dengan sirup vanila, susu dingin, dan saus karamel...",
    price: 28000,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80"
  }
];

let cart = [
  { id: 1, name: "Kopi Susu Gula Aren Spesial", price: 21000, qty: 1 },
  { id: 2, name: "Manual Brew V60 Gayo", price: 35000, qty: 1 }
];

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}
function renderMenus(filter = "all") {
  const container = document.getElementById("menuList");
  const filtered = filter === "all" ? menus : menus.filter(m => m.category === filter);

  container.innerHTML = filtered.map(item => `
    <article class="menu-card">
      <div class="menu-img-wrap">
        <img src="${item.image}" alt="${item.name}">
        <span class="menu-tag">${item.tag}</span>
      </div>
      <div class="menu-detail">
        <div>
          <p class="rating">⭐ ${item.rating} <span>${item.reviews}</span></p>
          <h3>${item.name}</h3>
          <p class="menu-desc">${item.desc}</p>
        </div>
        <div class="menu-bottom">
          <div>
            <p class="price-label">Harga</p>
            <p class="price-value">${formatRupiah(item.price)}</p>
          </div>
          <button class="btn-add" onclick="addToCart(${item.id})">+ Tambah</button>
        </div>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenus(btn.dataset.category);
  });
});
function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("cartLabel").textContent = `${totalQty} Menu di Keranjang`;
  document.getElementById("cartTotal").textContent = formatRupiah(totalPrice);
}

function addToCart(id) {
  const menu = menus.find(m => m.id === id);
  const existing = cart.find(c => c.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: menu.id, name: menu.name, price: menu.price, qty: 1 });
  }
  updateCartUI();
}

function checkoutOrder() {
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  alert(`Pesanan Meja #04 berhasil dibuat!\nTotal Bayar: ${formatRupiah(totalPrice)}\nStatus: Menunggu Validasi Kasir`);
}

renderMenus();
updateCartUI();