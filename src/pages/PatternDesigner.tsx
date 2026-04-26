import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Stage, Layer, Image as KonvaImage, Transformer } from 'react-konva';
import { Save, Download, Trash, Copy, Grid, Palette as PaletteIcon, RotateCcw, Undo, Redo, ZoomIn, ZoomOut, Move, Layers, Share, Lock, Unlock, Eye, EyeOff } from 'lucide-react';
import { HexColorPicker } from 'react-colorful';
import useImage from 'use-image';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import PageHero from '../components/PageHero';

interface PatternElement {
  id: string;
  x: number;
  y: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  imageUrl: string;
  color: string;
  opacity: number;
  layer: number;
  isLocked: boolean;
  isVisible: boolean;
  blendMode: string;
}

const patterns = [
  {
    id: 'floral',
    name: 'زخارف نباتية',
    elements: [
      { 
        id: 'flower1', 
        name: 'وردة بسيطة', 
        imageUrl: '/assets/stickers/sticker_flower1_1777143689874.png' 
      },
      { 
        id: 'flower2', 
        name: 'وردة مركبة', 
        imageUrl: '/assets/stickers/sticker_flower2_1777143704321.png' 
      },
      { 
        id: 'leaf1', 
        name: 'ورقة نباتية', 
        imageUrl: '/assets/stickers/sticker_leaf1_1777143719984.png' 
      },
    ],
  },
  {
    id: 'geometric',
    name: 'أشكال هندسية',
    elements: [
      { 
        id: 'circle1', 
        name: 'دائرة', 
        imageUrl: '/assets/stickers/sticker_circle1_1777143733641.png' 
      },
      { 
        id: 'square1', 
        name: 'مربع', 
        imageUrl: '/assets/stickers/sticker_square1_1777143749396.png' 
      },
      { 
        id: 'triangle1', 
        name: 'مثلث', 
        imageUrl: '/assets/stickers/sticker_triangle1_1777143761493.png' 
      },
    ],
  },
  {
    id: 'calligraphy',
    name: 'خط نبطي',
    elements: [
      { 
        id: 'letter1', 
        name: 'حرف الألف', 
        imageUrl: '/assets/stickers/sticker_letter1_1777143774864.png' 
      },
      { 
        id: 'letter2', 
        name: 'حرف الباء', 
        imageUrl: '/assets/stickers/sticker_letter2_1777143787468.png' 
      },
      { 
        id: 'word1', 
        name: 'كلمة نبطية', 
        imageUrl: '/assets/stickers/sticker_word1_1777143801367.png' 
      },
    ],
  },
];

const blendModes = [
  { id: 'normal', name: 'عادي' },
  { id: 'multiply', name: 'ضرب' },
  { id: 'screen', name: 'شاشة' },
  { id: 'overlay', name: 'تراكب' },
  { id: 'darken', name: 'تعتيم' },
  { id: 'lighten', name: 'تفتيح' },
];

const PatternImage = ({ element, isSelected, onSelect, onChange, onDelete }) => {
  const [image] = useImage(element.imageUrl);
  const shapeRef = useRef();
  const trRef = useRef();

  useEffect(() => {
    if (isSelected && !element.isLocked) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected, element.isLocked]);

  if (!element.isVisible) return null;

  return (
    <>
      <KonvaImage
        ref={shapeRef}
        image={image}
        x={element.x}
        y={element.y}
        draggable={!element.isLocked}
        rotation={element.rotation}
        scaleX={element.scaleX}
        scaleY={element.scaleY}
        opacity={element.opacity}
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          if (element.isLocked) return;
          onChange({
            ...element,
            x: e.target.x(),
            y: e.target.y(),
          });
        }}
        onTransformEnd={(e) => {
          if (element.isLocked) return;
          const node = shapeRef.current;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();
          const rotation = node.rotation();

          onChange({
            ...element,
            x: node.x(),
            y: node.y(),
            rotation,
            scaleX,
            scaleY,
          });
        }}
        globalCompositeOperation={element.blendMode}
      />
      {isSelected && !element.isLocked && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            const scaleX = newBox.width / oldBox.width;
            const scaleY = newBox.height / oldBox.height;
            return {
              ...newBox,
              width: Math.max(30, Math.min(400, newBox.width)),
              height: Math.max(30, Math.min(400, newBox.height)),
            };
          }}
        />
      )}
    </>
  );
};

