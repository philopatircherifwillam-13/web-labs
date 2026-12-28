import { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { CheckoutPage } from './pages/CheckoutPage';

function App() {
  const [cart, setCart] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Sync document title whenever cart changes
  useEffect(() => {
    document.title =
      totalItems > 0
        ? `TechStore (${totalItems}) - Lab 6`
        : 'TechStore - Lab 6';
  }, [totalItems]);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className={`app-root ${darkMode ? 'dark' : ''}`}>
      <Header
        cartCount={totalItems}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
      />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={<HomePage cart={cart} onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/checkout"
            element={
              <CheckoutPage
                cart={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
              />
            }
          />
          <Route
            path="*"
            element={
              <div className="not-found-card">
                <h2>404</h2>
                <p>The page you are looking for does not exist.</p>
                <Link to="/" className="primary-link-btn">
                  Back to Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
