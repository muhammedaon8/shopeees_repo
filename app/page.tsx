"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";

const products = [
  { id: 1, name: "Premium Headphones", category: "Electronics", price: 4999, oldPrice: 6500, icon: "🎧", color: "purple", rating: 4.8 },
  { id: 2, name: "Smart Watch Pro", category: "Electronics", price: 6999, oldPrice: 8500, icon: "⌚", color: "blue", rating: 4.9 },
  { id: 3, name: "Classic Sneakers", category: "Fashion", price: 3499, oldPrice: 4500, icon: "👟", color: "orange", rating: 4.7 },
  { id: 4, name: "Luxury Handbag", category: "Fashion", price: 5499, oldPrice: 7000, icon: "👜", color: "pink", rating: 4.8 },
  { id: 5, name: "Modern Camera", category: "Electronics", price: 12999, oldPrice: 15000, icon: "📷", color: "green", rating: 4.6 },
  { id: 6, name: "Skin Care Set", category: "Beauty", price: 2499, oldPrice: 3200, icon: "🧴", color: "pink", rating: 4.9 },
  { id: 7, name: "Travel Backpack", category: "Accessories", price: 2999, oldPrice: 3800, icon: "🎒", color: "blue", rating: 4.7 },
  { id: 8, name: "Wireless Speaker", category: "Electronics", price: 3999, oldPrice: 5000, icon: "🔊", color: "purple", rating: 4.8 },
];

const categories = ["All", "Electronics", "Fashion", "Beauty", "Accessories"];

