import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count } = useCart();
  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-mark">S</span> ShopEase</Link>
      <nav>
        <NavLink to="/" end>Products</NavLink>
        <NavLink to="/cart" className="cart-link">Cart <span className="cart-count">{count}</span></NavLink>
      </nav>
    </header>
  );
}