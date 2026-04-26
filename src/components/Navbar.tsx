import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Palette, Map, Brush, Hammer, Clock, Compass, Star } from 'lucide-react';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { name: 'الرئيسية', path: '/', icon: <Star className="w-5 h-5" /> },
  { name: 'مهرجان الألوان', path: '/art-festival', icon: <Palette className="w-5 h-5" /> },
  { name: 'النقوش الصخرية', path: '/petroglyphs', icon: <Brush className="w-5 h-5" /> },
  { name: 'مصمم الأنماط', path: '/pattern-designer', icon: <Compass className="w-5 h-5" /> },
  { name: 'استوديو النحت', path: '/sculpture-studio', icon: <Hammer className="w-5 h-5" /> },
  { name: 'آلة الزمن الفنية', path: '/art-time-machine', icon: <Clock className="w-5 h-5" /> },
  { name: 'الخريطة التفاعلية', path: '/interactive-map', icon: <Map className="w-5 h-5" /> },
  { name: 'مغامرة الفنان الصغير', path: '/young-artist-adventure', icon: <Star className="w-5 h-5" /> },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="desktop-navbar bg-gradient-to-r from-amber-600 to-orange-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 rtl:space-x-reverse">
              <Palette className="w-8 h-8 text-white" />
              <span className="text-white text-xl font-bold">التراث الفني السعودي</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4 rtl:space-x-reverse">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 rtl:space-x-reverse px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-white text-amber-600'
                    : 'text-white hover:bg-amber-500'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-amber-200 focus:outline-none focus:text-amber-200"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-amber-700">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-2 rtl:space-x-reverse px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-white text-amber-600'
                    : 'text-white hover:bg-amber-600'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;