export default function Home() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [message, setMessage] = useState("");
  const [purchased, setPurchased] = useState<number[]>([]);
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  useEffect(() => {
    fetch("/api/cart?userId=guest")
      .then((r) => r.json())
      .then((data: { cart: { productId: number; quantity: number }[] }) => {
        setPurchased((data.cart ?? []).map((i) => i.productId));
        setCartCount((data.cart ?? []).reduce((sum, i) => sum + i.quantity, 0));
      });
  }, []);

  const qtyFor = (id: number) => quantities[id] ?? 1;

  const setQty = (id: number, q: number) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, Math.min(10, q)) }));
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  async function addToCart(id: number) {
    if (purchased.includes(id)) {
      setMessage("This product is already sold!");
      setTimeout(() => setMessage(""), 2200);
      return;
    }
    const q = qtyFor(id);
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: "guest", productId: id, quantity: q }),
    });
    const data = await res.json();
    setCartCount((data.cart ?? []).reduce((sum: number, i: { quantity: number }) => sum + i.quantity, 0));
    setMessage(`${q} × added to your cart!`);
    setTimeout(() => setMessage(""), 2200);
  }

  return (
    <main>
      <div className="top-strip">
        <p>✨ Welcome to SHOPEEES — Your happiness, delivered!</p>
      </div>

      <header className="header">
        <a href="#" className="logo">
          SHOP<span>EEE</span>S.
        </a>

        <nav className="navigation">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </nav>

        <div className="header-actions">
          <a href="#products" className="search-icon" aria-label="Search products">⌕</a>
          <Link href="/cart" className="cart-button">
            🛒 <span>Cart ({cartCount})</span>
          </Link>
          <a href="/sign" className="cart-button">Sign In</a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">THE FUTURE OF ONLINE SHOPPING</span>
          <h1>
            Discover More.
            <br />
            <span>Shop Better.</span>
          </h1>
          <p>
            Find your favorite products, explore new styles and enjoy
            a smarter shopping experience with SHOPEEES.
          </p>
          <div className="hero-buttons">
            <a href="#products" className="primary-button">
              Explore Products →
            </a>
            <a href="#categories" className="secondary-button">
              View Categories
            </a>
          </div>
          <div className="hero-stats">
            <div><strong>500+</strong><small>Products</small></div>
            <div><strong>10K+</strong><small>Happy shoppers</small></div>
            <div><strong>24/7</strong><small>Online shopping</small></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle">
            <span className="hero-emoji">🛍️</span>
          </div>
          <div className="floating-card">
            <span>✨</span>
            <div><strong>Special Offers</strong><small>Discover your favorites</small></div>
          </div>
          <div className="floating-tag">SHOP SMARTER</div>
        </div>
      </section>

      <section className="benefits">
        <div><span>🚚</span><div><strong>Fast Delivery</strong><small>Delivery to your door</small></div></div>
        <div><span>🔒</span><div><strong>Secure Shopping</strong><small>Shop with confidence</small></div></div>
        <div><span>💬</span><div><strong>Customer Support</strong><small>We&apos;re here to help</small></div></div>
        <div><span>💎</span><div><strong>Quality Products</strong><small>Selected for you</small></div></div>
      </section>

      <section className="categories-section" id="categories">
        <div className="section-heading">
          <div><span className="eyebrow">EXPLORE OUR STORE</span><h2>Shop by Category</h2></div>
          <p>Find exactly what you are looking for.</p>
        </div>

        <div className="category-list">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => {
                setCategory(item);
                document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`category-chip ${category === item ? "active" : ""}`}
            >
              {item === "All" ? "✨" : item === "Electronics" ? "💻" : item === "Fashion" ? "👕" : item === "Beauty" ? "💄" : "🎒"}
              {" "}{item}
            </button>
          ))}
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <div><span className="eyebrow">OUR COLLECTION</span><h2>Featured Products</h2></div>
          <span className="product-count">{filteredProducts.length} products found</span>
        </div>

        <div className="search-box">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search your favorite products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {message && <div className="success-message">✓ {message}</div>}

        <div className="product-grid">
          {filteredProducts.map((product) => {
            const sold = purchased.includes(product.id);
            return (
              <article className={`product-card ${sold ? "sold" : ""}`} key={product.id}>
                <div className={`product-image ${product.color}`}>
                  <span className="product-label">POPULAR</span>
                  <span className="product-emoji">{product.icon}</span>
                  {sold && <span className="sold-badge">SOLD</span>}
                  <button
                    className="heart-button"
                    aria-label="Favorite product"
                    onClick={() => setMessage("You can add favorites in a future update!")}
                  >♡</button>
                </div>

                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <div className="rating">★ {product.rating} <span>(Customer rating)</span></div>
                  <div className="price-row">
                    <strong>Rs. {product.price.toLocaleString("en-PK")}</strong>
                    <del>Rs. {product.oldPrice.toLocaleString("en-PK")}</del>
                  </div>
                  <div className="qty-select">
                    <button onClick={() => setQty(product.id, qtyFor(product.id) - 1)} disabled={qtyFor(product.id) <= 1}>−</button>
                    <span className="qty-val">{qtyFor(product.id)}</span>
                    <button onClick={() => setQty(product.id, qtyFor(product.id) + 1)} disabled={qtyFor(product.id) >= 10}>+</button>
                  </div>
                  <button
                    className="add-button"
                    disabled={sold}
                    onClick={() => addToCart(product.id)}
                  >
                    {sold ? "Sold" : "+ Add to Cart"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="empty-state">
            <span>🔎</span>
            <h3>No products found</h3>
            <p>Try another search or select a different category.</p>
          </div>
        )}
      </section>

      <section className="promo-section" id="about">
        <div>
          <span className="eyebrow">A BETTER WAY TO SHOP</span>
          <h2>Your Style. Your Choice. Your SHOPEEES.</h2>
          <p>Discover products you love and enjoy shopping with ease.</p>
          <a href="#products" className="primary-button">Start Shopping →</a>
        </div>
        <div className="promo-icon">🎁</div>
      </section>

      <footer className="footer">
        <a href="#home" className="logo">SHOP<span>EEE</span>S.</a>
        <p>Making online shopping simple, stylish and enjoyable.</p>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </div>
        <small>© 2026 SHOPEEES. All rights reserved.</small>
      </footer>
    </main>
  );
}
