import { useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../api/mockData';
import ProductCard from '../components/ProductCard/ProductCard';
import type { CartItem, Product } from '../types';
import styles from './FavoritesPage.module.css';

interface FavoritesPageProps {
  favorites: number[];
  cart: CartItem[];
  onAddToCart: (product: Product) => void;
  onRemoveFromCart: (productId: number) => void;
  onToggleFavorite: (productId: number) => void;
}

const FavoritesPage = ({ favorites, cart, onAddToCart, onRemoveFromCart, onToggleFavorite }: FavoritesPageProps) => {
  const navigate = useNavigate();
  const favProducts = MOCK_PRODUCTS.filter(p => favorites.includes(p.id));

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>❤️ Sevimlilar <span>{favProducts.length} ta</span></h1>
        </div>

        {favProducts.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyHeart}>🤍</div>
            <h2>Hali sevimli tovar yo'q</h2>
            <p>Mahsulot kartasidagi ❤️ tugmasini bosing</p>
            <button className={styles.shopBtn} onClick={() => navigate('/')}>
              Xarid qilish →
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {favProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onRemoveFromCart={onRemoveFromCart}
                onToggleFavorite={onToggleFavorite}
                cartItem={cart.find(i => i.product.id === product.id)}
                isFavorite={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
