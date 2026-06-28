import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Navbar({ setSearch, setCategory, onCartToggle }) {
  const { cart } = useContext(CartContext);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header>
      <h1> PEARL & PETAL </h1>

      {/* Search */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search for products..."
          onChange={(e) => setSearch(e.target.value)}
        />
        <button>Search</button>
      </div>

      {/* Category */}
      <div className="category-dropdown">
        <div onClick={() => setCategory('all')}>All</div>
        <div onClick={() => setCategory('bags')}>Bags</div>
        <div onClick={() => setCategory('beauty')}>Beauty</div>
        <div onClick={() => setCategory('footwear')}>Footwear</div>
        <div onClick={() => setCategory('accessories')}>Accessories</div>
        <div onClick={() => setCategory('clothes')}>Clothes</div>
        <div onClick={() => setCategory('Bellavita')}>Bellavita</div>
      </div>

      {/* Buttons */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
          marginTop: '10px',
        }}
      >
        <button className="buy-now-header-btn">⚡ Buy Now</button>

        <button className="cart-btn" onClick={onCartToggle}>
          🛒 Cart ({cartCount})
        </button>
      </div>
    </header>
  );
}

export default Navbar;
