import { Routes, Route } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import CartPage from '../pages/CartPage';
import FavoritesPage from '../pages/FavoritesPage';
import ProductDetailPage from '../pages/ProductDetailPage';
import ProtectedRoute from '../components/ProtectedRoute';
import type { CartItem, Product } from '../types';

interface AppRouterProps {
  cart: CartItem[];
  uniqueItemCount: number;
  favorites: number[];
  favCount: number;
  onAddToCart: (product: Product) => void;
  onRemoveFromCart: (productId: number) => void;
  onDeleteFromCart: (productId: number) => void;
  onClearCart: () => void;
  onToggleFavorite: (productId: number) => void;
}

const AppRouter = ({
  cart, uniqueItemCount, favorites, favCount,
  onAddToCart, onRemoveFromCart, onDeleteFromCart, onClearCart, onToggleFavorite
}: AppRouterProps) => {
  return (
    <>
      <Header cartCount={uniqueItemCount} favCount={favCount} onClearCart={onClearCart} />
      <Routes>
        <Route path="/" element={
          <HomePage cart={cart} favorites={favorites}
            onAddToCart={onAddToCart} onRemoveFromCart={onRemoveFromCart} onToggleFavorite={onToggleFavorite} />
        } />
        <Route path="/product/:id" element={
          <ProductDetailPage cart={cart} favorites={favorites}
            onAddToCart={onAddToCart} onRemoveFromCart={onRemoveFromCart} onToggleFavorite={onToggleFavorite} />
        } />
        <Route path="/favorites" element={
          <FavoritesPage favorites={favorites} cart={cart}
            onAddToCart={onAddToCart} onRemoveFromCart={onRemoveFromCart} onToggleFavorite={onToggleFavorite} />
        } />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/cart" element={
          <ProtectedRoute>
            <CartPage cart={cart} onAdd={onAddToCart} onRemove={onRemoveFromCart} onDelete={onDeleteFromCart} />
          </ProtectedRoute>
        } />
      </Routes>
      <Footer />
    </>
  );
};

export default AppRouter;
