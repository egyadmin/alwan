import React from 'react';
import { motion } from 'framer-motion';
import { Brush, Square, Circle, Triangle, Star, Type, Image as ImageIcon, Eraser, Copy, Layers, Move, ZoomIn, ZoomOut, RotateCw, Palette as PaletteIcon, Wand2, Pencil, Ruler, Scissors, Droplet, Spline, Stamp, Grid3X3, SwatchBook as Swatch, Paintbrush, SprayCan as Spray, Feather } from 'lucide-react';
import { HexColorPicker } from 'react-colorful';

interface Tool {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  category: 'draw' | 'shape' | 'effect' | 'modify';
  shortcut?: string;
}

const tools: Tool[] = [
  // Drawing Tools
  {
    id: 'brush',
    name: 'فرشاة عربية',
    icon: <Brush />,
    description: 'فرشاة تقليدية للرسم بأسلوب عربي',
    category: 'draw',
    shortcut: 'B'
  },
  {
    id: 'calligraphy',
    name: 'قلم الخط',
    icon: <Pencil />,
    description: 'قلم مخصص للخط العربي والزخارف',
    category: 'draw',
    shortcut: 'C'
  },
  {
    id: 'watercolor',
    name: 'ألوان مائية',
    icon: <Droplet />,
    description: 'فرشاة بتأثير الألوان المائية',
    category: 'draw',
    shortcut: 'W'
  },
  {
    id: 'pattern-brush',
    name: 'فرشاة الزخارف',
    icon: <Paintbrush />,
    description: 'فرشاة لرسم الزخارف المتكررة',
    category: 'draw',
    shortcut: 'P'
  },
  
  // Shape Tools
  {
    id: 'square',
    name: 'مربع',
    icon: <Square />,
    description: 'رسم مربع أو مستطيل',
    category: 'shape',
    shortcut: 'S'
  },
  {
    id: 'circle',
    name: 'دائرة',
    icon: <Circle />,
    description: 'رسم دائرة أو بيضاوي',
    category: 'shape',
    shortcut: 'O'
  },
  {
    id: 'triangle',
    name: 'مثلث',
    icon: <Triangle />,
    description: 'رسم مثلث',
    category: 'shape',
    shortcut: 'T'
  },
  {
    id: 'star',
    name: 'نجمة إسلامية',
    icon: <Star />,
    description: 'رسم نجمة إسلامية',
    category: 'shape',
    shortcut: '*'
  },
  
  // Effect Tools
  {
    id: 'gradient',
    name: 'تدرج لوني',
    icon: <Swatch />,
    description: 'إضافة تدرج لوني للعناصر',
    category: 'effect'
  },
  {
    id: 'texture',
    name: 'ملمس',
    icon: <Grid3X3 />,
    description: 'إضافة ملمس للأشكال',
    category: 'effect'
  },
  {
    id: 'spray',
    name: 'رذاذ',
    icon: <Spray />,
    description: 'أداة الرذاذ للتأثيرات',
    category: 'effect'
  },
  {
    id: 'blur',
    name: 'تنعيم',
    icon: <Feather />,
    description: 'تنعيم حواف العناصر',
    category: 'effect'
  },
  
  // Modification Tools
  {
    id: 'text',
    name: 'نص',
    icon: <Type />,
    description: 'إضافة نص بالخط العربي',
    category: 'modify'
  },
  {
    id: 'ruler',
    name: 'مسطرة',
    icon: <Ruler />,
    description: 'قياس وتنظيم العناصر',
    category: 'modify'
  },
  {
    id: 'scissors',
    name: 'مقص',
    icon: <Scissors />,
    description: 'قص وتعديل العناصر',
    category: 'modify'
  },
  {
    id: 'eraser',
    name: 'ممحاة',
    icon: <Eraser />,
    description: 'مسح أجزاء من الرسم',
    category: 'modify'
  }
];

interface PatternToolsProps {
  selectedTool: string;
  onSelectTool: (toolId: string) => void;
  color: string;
  onColorChange: (color: string) => void;
  brushSize: number;
  onBrushSizeChange: (size: number) => void;
  opacity: number;
  onOpacityChange: (opacity: number) => void;
}

