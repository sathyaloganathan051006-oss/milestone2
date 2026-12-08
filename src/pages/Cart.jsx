import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, total, increase, decrease, remove } = useCart();
  if (cart.length === 0) return <div className="empty-cart"><div className="empty-icon">♡</div><p className="eyebrow">YOUR BAG</p><h1>Your cart is empty</h1><p>Looks like you haven’t added anything yet.</p><Link to="/" className="button button-dark">Continue shopping</Link></div>;

  return (
    <section className="cart-page">
      <p className="eyebrow">YOUR BAG</p><h1>Shopping cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <article className="cart-item" key={item.id}>
              <Link to={`/product/${item.id}`} className="cart-thumb"><img src={item.image} alt={item.title} /></Link>
              <div className="cart-item-info"><Link to={`/product/${item.id}`} className="product-title">{item.title}</Link><p>${item.price.toFixed(2)} each</p>
                <div className="quantity"><button aria-label="Decrease quantity" onClick={() => decrease(item.id)}>−</button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={() => increase(item.id)}>+</button></div>
              </div>
              <div className="cart-item-end"><strong>${(item.price * item.quantity).toFixed(2)}</strong><button className="remove-button" onClick={() => remove(item.id)}>Remove</button></div>
            </article>
          ))}
        </div>
        <aside className="summary-card"><h2>Order summary</h2><div className="summary-row"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div><div className="summary-row"><span>Shipping</span><span>Free</span></div><div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div><button className="button button-dark full-button" onClick={() => alert("Demo project: checkout is not connected.")}>Proceed to checkout</button><Link to="/" className="continue-link">← Continue shopping</Link></aside>
      </div>
    </section>
  );
}