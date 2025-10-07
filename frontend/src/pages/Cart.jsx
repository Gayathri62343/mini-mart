import '../Cart.css';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems } = useCart();

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        cartItems.map((item, index) => (
          <div key={index} className="product-card">
            <img src={item.image} alt={item.name} />
            <h2>{item.name}</h2>
            <p className="price">₹{item.price}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;
