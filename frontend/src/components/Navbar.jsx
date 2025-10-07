import { Link } from 'react-router-dom';
import './Navbar.css'; 

const Navbar = () => (
  <nav>
    <div className="brand">MiniMart</div>
    <div className="nav-links">
      <Link to="/">Home</Link>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
      <Link to="/cart">Cart</Link>
    </div>
  </nav>
);

export default Navbar;