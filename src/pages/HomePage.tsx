import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import HeroSwiper from '../components/HeroSwiper/HeroSwiper';
import Categories from '../components/Categories/Categories';
import ProductCard from '../components/ProductCard/ProductCard';
import { useProducts } from '../hooks/useProducts';
import type { CartItem, Product } from '../types';
import styles from './HomePage.module.css';

interface HomePageProps {
  onAddToCart: (product: Product) => void;
  onRemoveFromCart: (productId: number) => void;
  onToggleFavorite: (productId: number) => void;
  cart: CartItem[];
  favorites: number[];
}

const PAGE_SIZE = 8;

const sortOptions = [
  { value: 'default', label: '📋 Standart' },
  { value: 'price_asc', label: '💰 Arzondan qimmatga' },
  { value: 'price_desc', label: '💎 Qimmatdan arzonga' },
  { value: 'rating', label: '⭐ Eng yuqori reyting' },
];

const HomePage = ({ onAddToCart, onRemoveFromCart, onToggleFavorite, cart, favorites }: HomePageProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState('default');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const catParam = searchParams.get('cat');
  const selectedCategory = catParam ? Number(catParam) : undefined;

  const setSelectedCategory = (id?: number) => {
    setVisibleCount(PAGE_SIZE); // reset pagination on category change
    if (id === undefined) setSearchParams({});
    else setSearchParams({ cat: String(id) });
  };

  const { data: products = [], isLoading } = useProducts(selectedCategory);

  const sorted = [...products].sort((a, b) => {
    if (sort === 'price_asc') return a.price - b.price;
    if (sort === 'price_desc') return b.price - a.price;
    if (sort === 'rating') return b.rating - a.rating;
    return 0;
  });

  const visible = sorted.slice(0, visibleCount);
  const hasMore = visibleCount < sorted.length;

  return (
    <main className={styles.main}>
      <HeroSwiper onCategorySelect={setSelectedCategory} />

      <div className={styles.statsBar}>
        <div className={styles.statsInner}>
          <div className={styles.statItem}><span>🚚</span><span>Bepul yetkazish</span></div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}><span>🔄</span><span>30 kun qaytarish</span></div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}><span>🛡️</span><span>1 yil kafolat</span></div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}><span>💳</span><span>Bo'lib to'lash 0%</span></div>
        </div>
      </div>

      <div className={styles.container}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Kategoriyalar</h2>
          <Categories selectedId={selectedCategory} onSelect={setSelectedCategory} />
        </section>

        <section className={styles.section} id="products-section">
          <div className={styles.productsHeader}>
            <div>
              <h2 className={styles.sectionTitle}>
                {selectedCategory ? 'Mahsulotlar' : 'Barcha mahsulotlar'}
                {!isLoading && <span className={styles.count}>{sorted.length} ta</span>}
              </h2>
            </div>
            <div className={styles.controls}>
              <select className={styles.sortSelect} value={sort}
                onChange={e => { setSort(e.target.value); setVisibleCount(PAGE_SIZE); }}>
                {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              {selectedCategory && (
                <button className={styles.clearBtn} onClick={() => setSelectedCategory(undefined)}>
                  × Filtrni tozalash
                </button>
              )}
            </div>
          </div>

          <div className={styles.grid}>
            {isLoading
              ? Array.from({ length: PAGE_SIZE }).map((_, i) => (
                  <div key={i} className={styles.skeleton} style={{ animationDelay: `${i * 0.05}s` }} />
                ))
              : sorted.length === 0
              ? (
                <div className={styles.empty}>
                  <div className={styles.emptyIcon}>📦</div>
                  <p>Bu kategoriyada mahsulot topilmadi</p>
                  <button onClick={() => setSelectedCategory(undefined)} className={styles.emptyBtn}>
                    Hammasi ko'rish
                  </button>
                </div>
              )
              : visible.map((product, i) => (
                <div key={product.id} className={styles.cardWrap} style={{ animationDelay: `${i * 0.04}s` }}>
                  <ProductCard
                    product={product}
                    onAddToCart={onAddToCart}
                    onRemoveFromCart={onRemoveFromCart}
                    onToggleFavorite={onToggleFavorite}
                    cartItem={cart.find(ci => ci.product.id === product.id)}
                    isFavorite={favorites.includes(product.id)}
                  />
                </div>
              ))
            }
          </div>

          {/* Ko'proq ko'rish tugmasi */}
          {hasMore && !isLoading && (
            <div className={styles.loadMoreWrapper}>
              <button
                className={styles.loadMoreBtn}
                onClick={() => setVisibleCount(v => v + PAGE_SIZE)}
              >
                Ko'proq ko'rish ({sorted.length - visibleCount} ta qoldi)
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default HomePage;
