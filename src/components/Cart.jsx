import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import emailjs from '@emailjs/browser';

function Cart({ onClose }) {
  const { cart, removeFromCart, updateQty, clearCart } =
    useContext(CartContext);

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ✅ CHECKOUT FUNCTION
  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert('Your cart is empty 😢');
      return;
    }

    // PRODUCTS LIST
    const orderDetails = cart
      .map((item) => `${item.name} × ${item.quantity}`)
      .join('\n');

    // EMAIL DATA
    const templateParams = {
      message: orderDetails,
      total: `₹${totalAmount.toLocaleString()}`,
      email: 'pearlandpetalorders@gmail.com',
    };

    try {
      // SEND EMAIL
      await emailjs.send(
        'service_iqg17kh',
        'template_octmz63',
        templateParams,
        'pvvAR2WdaWW7SVbkf'
      );

      alert(
        `🎉 Order Placed Successfully!\nTotal Paid: ₹${totalAmount.toLocaleString()}`
      );

      clearCart();

      onClose();
    } catch (error) {
      console.log(error);

      alert('❌ Failed to send email');
    }
  };

  return (
    <div className="cart-overlay">
      <div className="cart-panel">
        {/* HEADER */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '15px',
          }}
        >
          <h2>🛒 Your Cart</h2>

          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              fontSize: '20px',
              cursor: 'pointer',
              color: '#ff2e7a',
              fontWeight: 'bold',
            }}
          >
            ✖
          </button>
        </div>

        {/* EMPTY CART */}
        {cart.length === 0 ? (
          <>
            <p>Your cart is empty 😢</p>

            <button
              onClick={onClose}
              style={{
                marginTop: '15px',
                padding: '10px',
                width: '100%',
                border: 'none',
                borderRadius: '10px',
                background: '#ff4d8d',
                color: 'white',
                cursor: 'pointer',
              }}
            >
              Continue Shopping
            </button>
          </>
        ) : (
          <>
            {/* ITEMS */}
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />

                <div>
                  <h4>{item.name}</h4>

                  <p>₹{item.price.toLocaleString()}</p>

                  <div className="qty-controls">
                    <button
                      onClick={() => updateQty(item.id, item.quantity - 1)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQty(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <button onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <hr />

            {/* TOTAL */}
            <h3>Total: ₹{totalAmount.toLocaleString()}</h3>

            {/* ACTION BUTTONS */}
            <button onClick={clearCart} className="clear-btn">
              Clear Cart
            </button>

            <button onClick={handleCheckout} className="checkout-btn">
              Checkout
            </button>

            {/* CLOSE */}
            <button
              onClick={onClose}
              style={{
                marginTop: '10px',
                width: '100%',
                padding: '10px',
                borderRadius: '10px',
                border: '1px solid #ff4d8d',
                background: 'white',
                color: '#ff4d8d',
                cursor: 'pointer',
              }}
            >
              ← Back to Shopping
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
