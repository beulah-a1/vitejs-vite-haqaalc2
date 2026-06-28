import { useState } from 'react';

import Navbar from '../components/Navbar';
import ProductGrid from '../components/ProductGrid';
import Cart from '../components/Cart';

import { products } from '../data/products';

function Home() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const [showCart, setShowCart] = useState(false);

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'all'
        ? true
        : product.category.toLowerCase() === category.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* NAVBAR */}
      <Navbar
        setSearch={setSearch}
        setCategory={setCategory}
        onCartToggle={() => setShowCart(true)}
      />

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-left">
          <p className="hero-subtitle">Discover</p>

          <h1>
            Pearl & Petal
            <br />
            Luxury Collections
          </h1>

          <p className="hero-text">Premium fashion for every style ✨</p>

          <button className="hero-btn">SHOP NOW →</button>
        </div>

        <div className="hero-right">
          <img
            src="https://res.cloudinary.com/dupxpuexi/image/upload/v1778403621/1ef10267-8d71-4b1b-80b4-6aa901395723_avrsnu.png"
            alt="Luxury Fashion"
          />
        </div>
      </section>

      {/* FEATURED PRODUCTS TITLE */}
      <div className="featured-title">
        <h2>Featured Products</h2>
      </div>

      {/* PRODUCTS */}
      <ProductGrid products={filteredProducts} />

      {/* CART */}
      {showCart && <Cart onClose={() => setShowCart(false)} />}
    </>
  );
}

export default Home;
