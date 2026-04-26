import React from 'react';
import { motion } from 'framer-motion';
import { 
  Hammer, Pen, Brush, Move, Trash, Copy, Grid, Palette as PaletteIcon, 
  RotateCcw, Undo, Redo, ZoomIn, ZoomOut, Share, Lock, Unlock, Eye, 
  EyeOff, Chisel, Settings, Ruler, Maximize2, Minimize2, Layers
} from 'lucide-react';
import { HexColorPicker } from 'react-colorful';
import useSculptureStore from '../store/sculptureStore';

interface Tool {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  category: 'sculpt' | 'modify' | 'effect';
  shortcut?: string;
}

const tools: Tool[] = [
  // Sculpting Tools
  {
    id: 'chisel',
    name: 'إزميل النحت',
    icon: <Chisel className="w-6 h-6" />,
    description: 'لنحت التفاصيل الدقيقة في الحجر',
    category: 'sculpt',
    shortcut: 'C'
  },
  {
    id: 'hammer',
    name: 'مطرقة النحت',
    icon: <Hammer className="w-6 h-6" />,
    description: 'لتشكيل الأجزاء الكبيرة من الحجر',
    category: 'sculpt',
    shortcut: 'H'
  },
  {
    id: 'smooth',
    name: 'أداة التنعيم',
    icon: <Brush className="w-6 h-6" />,
    description: 'لتنعيم سطح الحجر وإزالة الخشونة',
    category: 'sculpt',
    shortcut: 'S'
  },
  {
    id: 'detail',
    name: 'أداة التفاصيل',
    icon: <Ruler className="w-6 h-6" />,
    description: 'لإضافة التفاصيل الدقيقة والزخارف',
    category: 'sculpt',
    shortcut: 'D'
  },

  // Modification Tools
  {
    id: 'move',
    name: 'تحريك',
    icon: <Move className="w-6 h-6" />,
    description: 'تحريك وتدوير المجسم',
    category: 'modify',
    shortcut: 'M'
  },
  {
    id: 'scale',
    name: 'تحجيم',
    icon: <Maximize2 className="w-6 h-6" />,
    description: 'تكبير وتصغير أجزاء المجسم',
    category: 'modify',
    shortcut: 'R'
  },
  {
    id: 'grid',
    name: 'شبكة المساعدة',
    icon: <Grid className="w-6 h-6" />,
    description: 'إظهار شبكة للمساعدة في النحت',
    category: 'modify'
  },
  {
    id: 'symmetry',
    name: 'تناظر',
    icon: <Settings className="w-6 h-6" />,
    description: 'تفعيل النحت المتناظر',
    category: 'modify'
  },

  // Effect Tools
  {
    id: 'texture',
    name: 'ملمس الحجر',
    icon: <PaletteIcon className="w-6 h-6" />,
    description: 'تغيير ملمس سطح الحجر',
    category: 'effect'
  },
  {
    id: 'weathering',
    name: 'تأثير التقادم',
    icon: <Layers className="w-6 h-6" />,
    description: 'إضافة تأثير تقادم الزمن',
    category: 'effect'
  }
];

interface SculptureToolsProps {
  selectedTool: string;
  onSelectTool: (toolId: string) => void;
  toolSize: number;
  onToolSizeChange: (size: number) => void;
  toolStrength: number;
  onToolStrengthChange: (strength: number) => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const SculptureTools: React.FC<SculptureToolsProps> = ({
  selectedTool,
  onSelectTool,
  toolSize,
  onToolSizeChange,
  toolStrength,
  onToolStrengthChange,
  showGrid,
  onToggleGrid,
  onUndo,
  onRedo,
  canUndo,
  canRedo
}) => {
  const [activeCategory, setActiveCategory] = React.useState<'sculpt' | 'modify' | 'effect'>('sculpt');

  const categories = [
    { id: 'sculpt', name: 'أدوات النحت', icon: <Chisel /> },
    { id: 'modify', name: 'التعديل', icon: <Move /> },
    { id: 'effect', name: 'التأثيرات', icon: <PaletteIcon /> }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      {/* Categories */}
      <div className="flex gap-2 mb-6">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id as any)}
            className={`flex-1 p-2 rounded-lg transition-colors ${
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

      {/* Tools */}
      <div className="grid grid-cols-2 gap-2 mb-6">
        {tools
          .filter(tool => tool.category === activeCategory)
          .map((tool) => (
            <motion.button
              key={tool.id}
              onClick={() => onSelectTool(tool.id)}
              className={`p-3 rounded-lg transition-colors ${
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

      {/* Tool Settings */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 body-font">
            حجم الأداة
          </label>
          <div className="flex items-center gap-2">
            <Minimize2 className="w-4 h-4 text-gray-400" />
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              value={toolSize}
              onChange={(e) => onToolSizeChange(parseFloat(e.target.value))}
              className="flex-1"
            />
            <Maximize2 className="w-4 h-4 text-gray-400" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 body-font">
            قوة التأثير
          </label>
          <div className="flex items-center gap-2">
            <span className="text-sm">ضعيف</span>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              value={toolStrength}
              onChange={(e) => onToolStrengthChange(parseFloat(e.target.value))}
              className="flex-1"
            />
            <span className="text-sm">قوي</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid grid-cols-2 gap-2">
        <button 
          className={`btn-secondary ${!canUndo && 'opacity-50 cursor-not-allowed'}`}
          onClick={onUndo}
          disabled={!canUndo}
        >
          <Undo className="w-4 h-4" />
          <span>تراجع</span>
        </button>
        <button 
          className={`btn-secondary ${!canRedo && 'opacity-50 cursor-not-allowed'}`}
          onClick={onRedo}
          disabled={!canRedo}
        >
          <Redo className="w-4 h-4" />
          <span>إعادة</span>
        </button>
        <button 
          className="btn-secondary"
          onClick={onToggleGrid}
        >
          <Grid className="w-4 h-4" />
          <span>{showGrid ? 'إخفاء الشبكة' : 'إظهار الشبكة'}</span>
        </button>
      </div>

      {/* Tool Tips */}
      <div className="mt-6 bg-primary-50 rounded-lg p-3">
        <h4 className="font-semibold mb-2 title-font">نصائح الأداة</h4>
        <p className="text-sm text-gray-600 body-font">
          {selectedTool === 'chisel' && 'استخدم الإزميل بزوايا مختلفة للحصول على تفاصيل دقيقة'}
          {selectedTool === 'hammer' && 'اضغط بقوة متفاوتة للتحكم في عمق النحت'}
          {selectedTool === 'smooth' && 'حرك الأداة بحركات دائرية لتنعيم السطح'}
          {selectedTool === 'detail' && 'استخدم حركات قصيرة ودقيقة لإضافة التفاصيل'}
        </p>
      </div>
    </div>
  );
};

export default SculptureTools;