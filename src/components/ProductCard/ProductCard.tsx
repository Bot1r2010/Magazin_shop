import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CartItem, Product } from '../../types';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onRemoveFromCart: (productId: number) => void;
  onToggleFavorite: (productId: number) => void;
  cartItem?: CartItem;
  isFavorite?: boolean;
}

const ProductCard = ({ product, onAddToCart, onRemoveFromCart, onToggleFavorite, cartItem, isFavorite }: ProductCardProps) => {
  const navigate = useNavigate();
  const [addedAnim, setAddedAnim] = useState(false);
  const inCart = cartItem?.qty ?? 0;

  const formatPrice = (p: number) => p.toLocaleString('uz-UZ') + " so'm";

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 600);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRemoveFromCart(product.id);
  };

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(product.id);
  };

  const stars = Array.from({ length: 5 }).map((_, i) => (
    <span key={i} className={i < Math.floor(product.rating) ? styles.starOn : styles.starOff}>★</span>
  ));

  return (
    <div className={styles.card} onClick={() => navigate(`/product/${product.id}`)}>
      <div className={styles.imageWrapper}>
        <img
          src={product.image} alt={product.title} className={styles.img} loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              `https://placehold.co/400x400/EEF2FF/4F46E5?text=${encodeURIComponent(product.title.slice(0, 8))}`;
          }}
        />
        {/* Sevimlilar tugmasi */}
        <button
          className={`${styles.favBtn} ${isFavorite ? styles.favActive : ''}`}
          onClick={handleFav}
          aria-label="Sevimli"
        >
          <span className={styles.heart}>{isFavorite ? '❤️' : '🤍'}</span>
        </button>
        <div className={styles.ratingBadge}>⭐ {product.rating}</div>
        {product.stock && product.stock <= 10 && (
          <div className={styles.stockBadge}>Kam qoldi</div>
        )}
      </div>

      <div className={styles.body}>
        {product.brand && <span className={styles.brand}>{product.brand}</span>}
        <h3 className={styles.title}>{product.title}</h3>
        <div className={styles.stars}>{stars}</div>
        <div className={styles.footer}>
          <div className={styles.prices}>
            <div className={styles.price}>{formatPrice(product.price)}</div>
            <div className={styles.oldPrice}>{formatPrice(Math.round(product.price * 1.2))}</div>
          </div>

          {inCart > 0 ? (
            <div className={styles.qtyControl} onClick={e => e.stopPropagation()}>
              <button className={styles.qtyBtn} onClick={handleRemove}>−</button>
              <span className={styles.qtyNum}>{inCart}</span>
              <button className={`${styles.qtyBtn} ${addedAnim ? styles.qtyAdded : ''}`} onClick={handleAdd}>+</button>
            </div>
          ) : (
            <button className={`${styles.addBtn} ${addedAnim ? styles.addedAnim : ''}`} onClick={handleAdd}>
              🛒
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
