import { useLocation } from 'react-router-dom';

const pageTitles: Record<string, string> = {
  '/': 'ألوان وطني',
  '/art-festival': 'مهرجان الألوان',
  '/petroglyphs': 'النقوش الصخرية',
  '/pattern-designer': 'ارسم وابتكر',
  '/sculpture-studio': 'استوديو النحت',
  '/art-time-machine': 'آلة الزمن',
  '/interactive-map': 'استكشف المعالم',
  '/young-artist-adventure': 'أنجز وتفوق',
};

const MobileAppHeader: React.FC = () => {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'ألوان وطني';

  return (
    <header className="mobile-app-header">
      <span className="mobile-app-header-icon" style={{ fontSize: '20px' }}>🇸🇦</span>
      <h1 className="mobile-app-header-title title-font">{title}</h1>
    </header>
  );
};

export default MobileAppHeader;
