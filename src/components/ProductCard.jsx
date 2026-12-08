import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-info">
        <p className="category-label">{product.category}</p>
        <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
        <div className="product-meta">
          <strong>${product.price.toFixed(2)}</strong>
          <span>★ {product.rating?.rate ?? "—"} <small>({product.rating?.count ?? 0})</small></span>
        </div>
        <button className="button button-dark full-button" onClick={() => addToCart(product)}>Add to cart</button>
      </div>
    </article>
  );
}