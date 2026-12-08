import { Link } from "react-router-dom";
export default function NotFound() {
  return <div className="empty-cart"><p className="eyebrow">404 ERROR</p><h1>Page not found</h1><p>The page you’re looking for doesn’t exist.</p><Link to="/" className="button button-dark">Go to products</Link></div>;
}