import { useEffect, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { ProductIcon } from '../components/ProductIcon';
import './HomePage.css';

const CATEGORIES = ['All', 'Audio', 'Peripherals', 'Accessories'];

export function HomePage({ cart, onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Simulate async data loading once on mount using useEffect
  useEffect(() => {
    const timer = setTimeout(() => {
      setProducts(PRODUCTS);
      setLoading(false);
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((item) => item.category === selectedCategory);

  const getQtyInCart = (id) => {
    const found = cart.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  return (
    <section>
      <div className="home-banner">
        <div>
          <h1>Featured Tech Gear</h1>
          <p>Built with Vite, React Hooks (useState &amp; useEffect), and React Router.</p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading products...</div>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => {
            const qty = getQtyInCart(product.id);
            return (
              <article key={product.id} className="product-card">
                <div>
                  <div
                    className="product-visual"
                    style={{ backgroundColor: `${product.color}18` }}
                  >
                    <ProductIcon type={product.icon} color={product.color} />
                  </div>
                  <div className="product-meta">
                    <span className="category-tag">{product.category}</span>
                    <span className="rating-tag">⭐ {product.rating}</span>
                  </div>
                  <h2>{product.name}</h2>
                  <p className="product-desc">{product.description}</p>
                </div>

                <div className="product-footer">
                  <span className="product-price">${product.price.toFixed(2)}</span>
                  <button
                    type="button"
                    className={`add-cart-btn ${qty > 0 ? 'in-cart' : ''}`}
                    onClick={() => onAddToCart(product)}
                  >
                    {qty > 0 ? `Add More (${qty})` : 'Add to Cart'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
