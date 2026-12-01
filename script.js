
const products = [
  {
    name: "Sony Studio Headphones",
    category: "Audio",
    price: "$49.99",
    description: "Immersive wireless listening.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    search: "Sony wireless headphones",
    affiliateUrl: ""
  },
  {
    name: "Premium Bluetooth Speaker",
    category: "Audio",
    price: "$39.99",
    description: "Portable sound for every space.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",
    search: "Bluetooth speaker",
    affiliateUrl: ""
  },
  {
    name: "Mechanical Gaming Keyboard",
    category: "Gaming",
    price: "$59.99",
    description: "Upgrade your gaming setup.",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=900&q=85",
    search: "mechanical gaming keyboard",
    affiliateUrl: ""
  },
  {
    name: "Precision Gaming Mouse",
    category: "Gaming",
    price: "$29.99",
    description: "Precision for every move.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85",
    search: "gaming mouse",
    affiliateUrl: ""
  },
  {
    name: "Gaming Monitor",
    category: "Displays",
    price: "$199.99",
    description: "Explore immersive displays.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85",
    search: "gaming monitor",
    affiliateUrl: ""
  },
  {
    name: "Performance Laptop",
    category: "Computing",
    price: "$899.99",
    description: "Power meets portability.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",
    search: "performance laptop",
    affiliateUrl: ""
  },
  {
    name: "Modern Smartphone",
    category: "Phones",
    price: "$699.99",
    description: "Discover mobile technology.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85",
    search: "smartphone",
    affiliateUrl: ""
  },
  {
    name: "Smart Watch",
    category: "Wearables",
    price: "$79.99",
    description: "Technology on your wrist.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    search: "smart watch",
    affiliateUrl: ""
  },
  {
    name: "Wireless Earbuds",
    category: "Audio",
    price: "$59.99",
    description: "Compact everyday audio.",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85",
    search: "wireless earbuds",
    affiliateUrl: ""
  },
  {
    name: "Gaming Controller",
    category: "Gaming",
    price: "$44.99",
    description: "Your next gaming companion.",
    image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=900&q=85",
    search: "gaming controller",
    affiliateUrl: ""
  },
  {
    name: "Ergonomic Gaming Chair",
    category: "Furniture",
    image: "./gadgethunt-gaming-chair.webp",
    price: "$129.99",
    description: "Comfort for your gaming space.",
    search: "ergonomic gaming chair",
    affiliateUrl: ""
  },
  {
    name: "USB-C Connectivity Hub",
    category: "Accessories",
    price: "$32.99",
    description: "Expand your connectivity.",
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=85",
    search: "USB C hub",
    affiliateUrl: ""
  }
];

const grid = document.getElementById("productGrid");
const search = document.getElementById("search");
const filters = document.getElementById("filters");

let activeCategory = "All";

function displayProducts() {
  const query = search.value.trim().toLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      (product.search || "").toLowerCase().includes(query);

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

    if (product.image) {
      const img = document.createElement("img");

      img.src = product.image;
      img.alt = product.name;
      img.loading = "lazy";

      img.onerror = () => {
        img.remove();

        const fallback = document.createElement("span");
        fallback.className = "image-fallback";
        fallback.textContent = "Image unavailable";

        art.appendChild(fallback);
      };

      art.appendChild(img);
    } else {
      const emoji = document.createElement("span");
      emoji.textContent = product.emoji;
      art.appendChild(emoji);
    }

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
      "https://www.amazon.in/s?k=" +
      encodeURIComponent(product.search);

    button.target = "_blank";
    button.rel = "noopener noreferrer sponsored";

    content.append(category, title, description, price, button);
    card.append(art, content);
    grid.appendChild(card);
  });
}

filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".filter").forEach(filter => {
    filter.classList.toggle("active", filter === button);
  });

  displayProducts();
});

search.addEventListener("input", displayProducts);

displayProducts();
