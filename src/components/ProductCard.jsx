import { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  // INITIAL QUANTITY = 0
  const [qty, setQty] = useState(0);

  // INCREASE QUANTITY
  const increaseQty = () => {
    if (qty >= 10) {
      alert('Maximum quantity allowed is 10 😢');
      return;
    }

    setQty(qty + 1);
  };

  // DECREASE QUANTITY
  const decreaseQty = () => {
    if (qty > 0) {
      setQty(qty - 1);
    }
  };

  // ADD TO CART
  const handleAddToCart = () => {
    // prevent adding 0 quantity
    if (qty === 0) {
      alert('Please select at least 1 item 🛍️');
      return;
    }

    addToCart(product, qty);

    // OPTIONAL RESET TO 0 AFTER ADDING
    setQty(0);
  };

  return (
    <div className="product">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <p>₹{product.price.toLocaleString()}</p>

      {/* QUANTITY CONTROLS */}
      <div className="qty-box">
        <button onClick={decreaseQty}>-</button>

        <span>{qty}</span>

        <button onClick={increaseQty}>+</button>
      </div>

      {/* ADD TO CART BUTTON */}
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
