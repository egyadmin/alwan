import React from 'react';
import { motion } from 'framer-motion';
import { 
  SquarePen, Hammer, Brush, Eraser, 
  Palette as PaletteIcon, ZoomIn, ZoomOut, RotateCw,
  Save, Share, Download, Undo, Redo,
  Layers, Move, Eye, EyeOff
} from 'lucide-react';
import { HexColorPicker } from 'react-colorful';

interface Tool {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  category: 'carve' | 'paint' | 'effect';
}

const tools: Tool[] = [
  {
    id: 'chisel',
    name: 'إزميل النقش',
    icon: <SquarePen className="w-6 h-6" />,
    description: 'لنحت النقوش الصخرية بدقة',
    category: 'carve'
  },
  {
    id: 'hammer',
    name: 'مطرقة النقش',
    icon: <Hammer className="w-6 h-6" />,
    description: 'لنقش الأشكال الكبيرة',
    category: 'carve'
  },
  {
    id: 'brush',
    name: 'فرشاة التلوين',
    icon: <Brush className="w-6 h-6" />,
    description: 'لإضافة الألوان الطبيعية',
    category: 'paint'
  },
  {
    id: 'eraser',
    name: 'ممحاة',
    icon: <Eraser className="w-6 h-6" />,
    description: 'لمسح أجزاء من النقش',
    category: 'effect'
  }
];

interface PetroglyphToolsProps {
  selectedTool: string;
  onSelectTool: (toolId: string) => void;
  color: string;
  onColorChange: (color: string) => void;
  brushSize: number;
  onBrushSizeChange: (size: number) => void;
  pressure: number;
  onPressureChange: (pressure: number) => void;
  roughness: number;
  onRoughnessChange: (roughness: number) => void;
}

const PetroglyphTools: React.FC<PetroglyphToolsProps> = ({
  selectedTool,
  onSelectTool,
  color,
  onColorChange,
  brushSize,
  onBrushSizeChange,
  pressure,
  onPressureChange,
  roughness,
  onRoughnessChange
}) => {
  const [showColorPicker, setShowColorPicker] = React.useState(false);

  const naturalColors = [
    '#16a34a', // أخضر سعودي
    '#eab308', // ذهبي
    '#8B4513', // براون
    '#A0522D', // سيينا
    '#6B4423', // بني غامق
    '#8B7355', // بني فاتح
    '#CD853F', // بيج
    '#DEB887', // خشبي
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <div className="space-y-6">
        {/* Carving Tools */}
        <div>
          <h3 className="text-lg font-semibold mb-3 title-font">أدوات النقش</h3>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
            {tools.filter(tool => tool.category === 'carve').map((tool) => (
              <motion.button
                key={tool.id}
                onClick={() => onSelectTool(tool.id)}
                className={`p-3 rounded-xl transition-colors ${
                  selectedTool === tool.id
                    ? 'bg-primary-100 text-primary-900'
                    : 'hover:bg-gray-100'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-2">
                  {tool.icon}
                  <span className="body-font text-sm md:text-base">{tool.name}</span>
                </div>
                <p className="text-xs text-gray-600 mt-1 text-right body-font hidden md:block">
                  {tool.description}
                </p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Natural Colors */}
        <div>
          <h3 className="text-lg font-semibold mb-3 title-font">الألوان الطبيعية</h3>
          <div className="grid grid-cols-4 gap-2">
            {naturalColors.map((clr) => (
              <button
                key={clr}
                onClick={() => {
                  onColorChange(clr);
                  setShowColorPicker(false);
                }}
                className={`w-8 h-8 rounded-full transition-transform ${
                  color === clr ? 'ring-2 ring-primary-500 scale-110' : ''
                }`}
                style={{ backgroundColor: clr }}
              />
            ))}
            <button
              onClick={() => setShowColorPicker(!showColorPicker)}
              className="w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center"
            >
              <PaletteIcon className="w-4 h-4" />
            </button>
          </div>
          {showColorPicker && (
            <div className="mt-2">
              <HexColorPicker 
                color={color} 
                onChange={(newColor) => {
                  onColorChange(newColor);
                }}
              />
            </div>
          )}
        </div>

        {/* Tool Settings */}
        <div>
          <h3 className="text-lg font-semibold mb-3 title-font">إعدادات الأداة</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 body-font">
                حجم الأداة
              </label>
              <input
                type="range"
                min="1"
                max="50"
                value={brushSize}
                onChange={(e) => onBrushSizeChange(Number(e.target.value))}
                className="w-full touch-element"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 body-font">
                قوة الضغط
              </label>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.1"
                value={pressure}
                onChange={(e) => onPressureChange(Number(e.target.value))}
                className="w-full touch-element"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 body-font">
                خشونة السطح
              </label>
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                value={roughness}
                onChange={(e) => onRoughnessChange(Number(e.target.value))}
                className="w-full touch-element"
              />
            </div>
          </div>
        </div>

        {/* Tool Tips */}
        <div className="bg-primary-50 rounded-lg p-3">
          <h4 className="font-semibold mb-2 title-font">نصائح الأداة</h4>
          <p className="text-sm text-gray-600 body-font">
            {selectedTool === 'chisel' && 'استخدم الإزميل بزوايا مختلفة للحصول على تفاصيل دقيقة'}
            {selectedTool === 'hammer' && 'اضغط بقوة متفاوتة للتحكم في عمق النقش'}
            {selectedTool === 'brush' && 'استخدم الفرشاة لإضافة الألوان الطبيعية للنقوش'}
            {selectedTool === 'eraser' && 'استخدم الممحاة لتصحيح الأخطاء أو إزالة أجزاء من النقش'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PetroglyphTools;