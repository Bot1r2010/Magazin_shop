import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCurrentUser, useLogout } from '../../hooks/useAuth';
import styles from './Header.module.css';

interface HeaderProps {
  cartCount: number;
  favCount: number;
  onClearCart: () => void;
}

const Header = ({ cartCount, favCount, onClearCart }: HeaderProps) => {
  const { data: user } = useCurrentUser();
  const logout = useLogout(onClearCart);
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const accessToken = localStorage.getItem('accessToken');

  const navLinks = [
    { to: '/', label: 'Bosh sahifa' },
    { to: '/?cat=1', label: 'Elektronika' },
    { to: '/?cat=2', label: 'Kiyim' },
    { to: '/?cat=3', label: 'Sport' },
  ];

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/' && !location.search;
    return location.pathname + location.search === to;
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>🛍️</span>
          <span className={styles.logoText}>MiniShop</span>
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          {navLinks.map(link => (
            <Link key={link.to} to={link.to}
              className={`${styles.navLink} ${isActive(link.to) ? styles.navActive : ''}`}
              onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input type="text" placeholder="Mahsulot qidirish..." className={styles.searchInput} />
        </div>

        <div className={styles.actions}>
          <button className={styles.iconBtn} onClick={() => navigate('/favorites')} aria-label="Sevimlilar">
            <span>🤍</span>
            {favCount > 0 && <span className={styles.badge}>{favCount}</span>}
          </button>

          <button className={styles.iconBtn}
            onClick={() => accessToken ? navigate('/cart') : navigate('/login')} aria-label="Savat">
            <span>🛒</span>
            {cartCount > 0 && <span className={`${styles.badge} ${styles.cartBadge}`}>{cartCount}</span>}
          </button>

          {user ? (
            <div className={styles.userMenu}>
              <div className={styles.userAvatar}>{user.name?.[0]?.toUpperCase() ?? '?'}</div>
              <div className={styles.userDropdown}>
                <div className={styles.dropdownHeader}>
                  <div className={styles.dropdownAvatar}>{user.name?.[0]?.toUpperCase()}</div>
                  <div>
                    <div className={styles.userName}>{user.name}</div>
                    <div className={styles.userEmail}>{user.email}</div>
                  </div>
                </div>
                <hr className={styles.dropdownDivider} />
                <button onClick={() => navigate('/favorites')} className={styles.dropdownItem}>🤍 Sevimlilar</button>
                <button onClick={() => navigate('/cart')} className={styles.dropdownItem}>🛒 Savat</button>
                <hr className={styles.dropdownDivider} />
                <button onClick={logout} className={`${styles.dropdownItem} ${styles.logoutItem}`}>🚪 Chiqish</button>
              </div>
            </div>
          ) : (
            <Link to="/login" className={styles.loginBtn}>Kirish</Link>
          )}

          <button className={styles.burgerBtn} onClick={() => setMenuOpen(!menuOpen)}>
            <span className={menuOpen ? styles.burgerX : ''} />
            <span className={menuOpen ? styles.burgerHide : ''} />
            <span className={menuOpen ? styles.burgerX2 : ''} />
          </button>
        </div>
      </div>
      {menuOpen && <div className={styles.mobileOverlay} onClick={() => setMenuOpen(false)} />}
    </header>
  );
};

export default Header;
