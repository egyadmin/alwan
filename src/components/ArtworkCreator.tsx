import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { Palette, Image as ImageIcon, Save, Share, Download, Trash, Undo, Redo } from 'lucide-react';
import { HexColorPicker } from 'react-color';

interface ArtworkCreatorProps {
  onSave: (artwork: any) => void;
}

const ArtworkCreator: React.FC<ArtworkCreatorProps> = ({ onSave }) => {
  const [selectedColor, setSelectedColor] = useState('#FF5733');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [brushSize, setBrushSize] = useState(5);
  const [canvasHistory, setCanvasHistory] = useState<ImageData[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    // Handle dropped files
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
  });

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold title-font">إنشاء عمل فني جديد</h2>
        <div className="flex gap-2">
          <button className="btn-secondary">
            <Undo className="w-5 h-5" />
            <span>تراجع</span>
          </button>
          <button className="btn-secondary">
            <Redo className="w-5 h-5" />
            <span>إعادة</span>
          </button>
          <button className="btn-primary">
            <Save className="w-5 h-5" />
            <span>حفظ</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-2">
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-3 title-font">الألوان</h3>
              <div className="relative">
                <button
                  onClick={() => setShowColorPicker(!showColorPicker)}
                  className="w-full h-10 rounded-md border-2"
                  style={{ backgroundColor: selectedColor }}
                />
                {showColorPicker && (
                  <div className="absolute top-full left-0 mt-2 z-10">
                    <HexColorPicker color={selectedColor} onChange={setSelectedColor} />
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3 title-font">حجم الفرشاة</h3>
              <input
                type="range"
                min="1"
                max="50"
                value={brushSize}
                onChange={(e) => setBrushSize(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <h3 className="font-semibold mb-3 title-font">إضافة صورة</h3>
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors ${
                  isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300'
                }`}
              >
                <input {...getInputProps()} />
                <ImageIcon className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600 body-font">
                  اسحب وأفلت الصور هنا أو انقر للاختيار
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-8">
          <div className="bg-gray-50 rounded-lg p-4 min-h-[600px]">
            {/* Canvas Component */}
          </div>
        </div>

        <div className="col-span-2">
          <h3 className="font-semibold mb-3 title-font">الطبقات</h3>
          <div className="space-y-2">
            {/* Layers List */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkCreator;