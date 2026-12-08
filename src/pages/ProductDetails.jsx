import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true); setError(""); setProduct(null);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(response => { if (!response.ok) throw new Error("Product not found"); return response.json(); })
      .then(data => { if (active) setProduct(data); })
      .catch(() => { if (active) setError("Sorry, this product could not be found."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading) return <div className="status"><div className="spinner" />Loading product...</div>;
  if (error || !product) return <div className="status error">{error || "Product not found."}<p><Link to="/" className="text-link">Back to products</Link></p></div>;

  return (
    <section>
      <Link to="/" className="back-link">← Back to products</Link>
      <div className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.title} /></div>
        <div className="detail-content">
          <p className="eyebrow">{product.category}</p><h1>{product.title}</h1>
          <div className="detail-rating">★ {product.rating?.rate} <span>({product.rating?.count} reviews)</span></div>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-description">{product.description}</p>
          <button className="button button-dark" onClick={() => addToCart(product)}>Add to cart</button>
          <p className="shipping-note">✓ Secure checkout · Easy returns</p>
        </div>
      </div>
    </section>
  );
}