const LayersList = ({ elements, selectedId, onSelect, onReorder, onToggleLock, onToggleVisibility }) => {
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    onReorder(result.source.index, result.destination.index);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="layers">
        {(provided) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="space-y-2"
          >
            {elements.map((element, index) => (
              <Draggable 
                key={element.id} 
                draggableId={element.id} 
                index={index}
                isDragDisabled={element.isLocked}
              >
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`p-2 rounded-md ${
                      selectedId === element.id ? 'bg-primary-100' : 'bg-white'
                    } ${element.isLocked ? 'opacity-50' : ''}`}
                    onClick={() => onSelect(element.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4" />
                        <span className="text-sm">طبقة {index + 1}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleVisibility(element.id);
                          }}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          {element.isVisible ? (
                            <Eye className="w-4 h-4" />
                          ) : (
                            <EyeOff className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleLock(element.id);
                          }}
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          {element.isLocked ? (
                            <Lock className="w-4 h-4" />
                          ) : (
                            <Unlock className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

const PatternDesigner = () => {
  const [selectedPattern, setSelectedPattern] = useState<string | null>(null);
  const [showGrid, setShowGrid] = useState(true);
  const [selectedColor, setSelectedColor] = useState('#8B4513');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [scale, setScale] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [history, setHistory] = useState<PatternElement[][]>([]);
  const [historyStep, setHistoryStep] = useState(0);
  const [elements, setElements] = useState<PatternElement[]>([]);
  const [stageScale, setStageScale] = useState(1);
  const [stagePosition, setStagePosition] = useState({ x: 0, y: 0 });
  const [stageSize, setStageSize] = useState({ width: 800, height: 600 });
  const stageRef = useRef(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkSize = () => {
      if (containerRef.current) {
        setStageSize({
          width: containerRef.current.offsetWidth,
          height: window.innerWidth < 768 ? 350 : 600,
        });
      }
    };
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  const addElement = (elementId: string) => {
    const newElement: PatternElement = {
      id: `${elementId}-${Date.now()}`,
      x: 100,
      y: 100,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      imageUrl: patterns
        .flatMap(cat => cat.elements)
        .find(el => el.id === elementId)?.imageUrl || '',
      color: selectedColor,
      opacity: 1,
      layer: elements.length,
      isLocked: false,
      isVisible: true,
      blendMode: 'normal',
    };

    const newElements = [...elements, newElement];
    setElements(newElements);
    addToHistory(newElements);
    setSelectedId(newElement.id);
  };

  const addToHistory = (newElements: PatternElement[]) => {
    const newHistory = history.slice(0, historyStep + 1);
    newHistory.push(newElements);
    setHistory(newHistory);
    setHistoryStep(newHistory.length - 1);
  };

  const undo = () => {
    if (historyStep > 0) {
      setHistoryStep(historyStep - 1);
      setElements(history[historyStep - 1]);
    }
  };

  const redo = () => {
    if (historyStep < history.length - 1) {
      setHistoryStep(historyStep + 1);
      setElements(history[historyStep + 1]);
    }
  };

  const handleElementChange = (id: string, newProps: Partial<PatternElement>) => {
    const newElements = elements.map(el =>
      el.id === id ? { ...el, ...newProps } : el
    );
    setElements(newElements);
    addToHistory(newElements);
  };

  const removeElement = (id: string) => {
    const newElements = elements.filter(el => el.id !== id);
    setElements(newElements);
    addToHistory(newElements);
    setSelectedId(null);
  };

  const duplicateElement = (id: string) => {
    const element = elements.find(el => el.id === id);
    if (element) {
      const newElement = {
        ...element,
        id: `${element.id}-copy-${Date.now()}`,
        x: element.x + 20,
        y: element.y + 20,
        layer: elements.length,
      };
      const newElements = [...elements, newElement];
      setElements(newElements);
      addToHistory(newElements);
      setSelectedId(newElement.id);
    }
  };

  const handleLayerReorder = (startIndex: number, endIndex: number) => {
    const newElements = [...elements];
    const [removed] = newElements.splice(startIndex, 1);
    newElements.splice(endIndex, 0, removed);
    setElements(newElements);
    addToHistory(newElements);
  };

  const toggleLock = (id: string) => {
    handleElementChange(id, {
      isLocked: !elements.find(el => el.id === id)?.isLocked,
    });
  };

  const toggleVisibility = (id: string) => {
    handleElementChange(id, {
      isVisible: !elements.find(el => el.id === id)?.isVisible,
    });
  };

  const handleWheel = (e: any) => {
    e.evt.preventDefault();
    const scaleBy = 1.1;
    const stage = stageRef.current;
    const oldScale = stage.scaleX();

    const mousePointTo = {
      x: stage.getPointerPosition().x / oldScale - stage.x() / oldScale,
      y: stage.getPointerPosition().y / oldScale - stage.y() / oldScale,
    };

    const newScale = e.evt.deltaY < 0 ? oldScale * scaleBy : oldScale / scaleBy;

    setStageScale(newScale);
    setStagePosition({
      x: -(mousePointTo.x - stage.getPointerPosition().x / newScale) * newScale,
      y: -(mousePointTo.y - stage.getPointerPosition().y / newScale) * newScale,
    });
  };

  const downloadDesign = () => {
    if (stageRef.current) {
      const uri = stageRef.current.toDataURL();
      const link = document.createElement('a');
      link.download = 'pattern-design.png';
      link.href = uri;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const selectedElement = elements.find(el => el.id === selectedId);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Header */}
      <PageHero 
        title="تعلم وابتكر" 
        description="استوديو التصميم والزخارف" 
        imageUrl="/assets/gallery-stories/saudi_boy_tablet_1777142028839.png" 
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-lg p-3 md:p-6"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 md:mb-8 mobile-page-header">
          <h1 className="text-lg md:text-3xl font-bold text-primary-900 title-font">مصمم الزخارف</h1>
          <div className="flex flex-wrap gap-2 mobile-btn-row">
            <button 
              className="btn-secondary"
              onClick={() => setShowGrid(!showGrid)}
            >
              <Grid className="w-5 h-5" />
              <span>{showGrid ? 'إخفاء الشبكة' : 'إظهار الشبكة'}</span>
            </button>
            <button 
              className="btn-secondary" 
              onClick={undo}
              disabled={historyStep === 0}
            >
              <Undo className="w-5 h-5" />
              <span>تراجع</span>
            </button>
            <button 
              className="btn-secondary" 
              onClick={redo}
              disabled={historyStep === history.length - 1}
            >
              <Redo className="w-5 h-5" />
              <span>إعادة</span>
            </button>
            <button className="btn-secondary" onClick={downloadDesign}>
              <Download className="w-5 h-5" />
              <span>تصدير</span>
            </button>
            <button className="btn-primary">
              <Save className="w-5 h-5" />
              <span>حفظ</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          <div className="md:col-span-2 bg-gray-50 rounded-lg p-3 md:p-4 order-2 md:order-1">
            <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4 title-font mobile-compact-header">العناصر الزخرفية</h3>
            <div className="space-y-3 md:space-y-4">
              {patterns.map((category) => (
                <div key={category.id} className="space-y-1 md:space-y-2">
                  <h4 className="font-semibold text-sm md:text-base text-primary-900 title-font">{category.name}</h4>
                  <div className="grid grid-cols-3 md:grid-cols-2 gap-1 md:gap-2 mobile-elements-grid">
                    {category.elements.map((element) => (
                      <button
                        key={element.id}
                        onClick={() => addElement(element.id)}
                        className="p-2 rounded-md hover:bg-gray-100 transition-colors"
                      >
                        <img
                          src={element.imageUrl}
                          alt={element.name}
                          className="w-full h-12 md:h-16 object-cover rounded-md mb-1"
                        />
                        <span className="block text-xs md:text-sm body-font truncate">{element.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-8 order-1 md:order-2">
            <div 
              ref={containerRef}
              className={`bg-white rounded-lg border-2 border-dashed border-gray-300 relative overflow-hidden w-full ${showGrid ? 'bg-grid' : ''}`} 
              style={{ touchAction: 'none', height: stageSize.height }}
            >
              <div className="absolute top-4 right-4 z-10 flex gap-2">
                <button 
                  className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                  onClick={() => setStageScale(stageScale * 1.1)}
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
                <button 
                  className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                  onClick={() => setStageScale(stageScale / 1.1)}
                >
                  <ZoomOut className="w-5 h-5" />
                </button>
              </div>

              <Stage
                ref={stageRef}
                width={stageSize.width}
                height={stageSize.height}
                onWheel={handleWheel}
                scaleX={stageScale}
                scaleY={stageScale}
                x={stagePosition.x}
                y={stagePosition.y}
                onClick={(e) => {
                  const clickedOnEmpty = e.target === e.target.getStage();
                  if (clickedOnEmpty) {
                    setSelectedId(null);
                  }
                }}
                draggable
                onDragEnd={(e) => {
                  setStagePosition({
                    x: e.target.x(),
                    y: e.target.y(),
                  });
                }}
              >
                <Layer>
                  {elements.map((element) => (
                    <PatternImage
                      key={element.id}
                      element={element}
                      isSelected={element.id === selectedId}
                      onSelect={() => setSelectedId(element.id)}
                      onChange={(newProps) => handleElementChange(element.id, newProps)}
                      onDelete={() => removeElement(element.id)}
                    />
                  ))}
                </Layer>
              </Stage>
            </div>
          </div>

          <div className="md:col-span-2 bg-gray-50 rounded-lg p-3 md:p-4 order-3">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4 title-font flex items-center gap-2">
                  <PaletteIcon className="w-5 h-5" />
                  <span>لوحة الألوان</span>
                </h3>
                <div className="relative">
                  <div className="grid grid-cols-3 gap-2">
                    {['#8B4513', '#CD853F', '#DEB887', '#D2691E', '#8B0000', '#BC8F8F'].map((color) => (
                      <button
                        key={color}
                        onClick={() => {
                          setSelectedColor(color);
                          if (selectedId) {
                            handleElementChange(selectedId, { color });
                          }
                          setShowColorPicker(false);
                        }}
                        className={`w-8 h-8 rounded-full border-2 ${
                          selectedColor === color ? 'border-primary-500' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: color }}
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
                    <div className="absolute top-full left-0 mt-2 z-10">
                      <HexColorPicker 
                        color={selectedColor} 
                        onChange={(color) => {
                          setSelectedColor(color);
                          if (selectedId) {
                            handleElementChange(selectedId, { color });
                          }
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {selectedElement && (
                <div>
                  <h3 className="text-lg font-semibold mb-4 title-font">خصائص العنصر</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 body-font">
                        الشفافية
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={selectedElement.opacity}
                        onChange={(e) => handleElementChange(selectedId, {
                          opacity: parseFloat(e.target.value)
                        })}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1 body-font">
                        نمط المزج
                      </label>
                      <select
                        value={selectedElement.blendMode}
                        onChange={(e) => handleElementChange(selectedId, {
                          blendMode: e.target.value
                        })}
                        className="w-full rounded-md border-gray-300 shadow-sm"
                      >
                        {blendModes.map(mode => (
                          <option key={mode.id} value={mode.id}>
                            {mode.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex gap-2">
                      <button
                        className="btn-secondary flex-1"
                        onClick={() => duplicateElement(selectedId)}
                      >
                        <Copy className="w-4 h-4" />
                        <span>نسخ</span>
                      </button>
                      <button
                        className="btn-secondary flex-1"
                        onClick={() => removeElement(selectedId)}
                      >
                        <Trash className="w-4 h-4" />
                        <span>حذف</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-lg font-semibold mb-4 title-font">الطبقات</h3>
                <LayersList
                  elements={elements}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  onReorder={handleLayerReorder}
                  onToggleLock={toggleLock}
                  onToggleVisibility={toggleVisibility}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PatternDesigner;