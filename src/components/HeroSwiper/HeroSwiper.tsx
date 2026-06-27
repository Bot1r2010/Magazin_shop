import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useBanners } from '../../hooks/useBanners';
import styles from './HeroSwiper.module.css';

interface HeroSwiperProps {
  onCategorySelect: (id?: number) => void;
}

// Har bir banner uchun ranglar va kategoriya
const bannerMeta = [
  { gradient: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', categoryId: 1, label: 'Elektronika' },
  { gradient: 'linear-gradient(135deg,#1a0533,#6D28D9,#4F46E5)', categoryId: 2, label: 'Kiyim' },
  { gradient: 'linear-gradient(135deg,#0a2e1a,#065F46,#059669)', categoryId: 3, label: 'Sport' },
];

const HeroSwiper = ({ onCategorySelect }: HeroSwiperProps) => {
  const { data: banners } = useBanners();
  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4500,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    speed: 800,
    arrows: false,
    pauseOnHover: true,
  };

  const handleShop = (categoryId: number) => {
    onCategorySelect(categoryId);
    // scroll mahsulotlarga
    setTimeout(() => {
      document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleMore = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={styles.wrapper}>
      <Slider {...settings}>
        {banners?.map((banner, idx) => {
          const meta = bannerMeta[idx % bannerMeta.length];
          return (
            <div key={banner.id}>
              <div className={styles.slide}>
                {/* Gradient fon */}
                <div className={styles.gradientBg} style={{ background: meta.gradient }} />
                {/* Rasm */}
                <img
                  src={banner.image} alt={banner.title} className={styles.bgImg}
                  onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0'; }}
                />
                {/* Grid overlay */}
                <div className={styles.gridOverlay} />
                <div className={styles.overlay} />

                <div className={styles.content}>
                  <div className={styles.topBadge}>
                    <span className={styles.dot} />
                    <span>MiniShop 2025</span>
                  </div>
                  <h1 className={styles.title}>{banner.title}</h1>
                  <p className={styles.subtitle}>{banner.subtitle}</p>

                  <div className={styles.ctaRow}>
                    <button
                      className={styles.btnPrimary}
                      onClick={() => handleShop(meta.categoryId)}
                    >
                      <span>{banner.ctaText}</span>
                      <span className={styles.arrow}>→</span>
                    </button>
                    <button className={styles.btnSecondary} onClick={handleMore}>
                      Batafsil
                    </button>
                  </div>

                  <div className={styles.stats}>
                    <div className={styles.stat}><strong>24+</strong><span>Tovar</span></div>
                    <div className={styles.statLine} />
                    <div className={styles.stat}><strong>100%</strong><span>Sifat</span></div>
                    <div className={styles.statLine} />
                    <div className={styles.stat}><strong>1 kun</strong><span>Yetkazish</span></div>
                  </div>
                </div>

                {/* Floaty elements */}
                <div className={styles.floatCard1}>
                  <span>🔥</span>
                  <div><strong>Eng yaxshi narx</strong><br /><small>Kafolatlangan</small></div>
                </div>
                <div className={styles.floatCard2}>
                  <span>⚡</span>
                  <div><strong>Tez yetkazish</strong><br /><small>1-2 kun ichida</small></div>
                </div>
              </div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
};

export default HeroSwiper;
