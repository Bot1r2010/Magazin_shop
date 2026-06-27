import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './CartPage.module.css';
import type { CartItem, Product } from '../types';

interface CartPageProps {
  cart: CartItem[];
  onAdd: (product: Product) => void;
  onRemove: (productId: number) => void;
  onDelete: (productId: number) => void;
}

const CartPage = ({ cart, onAdd, onRemove, onDelete }: CartPageProps) => {
  const [orderSent, setOrderSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', comment: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const formatPrice = (p: number) => p.toLocaleString('uz-UZ') + " so'm";
  const itemCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Ism kiritish shart';
    if (!form.phone.trim() || form.phone.length < 9) e.phone = 'Telefon raqamini kiriting';
    if (!form.address.trim()) e.address = 'Manzil kiritish shart';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const sendToTelegram = () => {
    if (!validate()) return;

    const productLines = cart.map(i =>
      `• ${i.product.title} × ${i.qty} = ${formatPrice(i.product.price * i.qty)}`
    ).join('\n');

    const text = [
      '🛍 *Yangi buyurtma!*',
      '',
      `👤 Ism: ${form.name}`,
      `📞 Telefon: ${form.phone}`,
      `📍 Manzil: ${form.address}`,
      form.comment ? `💬 Izoh: ${form.comment}` : '',
      '',
      '🛒 *Mahsulotlar:*',
      productLines,
      '',
      `💰 *Jami: ${formatPrice(subtotal)}*`,
      `📦 Yetkazib berish: Bepul`,
    ].filter(Boolean).join('\n');

    // YOUR_TELEGRAM_USERNAME — bu yerga o'zingizning telegram username ni yozing
    const tgUsername = 'YOUR_TELEGRAM_USERNAME';
    const encoded = encodeURIComponent(text);
    window.open(`https://t.me/${tgUsername}?text=${encoded}`, '_blank');
    setOrderSent(true);
  };

  if (cart.length === 0 && !orderSent) {
    return (
      <div className={styles.emptyPage}>
        <div className={styles.emptyIcon}>🛒</div>
        <h2>Savat bo'sh</h2>
        <p>Hali hech narsa qo'shilmagan</p>
        <Link to="/" className={styles.shopLink}>Xarid qilish →</Link>
      </div>
    );
  }

  if (orderSent) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successAnim}>✅</div>
        <h2>Buyurtma yuborildi!</h2>
        <p>Telegram orqali siz bilan bog'lanamiz</p>
        <Link to="/" className={styles.shopLink}>Davom ettirish →</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>🛒 Savat <span>{cart.length} xil, {itemCount} ta</span></h1>

        <div className={styles.layout}>
          {/* Mahsulotlar */}
          <div className={styles.itemsList}>
            {cart.map(({ product, qty }) => (
              <div key={product.id} className={styles.item}>
                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.title} className={styles.itemImg}
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/90x90/EEF2FF/4F46E5?text=img`; }} />
                </Link>
                <div className={styles.itemBody}>
                  <div className={styles.itemHeader}>
                    {product.brand && <span className={styles.itemBrand}>{product.brand}</span>}
                    <Link to={`/product/${product.id}`} className={styles.itemTitleLink}>
                      <h3 className={styles.itemTitle}>{product.title}</h3>
                    </Link>
                    <div className={styles.itemRating}>
                      {Array.from({length: Math.round(product.rating)}).map((_,i) => <span key={i}>⭐</span>)} {product.rating}
                    </div>
                  </div>
                  <div className={styles.itemFooter}>
                    <div className={styles.qtyControl}>
                      <button onClick={() => onRemove(product.id)}>−</button>
                      <span>{qty}</span>
                      <button onClick={() => onAdd(product)}>+</button>
                    </div>
                    <div className={styles.itemPrices}>
                      <span className={styles.itemPrice}>{formatPrice(product.price * qty)}</span>
                      {qty > 1 && <span className={styles.itemUnit}>{formatPrice(product.price)} / ta</span>}
                    </div>
                    <button className={styles.deleteBtn} onClick={() => onDelete(product.id)}>🗑️</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* O'ng: forma + jami */}
          <div className={styles.rightCol}>
            {/* Buyurtma formasi */}
            <div className={styles.orderForm}>
              <h3 className={styles.formTitle}>📋 Buyurtma ma'lumotlari</h3>

              <div className={styles.formField}>
                <label>Ismingiz *</label>
                <input placeholder="Ali Valiyev" value={form.name}
                  onChange={e => setForm(f => ({...f, name: e.target.value}))}
                  className={errors.name ? styles.inputError : ''} />
                {errors.name && <span className={styles.errMsg}>{errors.name}</span>}
              </div>

              <div className={styles.formField}>
                <label>Telefon *</label>
                <input placeholder="+998 90 123 45 67" value={form.phone}
                  onChange={e => setForm(f => ({...f, phone: e.target.value}))}
                  className={errors.phone ? styles.inputError : ''} />
                {errors.phone && <span className={styles.errMsg}>{errors.phone}</span>}
              </div>

              <div className={styles.formField}>
                <label>Manzil *</label>
                <input placeholder="Toshkent, Chilonzor 5-uy" value={form.address}
                  onChange={e => setForm(f => ({...f, address: e.target.value}))}
                  className={errors.address ? styles.inputError : ''} />
                {errors.address && <span className={styles.errMsg}>{errors.address}</span>}
              </div>

              <div className={styles.formField}>
                <label>Izoh (ixtiyoriy)</label>
                <textarea placeholder="Qo'shimcha ma'lumot..." rows={2} value={form.comment}
                  onChange={e => setForm(f => ({...f, comment: e.target.value}))} />
              </div>
            </div>

            {/* Xulosa */}
            <div className={styles.summary}>
              <h3 className={styles.summaryTitle}>Buyurtma xulosasi</h3>
              <div className={styles.summaryRows}>
                <div className={styles.summaryRow}>
                  <span>{cart.length} xil tovar ({itemCount} ta)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Yetkazib berish</span>
                  <span className={styles.free}>Bepul 🎉</span>
                </div>
              </div>
              <div className={styles.summaryTotal}>
                <span>Jami</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <button className={styles.tgBtn} onClick={sendToTelegram}>
                <span>✈️</span>
                <span>Telegram orqali buyurtma berish</span>
              </button>

              <Link to="/" className={styles.continueLink}>← Xaridni davom ettirish</Link>

              <div className={styles.secureInfo}>
                <span>🔒 Xavfsiz</span><span>·</span><span>30 kun qaytarish</span><span>·</span><span>Kafolat</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
