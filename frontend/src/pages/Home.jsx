import { useEffect, useState } from 'react';
import axios from 'axios';
import '../Home.css';
import { useCart } from '../context/CartContext';

const Home = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart(); // ✅ get addToCart function

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div className="product-grid">
      {products.map(p => (
        <div key={p._id} className="product-card">
          <img src={p.image} alt={p.name} />
          <h2>{p.name}</h2>
          <p className="description">{p.description}</p>
          <p className="price">₹{p.price}</p>
          <button onClick={() => addToCart(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default Home;