const PatternTools: React.FC<PatternToolsProps> = ({
  selectedTool,
  onSelectTool,
  color,
  onColorChange,
  brushSize,
  onBrushSizeChange,
  opacity,
  onOpacityChange
}) => {
  const [showColorPicker, setShowColorPicker] = React.useState(false);
  const [activeCategory, setActiveCategory] = React.useState<'draw' | 'shape' | 'effect' | 'modify'>('draw');

  const categories = [
    { id: 'draw', name: 'أدوات الرسم', icon: <Brush /> },
    { id: 'shape', name: 'الأشكال', icon: <Square /> },
    { id: 'effect', name: 'التأثيرات', icon: <Wand2 /> },
    { id: 'modify', name: 'التعديل', icon: <Move /> }
  ];

  const traditionalColors = [
    '#16a34a', // أخضر سعودي
    '#eab308', // ذهبي
    '#8B4513', // بني داكن
    '#CD853F', // بني فاتح
    '#DAA520', // ذهبي
    '#800000', // خمري
    '#4A0404', // عنابي
    '#C19A6B', // بيج
    '#D4AF37', // ذهبي فاتح
    '#873600', // بني محمر
    '#6E2C00', // بني غامق
    '#17202A'  // أسود مزرق
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      {/* Categories Tabs */}
      <div className="flex gap-2 mb-6">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id as any)}
            className={`flex-1 p-2 rounded-xl transition-colors ${
              activeCategory === category.id
                ? 'bg-primary-100 text-primary-900'
                : 'hover:bg-gray-100'
            }`}
          >
            <div className="flex flex-col items-center gap-1">
              {category.icon}
              <span className="text-sm body-font">{category.name}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-2 gap-2 mb-6">
        {tools
          .filter(tool => tool.category === activeCategory)
          .map((tool) => (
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
              <div className="flex flex-col items-center gap-1">
                {tool.icon}
                <span className="text-sm body-font">{tool.name}</span>
                {tool.shortcut && (
                  <span className="text-xs text-gray-500">{tool.shortcut}</span>
                )}
              </div>
              <p className="text-xs text-gray-600 mt-1 body-font">
                {tool.description}
              </p>
            </motion.button>
          ))}
      </div>

      {/* Color Palette */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 title-font">لوحة الألوان التقليدية</h3>
        <div className="grid grid-cols-6 gap-2 mb-3">
          {traditionalColors.map((clr) => (
            <button
              key={clr}
              onClick={() => onColorChange(clr)}
              className={`w-8 h-8 rounded-full transition-transform ${
                color === clr ? 'ring-2 ring-primary-500 scale-110' : ''
              }`}
              style={{ backgroundColor: clr }}
            />
          ))}
        </div>
        <button
          onClick={() => setShowColorPicker(!showColorPicker)}
          className="w-full p-2 flex items-center justify-center gap-2 bg-gray-50 rounded-lg hover:bg-gray-100"
        >
          <PaletteIcon className="w-5 h-5" />
          <span className="text-sm body-font">اختيار لون مخصص</span>
        </button>
        {showColorPicker && (
          <div className="mt-3">
            <HexColorPicker color={color} onChange={onColorChange} />
          </div>
        )}
      </div>

      {/* Tool Settings */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 body-font">
            حجم الأداة
          </label>
          <div className="flex items-center gap-2">
            <span className="text-sm">1</span>
            <input
              type="range"
              min="1"
              max="50"
              value={brushSize}
              onChange={(e) => onBrushSizeChange(Number(e.target.value))}
              className="flex-1"
            />
            <span className="text-sm">50</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 body-font">
            الشفافية
          </label>
          <div className="flex items-center gap-2">
            <span className="text-sm">0%</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={opacity}
              onChange={(e) => onOpacityChange(Number(e.target.value))}
              className="flex-1"
            />
            <span className="text-sm">100%</span>
          </div>
        </div>
      </div>

      {/* Tool Tips */}
      <div className="mt-6 bg-primary-50 rounded-lg p-3">
        <h4 className="font-semibold mb-2 title-font">نصائح الأداة</h4>
        <p className="text-sm text-gray-600 body-font">
          {selectedTool === 'brush' && 'استخدم الضغط المتفاوت للحصول على خطوط متنوعة السمك'}
          {selectedTool === 'calligraphy' && 'حرك القلم بزاوية 45 درجة للخط العربي'}
          {selectedTool === 'pattern-brush' && 'اضغط مع السحب لتكرار النمط'}
          {selectedTool === 'star' && 'اسحب مع Shift للحفاظ على تناسق النجمة'}
          {selectedTool === 'square' && 'اسحب قطرياً لإنشاء المربع أو المستطيل'}
          {selectedTool === 'circle' && 'اسحب من المركز للخارج لإنشاء الدائرة'}
          {selectedTool === 'triangle' && 'انقر ثلاث مرات لتحديد رؤوس المثلث'}
          {selectedTool === 'eraser' && 'اضبط حجم الممحاة حسب الحاجة'}
        </p>
      </div>
    </div>
  );
};

export default PatternTools;