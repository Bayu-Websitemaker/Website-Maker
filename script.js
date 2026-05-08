const services = [
  {
    name: "Landing Page Link Bio",
    category: "Paling Dicari",
    price: "Untuk tampilan yang langsung menjual",
    description: "Cocok untuk bisnis yang butuh satu halaman kuat agar pengunjung langsung paham value dan terdorong untuk chat."
  },
  {
    name: "Website Restaurant",
    category: "Restaurant",
    price: "Untuk menu, lokasi, dan reservasi",
    description: "Pas untuk restaurant yang ingin menampilkan menu, suasana, lokasi, dan CTA reservasi dengan tampilan yang menggugah."
  },
  {
    name: "Website Agent Property",
    category: "Property",
    price: "Untuk listing dan lead",
    description: "Menampilkan properti unggulan, foto, keunggulan area, dan tombol kontak cepat agar calon buyer lebih mudah bertanya."
  },
  {
    name: "Website Penginapan",
    category: "Hospitality",
    price: "Untuk galeri dan booking",
    description: "Dirancang untuk villa, homestay, atau guest house yang ingin terlihat lebih premium dan lebih mudah di-booking."
  },
  {
    name: "Website Cafe / Restaurant",
    category: "Cafe",
    price: "Untuk vibe, menu, dan maps",
    description: "Ideal untuk menampilkan menu, galeri, maps, dan tombol kontak cepat agar pengunjung lebih tertarik datang."
  },
  {
    name: "Website Villa / Property",
    category: "Property",
    price: "Untuk tampil eksklusif",
    description: "Visual yang lebih tenang dan premium untuk membuat calon tamu atau pembeli lebih yakin pada bisnis Anda."
  },
  {
    name: "Website Personal Brand",
    category: "Personal Brand",
    price: "Untuk tampil lebih expert",
    description: "Fokus ke profil, keahlian, hasil kerja, dan CTA agar Anda terlihat lebih kredibel di mata calon client."
  },
  {
    name: "Custom Simple Website",
    category: "Custom",
    price: "Disesuaikan kebutuhan",
    description: "Untuk kebutuhan yang lebih fleksibel dengan struktur dan gaya visual yang dibangun agar cocok dengan karakter bisnis Anda."
  }
];

const state = {
  activeCategory: "Semua",
  expanded: false
};

const serviceGrid = document.getElementById("serviceGrid");
const serviceFilters = document.getElementById("serviceFilters");
const toggleServicesButton = document.getElementById("toggleServices");

function createFilters() {
  const categories = ["Semua", ...new Set(services.map((item) => item.category))];

  serviceFilters.innerHTML = categories
    .map(
      (category) => `
        <button
          class="filter-chip ${category === state.activeCategory ? "is-active" : ""}"
          type="button"
          data-category="${category}"
        >
          ${category}
        </button>
      `
    )
    .join("");

  serviceFilters.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeCategory = button.dataset.category;
      createFilters();
      renderServices();
    });
  });
}

function getVisibleItems() {
  const filteredItems =
    state.activeCategory === "Semua"
      ? services
      : services.filter((item) => item.category === state.activeCategory);

  return state.expanded ? filteredItems : filteredItems.slice(0, 6);
}

function renderServices() {
  const visibleItems = getVisibleItems();

  serviceGrid.innerHTML = visibleItems
    .map(
      (item) => `
        <article class="menu-card">
          <div class="menu-meta">
            <span class="menu-badge">${item.category}</span>
            <span class="menu-price">${item.price}</span>
          </div>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");

  const totalFiltered =
    state.activeCategory === "Semua"
      ? services.length
      : services.filter((item) => item.category === state.activeCategory).length;

  toggleServicesButton.textContent =
    state.expanded || totalFiltered <= 6 ? "Ringkas Layanan" : "Tampilkan Semua";

  toggleServicesButton.hidden = totalFiltered <= 6;
}

toggleServicesButton.addEventListener("click", () => {
  state.expanded = !state.expanded;
  renderServices();
});

createFilters();
renderServices();
