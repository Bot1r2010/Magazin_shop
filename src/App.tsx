import { useEffect, useState, useCallback } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AppRouter from './router';
import type { CartItem, Product } from './types';
import { MOCK_PRODUCTS } from './api/mockData';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 5 * 60 * 1000 } },
});

const VALID_IDS = new Set(MOCK_PRODUCTS.map(p => p.id));

function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('cart') || '[]') as CartItem[];
      // Faqat mavjud mahsulotlarni saqlash
      return saved.filter(i => VALID_IDS.has(i.product.id));
    } catch { return []; }
  });

  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('favorites') || '[]') as number[];
      // Faqat mavjud mahsulot IDlarini saqlash
      return saved.filter(id => VALID_IDS.has(id));
    } catch { return []; }
  });

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('favorites', JSON.stringify(favorites)); }, [favorites]);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) return prev.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { product, qty: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === productId);
      if (!existing) return prev;
      if (existing.qty === 1) return prev.filter(i => i.product.id !== productId);
      return prev.map(i => i.product.id === productId ? { ...i, qty: i.qty - 1 } : i);
    });
  }, []);

  const deleteFromCart = useCallback((productId: number) => {
    setCart(prev => prev.filter(i => i.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    localStorage.removeItem('cart');
  }, []);

  const toggleFavorite = useCallback((productId: number) => {
    setFavorites(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  }, []);

  // Badge: nechta xil tovar (2 ta krossovka + 1 telefon = 2)
  const uniqueItemCount = cart.length;
  // Sevimlilar badge: faqat haqiqiy mavjud mahsulotlar
  const validFavCount = favorites.filter(id => VALID_IDS.has(id)).length;

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRouter
          cart={cart}
          uniqueItemCount={uniqueItemCount}
          favorites={favorites}
          favCount={validFavCount}
          onAddToCart={addToCart}
          onRemoveFromCart={removeFromCart}
          onDeleteFromCart={deleteFromCart}
          onClearCart={clearCart}
          onToggleFavorite={toggleFavorite}
        />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
