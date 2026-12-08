import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadStore() {
      try {
        setLoading(true); setError("");
        const [productResponse, categoryResponse] = await Promise.all([
          fetch("https://fakestoreapi.com/products"),
          fetch("https://fakestoreapi.com/products/categories")
        ]);
        if (!productResponse.ok || !categoryResponse.ok) throw new Error("Unable to load store data.");
        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();
        if (active) { setProducts(productData); setCategories(categoryData); }
      } catch (err) {
        if (active) setError("We couldn't load the products. Please check your internet connection and try again.");
      } finally { if (active) setLoading(false); }
    }
    loadStore();
    return () => { active = false; };
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    if (category !== "all") result = result.filter(p => p.category === category);
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <section>
      <div className="hero">
        <div><p className="eyebrow">EVERYDAY FINDS, MADE EASY</p><h1>Find something<br /><span>you’ll love.</span></h1><p className="hero-copy">Explore our collection of everyday essentials and discover your next favourite.</p></div>
        <div className="hero-art"><div className="hero-circle">S</div><span className="hero-tag">NEW<br />FINDS</span></div>
      </div>
      <div className="section-heading"><div><p className="eyebrow">THE COLLECTION</p><h2>Shop products</h2></div><span className="result-count">{visibleProducts.length} items</span></div>
      <div className="toolbar">
        <input aria-label="Search products" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." />
        <select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          {categories.map(item => <option key={item} value={item}>{item}</option>)}
        </select>
        <select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="default">Sort: Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option>
        </select>
      </div>
      {loading && <div className="status"><div className="spinner" />Loading products...</div>}
      {error && <div className="status error"><p>{error}</p><button className="button button-outline" onClick={() => window.location.reload()}>Try again</button></div>}
      {!loading && !error && visibleProducts.length === 0 && <div className="status">No products found. Try another search.</div>}
      {!loading && !error && <div className="product-grid">{visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}</div>}
    </section>
  );
}