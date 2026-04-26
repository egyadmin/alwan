import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brush, Eraser, RotateCcw, Download, Save, Undo, Redo, Eye, EyeOff, Menu, X } from 'lucide-react';
import Confetti from 'react-confetti';
import PetroglyphCanvas from '../components/PetroglyphCanvas';
import PetroglyphTools from '../components/PetroglyphTools';

const Petroglyphs = () => {
  const [tool, setTool] = useState<'chisel' | 'hammer' | 'brush' | 'eraser'>('chisel');
  const [color, setColor] = useState('#8B4513');
  const [brushSize, setBrushSize] = useState(12);
  const [pressure, setPressure] = useState(0.5);
  const [roughness, setRoughness] = useState(1);
  const [showConfetti, setShowConfetti] = useState(false);
  const [level, setLevel] = useState(1);
  const [showGuide, setShowGuide] = useState(true);
  const [showMobileTools, setShowMobileTools] = useState(false);
  const canvasRef = useRef<any>(null);

  const levels = [
    {
      id: 1,
      name: 'نقوش الجمال',
      description: 'تعلم رسم الجمال كما نقشها أجدادنا في جبال حائل',
      template: 'https://imgg.io/images/2025/04/15/9d106c5125af59bd5acaf1c0a80ef242.jpg',
      guide: 'https://imgg.io/images/2025/04/15/9d106c5125af59bd5acaf1c0a80ef242.jpg',
    },
    {
      id: 2,
      name: 'نقوش الغزلان',
      description: 'اكتشف فن رسم الغزلان في منطقة جبة بحائل',
      template: 'https://imgg.io/images/2025/04/15/e60a26cd43d33e06455a86104775ff2c.jpg',
      guide: 'https://imgg.io/images/2025/04/15/e60a26cd43d33e06455a86104775ff2c.jpg',
    },
    {
      id: 3,
      name: 'نقوش الخيول',
      description: 'تعلم نقش الخيول كما في موقع جبل أم سنمان',
      template: 'https://media.assettype.com/ajel%2F2022-06%2F420f3084-f61f-41cb-be81-709e7151b44b%2F_____1__5___9___18_.png?w=1024&auto=format%2Ccompress&fit=max',
      guide: 'https://media.assettype.com/ajel%2F2022-06%2F420f3084-f61f-41cb-be81-709e7151b44b%2F_____1__5___9___18_.png?w=1024&auto=format%2Ccompress&fit=max',
    },
    {
      id: 4,
      name: 'مدائن صالح',
      description: 'تعلم نقوش مدائن صالح التاريخية',
      template: 'https://imgg.io/images/2025/04/15/1bc7b831087d31e623055c743ae5ddbe.jpg',
      guide: 'https://imgg.io/images/2025/04/15/1bc7b831087d31e623055c743ae5ddbe.jpg',
    },
  ];

  const currentLevel = levels.find(l => l.id === level) || levels[0];

  const handleToolChange = (toolId: string) => {
    setTool(toolId as any);
    if (window.innerWidth < 768) {
      setShowMobileTools(false);
    }
  };

  const handleUndo = () => {
    if (canvasRef.current?.undo) {
      canvasRef.current.undo();
    }
  };

  const handleRedo = () => {
    if (canvasRef.current?.redo) {
      canvasRef.current.redo();
    }
  };

  const clearCanvas = () => {
    if (canvasRef.current?.clear) {
      canvasRef.current.clear();
    }
  };

  const saveDrawing = () => {
    if (canvasRef.current?.save) {
      canvasRef.current.save();
    }
  };

  const handleComplete = () => {
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
      if (level < levels.length) {
        setLevel(level + 1);
      }
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-lg p-4 md:p-6"
      >
        {showConfetti && <Confetti />}
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary-900 title-font">نقوش حائل ومدائن صالح</h1>
            <p className="text-gray-600 mt-2 body-font">{currentLevel.description}</p>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            className="md:hidden fixed top-4 right-4 z-50 bg-white rounded-full p-2 shadow-lg"
            onClick={() => setShowMobileTools(!showMobileTools)}
          >
            {showMobileTools ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div className="flex flex-wrap gap-2">
            <button 
              className="btn-secondary"
              onClick={() => setShowGuide(!showGuide)}
            >
              {showGuide ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              <span className="hidden md:inline">{showGuide ? 'إخفاء النموذج' : 'إظهار النموذج'}</span>
            </button>
            <button 
              className="btn-secondary"
              onClick={handleUndo}
              disabled={!canvasRef.current?.canUndo}
            >
              <Undo className="w-5 h-5" />
              <span className="hidden md:inline">تراجع</span>
            </button>
            <button 
              className="btn-secondary"
              onClick={handleRedo}
              disabled={!canvasRef.current?.canRedo}
            >
              <Redo className="w-5 h-5" />
              <span className="hidden md:inline">إعادة</span>
            </button>
            <button 
              className="btn-secondary"
              onClick={clearCanvas}
            >
              <RotateCcw className="w-5 h-5" />
              <span className="hidden md:inline">مسح الكل</span>
            </button>
            <button 
              className="btn-secondary"
              onClick={saveDrawing}
            >
              <Download className="w-5 h-5" />
              <span className="hidden md:inline">حفظ النقش</span>
            </button>
            <button 
              className="btn-primary"
              onClick={handleComplete}
            >
              <Save className="w-5 h-5" />
              <span className="hidden md:inline">إكمال المستوى</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Mobile Tools Drawer */}
          <div
            className={`fixed inset-0 bg-white z-40 transition-transform duration-300 transform md:hidden ${
              showMobileTools ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div className="h-full overflow-y-auto p-4 pt-16">
              <PetroglyphTools
                selectedTool={tool}
                onSelectTool={handleToolChange}
                color={color}
                onColorChange={setColor}
                brushSize={brushSize}
                onBrushSizeChange={setBrushSize}
                pressure={pressure}
                onPressureChange={setPressure}
                roughness={roughness}
                onRoughnessChange={setRoughness}
              />
            </div>
          </div>

          {/* Desktop Tools */}
          <div className="hidden md:block md:col-span-2">
            <PetroglyphTools
              selectedTool={tool}
              onSelectTool={handleToolChange}
              color={color}
              onColorChange={setColor}
              brushSize={brushSize}
              onBrushSizeChange={setBrushSize}
              pressure={pressure}
              onPressureChange={setPressure}
              roughness={roughness}
              onRoughnessChange={setRoughness}
            />
          </div>

          <div className="md:col-span-8">
            <div className="bg-stone-100 rounded-lg p-4">
              <PetroglyphCanvas
                ref={canvasRef}
                tool={tool}
                color={color}
                brushSize={brushSize}
                pressure={pressure}
                roughness={roughness}
                showGuide={showGuide}
                guideImage={currentLevel.guide}
              />
            </div>
          </div>

          <div className="md:col-span-2 bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4 title-font">المستويات</h3>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
              {levels.map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => setLevel(lvl.id)}
                  className={`w-full p-3 rounded-md transition-colors text-right ${
                    level === lvl.id ? 'bg-primary-100 text-primary-900' : 'hover:bg-gray-100'
                  }`}
                >
                  <h4 className="font-semibold title-font">{lvl.name}</h4>
                  <p className="text-sm text-gray-600 mt-1 body-font">{lvl.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-4 title-font">النموذج المرجعي</h3>
          <img
            src={currentLevel.template}
            alt="نموذج النقش"
            className="rounded-lg shadow-md max-h-48 w-full object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Petroglyphs;