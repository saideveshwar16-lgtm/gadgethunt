const products = [
  // AUDIO
  {
    name: "Sony Studio Headphones",
    category: "Audio",
    price: "Check current price",
    description: "Immersive wireless listening.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    search: "Sony wireless headphones",
    affiliateUrl: ""
  },
  {
    name: "Premium Bluetooth Speaker",
    category: "Audio",
    price: "Check current price",
    description: "Portable sound for every space.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",
    search: "Bluetooth speaker",
    affiliateUrl: ""
  },
  {
    name: "Wireless Earbuds",
    category: "Audio",
    price: "Check current price",
    description: "Compact everyday audio.",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85",
    search: "wireless earbuds",
    affiliateUrl: ""
  },

  // GAMING
  {
    name: "Mechanical Gaming Keyboard",
    category: "Gaming",
    price: "Check current price",
    description: "Upgrade your gaming setup.",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=900&q=85",
    search: "mechanical gaming keyboard",
    affiliateUrl: ""
  },
  {
    name: "Precision Gaming Mouse",
    category: "Gaming",
    price: "Check current price",
    description: "Precision for every move.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85",
    search: "gaming mouse",
    affiliateUrl: ""
  },
  {
    name: "Gaming Controller",
    category: "Gaming",
    price: "Check current price",
    description: "Your next gaming companion.",
    image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=900&q=85",
    search: "gaming controller",
    affiliateUrl: ""
  },

  // DISPLAYS
  {
    name: "Gaming Monitor",
    category: "Displays",
    price: "Check current price",
    description: "Explore immersive displays.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85",
    search: "gaming monitor",
    affiliateUrl: ""
  },

  // COMPUTING
  {
    name: "Performance Laptop",
    category: "Computing",
    price: "Check current price",
    description: "Power meets portability.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",
    search: "performance laptop",
    affiliateUrl: ""
  },

  // PHONES
  {
    name: "Modern Smartphone",
    category: "Phones",
    price: "Check current price",
    description: "Discover mobile technology.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85",
    search: "smartphone",
    affiliateUrl: ""
  },

  // WEARABLES
  {
    name: "Smart Watch",
    category: "Wearables",
    price: "Check current price",
    description: "Technology on your wrist.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    search: "smart watch",
    affiliateUrl: ""
  },

  // FURNITURE
  {
    name: "Ergonomic Gaming Chair",
    category: "Furniture",
    price: "Check current price",
    description: "Comfort for your gaming space.",
    image: "./gadgethunt-gaming-chair.webp",
    search: "ergonomic gaming chair",
    affiliateUrl: ""
  },

  // ACCESSORIES
  {
    name: "USB-C Connectivity Hub",
    category: "Accessories",
    price: "Check current price",
    description: "Expand your connectivity.",
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=85",
    search: "USB C hub",
    affiliateUrl: ""
  },

  // PC COMPONENTS
  {
    name: "Graphics Card (GPU)",
    category: "PC Components",
    price: "Check current price",
    description: "Graphics cards for gaming and creative work.",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=85",
    search: "graphics card GPU",
    affiliateUrl: ""
  },
  {
    name: "NVMe SSD Storage",
    category: "PC Components",
    price: "Check current price",
    description: "Fast solid-state storage for your PC.",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&q=85",
    search: "NVMe SSD",
    affiliateUrl: ""
  },
  {
    name: "DDR5 RAM",
    category: "PC Components",
    price: "Check current price",
    description: "Memory upgrades for desktop computers.",
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=900&q=85",
    search: "DDR5 RAM",
    affiliateUrl: ""
  },
  {
    name: "Gaming Motherboard",
    category: "PC Components",
    price: "Check current price",
    description: "Motherboards for custom PC builds.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85",
    search: "gaming motherboard",
    affiliateUrl: ""
  },
  {
    name: "Desktop Processor (CPU)",
    category: "PC Components",
    price: "Check current price",
    description: "Processors for gaming and productivity.",
    image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=900&q=85",
    search: "desktop CPU processor",
    affiliateUrl: ""
  },
  {
    name: "Power Supply (PSU)",
    category: "PC Components",
    price: "Check current price",
    description: "Power supplies for desktop PC builds.",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=85",
    search: "PC power supply PSU",
    affiliateUrl: ""
  },
  {
    name: "CPU Air Cooler",
    category: "PC Components",
    price: "Check current price",
    description: "Cooling options for desktop processors.",
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=85",
    search: "CPU air cooler",
    affiliateUrl: ""
  },
  {
    name: "PC Case",
    category: "PC Components",
    price: "Check current price",
    description: "Cases for custom desktop builds.",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=85",
    search: "gaming PC case",
    affiliateUrl: ""
  },
  {
    name: "Case Cooling Fans",
    category: "PC Components",
    price: "Check current price",
    description: "Cooling fans for desktop PC cases.",
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=85",
    search: "PC case cooling fans",
    affiliateUrl: ""
  },
  {
    name: "Thermal Paste",
    category: "PC Components",
    price: "Check current price",
    description: "Thermal compounds for CPU cooling.",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=85",
    search: "CPU thermal paste",
    affiliateUrl: ""
  },
  {
    name: "SATA SSD",
    category: "PC Components",
    price: "Check current price",
    description: "Solid-state storage for desktop computers.",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&q=85",
    search: "SATA SSD",
    affiliateUrl: ""
  },
  {
    name: "External Hard Drive",
    category: "PC Components",
    price: "Check current price",
    description: "Extra storage for files and backups.",
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=900&q=85",
    search: "external hard drive",
    affiliateUrl: ""
  },
  {
    name: "Wi-Fi Adapter",
    category: "PC Components",
    price: "Check current price",
    description: "Wireless connectivity for desktop PCs.",
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=85",
    search: "USB WiFi adapter PC",
    affiliateUrl: ""
  }
];

// PAGE ELEMENTS
const grid = document.getElementById("productGrid");
const search = document.getElementById("search");
const filters = document.getElementById("filters");

let activeCategory = "All";

// DISPLAY PRODUCTS
function displayProducts() {
  if (!grid || !search || !filters) {
    console.error("GadgetHunt: Required HTML elements are missing.");
    return;
  }

  const query = search.value.trim().toLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.search.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No discoveries found. Try another search.";
    grid.appendChild(empty);
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "card";

    const art = document.createElement("div");
    art.className = "product-art";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";

    img.onerror = () => {
      img.remove();

      const fallback = document.createElement("span");
      fallback.className = "image-fallback";
      fallback.textContent = product.name;
      art.appendChild(fallback);
    };

    art.appendChild(img);

    const content = document.createElement("div");
    content.className = "card-content";

    const category = document.createElement("span");
    category.className = "card-category";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = product.price;

    const button = document.createElement("a");
    button.className = "product-button";
    button.textContent = "Find Product ↗";

    button.href = product.affiliateUrl ||
      "https://www.amazon.com/s?k=" +
      encodeURIComponent(product.search);

    button.target = "_blank";
    button.rel = product.affiliateUrl
      ? "noopener noreferrer sponsored"
      : "noopener noreferrer";

    content.append(category, title, description, price, button);
    card.append(art, content);
    grid.appendChild(card);
  });
}

// CATEGORY FILTERS
filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".filter").forEach(filter => {
    filter.classList.toggle("active", filter === button);
  });

  displayProducts();
});

// SEARCH
search.addEventListener("input", displayProducts);

// INITIAL DISPLAY
displayProducts();