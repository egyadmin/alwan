import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Map, Palette, Image as ImageIcon, User } from 'lucide-react';

const navItems = [
  { name: 'الرئيسية', path: '/', icon: Home },
  { name: 'استكشف', path: '/interactive-map', icon: Map },
  { name: 'ارسم', path: '/pattern-designer', icon: Palette },
  { name: 'المعرض', path: '/art-festival', icon: ImageIcon },
  { name: 'ملفي', path: '/young-artist-adventure', icon: User }, // Using young-artist-adventure as profile for now
];

const MobileBottomNav: React.FC = () => {
  const location = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 w-16 ${
                isActive ? 'text-primary-600' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <div
                className={`relative flex items-center justify-center mb-1 transition-transform duration-300 ${
                  isActive ? '-translate-y-1' : ''
                }`}
              >
                <item.icon
                  className={`w-6 h-6 transition-colors duration-300 ${
                    isActive ? 'text-primary-600 font-bold' : 'text-gray-400'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </div>
              <span
                className={`text-[10px] font-bold transition-all duration-300 title-font ${
                  isActive ? 'text-primary-600 opacity-100' : 'opacity-70'
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileBottomNav;
