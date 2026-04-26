import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Printer, Shirt, Book, ShoppingBag, Download, Edit2, Trash, Plus, 
  Image as ImageIcon, Eye, Palette, Move, ZoomIn, ZoomOut, RotateCw,
  RotateCcw, Save, Share, X, Check
} from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { HexColorPicker } from 'react-colorful';

interface PrintableArtwork {
  id: string;
  title: string;
  imageUrl: string;
  type: 'poster' | 'shirt' | 'book' | 'bag';
  dimensions: string;
  preview?: string;
  settings?: {
    color?: string;
    scale?: number;
    rotation?: number;
    position?: { x: number; y: number };
    frame?: boolean;
    protection?: boolean;
    signature?: boolean;
  };
}

interface PrintSettings {
  size: string;
  material: string;
  frame: boolean;
  protection: boolean;
  signature: boolean;
  quantity: number;
  notes: string;
}

const PrintStudio = () => {
  const [artworks, setArtworks] = useState<PrintableArtwork[]>([]);
  const [selectedType, setSelectedType] = useState<'poster' | 'shirt' | 'book' | 'bag'>('poster');
  const [selectedArtwork, setSelectedArtwork] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#FFFFFF');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [printSettings, setPrintSettings] = useState<PrintSettings>({
    size: 'medium',
    material: 'paper',
    frame: false,
    protection: false,
    signature: false,
    quantity: 1,
    notes: '',
  });
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': [] },
    onDrop: (acceptedFiles) => {
      acceptedFiles.forEach(file => {
        const reader = new FileReader();
        reader.onload = () => {
          const newArtwork: PrintableArtwork = {
            id: Date.now().toString(),
            title: file.name.split('.')[0],
            imageUrl: reader.result as string,
            type: selectedType,
            dimensions: '30x40',
            settings: {
              color: selectedColor,
              scale: 1,
              rotation: 0,
              position: { x: 0, y: 0 },
              frame: false,
              protection: false,
              signature: false,
            },
          };
          setArtworks(prev => [...prev, newArtwork]);
        };
        reader.readAsDataURL(file);
      });
    },
  });

  const printTypes = [
    { 
      id: 'poster', 
      name: 'ملصق', 
      icon: <Printer className="w-6 h-6" />,
      sizes: ['20x30', '30x40', '40x60'],
      materials: ['ورق فاخر', 'قماش', 'معدن'],
    },
    { 
      id: 'shirt', 
      name: 'قميص', 
      icon: <Shirt className="w-6 h-6" />,
      sizes: ['S', 'M', 'L', 'XL'],
      materials: ['قطن', 'بوليستر'],
    },
    { 
      id: 'book', 
      name: 'كتاب', 
      icon: <Book className="w-6 h-6" />,
      sizes: ['A5', 'A4', 'A3'],
      materials: ['ورق عادي', 'ورق مصقول'],
    },
    { 
      id: 'bag', 
      name: 'حقيبة', 
      icon: <ShoppingBag className="w-6 h-6" />,
      sizes: ['صغير', 'متوسط', 'كبير'],
      materials: ['قماش', 'جلد صناعي'],
    },
  ];

  const handlePreview = (artwork: PrintableArtwork) => {
    setSelectedArtwork(artwork.id);
    setShowPreview(true);
    
    // Initialize settings from artwork if available
    if (artwork.settings) {
      setScale(artwork.settings.scale || 1);
      setRotation(artwork.settings.rotation || 0);
      setSelectedColor(artwork.settings.color || '#FFFFFF');
      setPrintSettings({
        ...printSettings,
        frame: artwork.settings.frame || false,
        protection: artwork.settings.protection || false,
        signature: artwork.settings.signature || false,
      });
    }

    // Load preview image
    setTimeout(() => {
      updatePreviewCanvas(artwork);
    }, 100);
  };

  const updatePreviewCanvas = (artwork: PrintableArtwork) => {
    if (!previewCanvasRef.current) return;
    
    const canvas = previewCanvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background color
    ctx.fillStyle = selectedColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw frame if enabled
    if (printSettings.frame) {
      ctx.strokeStyle = '#8B4513'; // Brown frame color
      ctx.lineWidth = 20;
      ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);
    }
    
    // Load and draw the image
    const img = new Image();
    img.onload = () => {
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(rotation * Math.PI / 180);
      ctx.scale(scale, scale);
      
      // Calculate dimensions to maintain aspect ratio
      const aspectRatio = img.width / img.height;
      let drawWidth = 200;
      let drawHeight = drawWidth / aspectRatio;
      
      // If height is too large, scale based on height instead
      if (drawHeight > 200) {
        drawHeight = 200;
        drawWidth = drawHeight * aspectRatio;
      }
      
      ctx.drawImage(img, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
      ctx.restore();
      
      // Add protective glossy layer if enabled
      if (printSettings.protection) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Add some shine effect
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.1)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      // Add artist signature if enabled
      if (printSettings.signature) {
        ctx.font = '20px Aref Ruqaa';
        ctx.fillStyle = '#333';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.fillText('الفنان المبدع', canvas.width - 30, canvas.height - 20);
      }
    };
    img.src = artwork.imageUrl;
  };

  const handleSaveSettings = (artwork: PrintableArtwork) => {
    setArtworks(prev => prev.map(art => 
      art.id === artwork.id
        ? {
            ...art,
            settings: {
              color: selectedColor,
              scale,
              rotation,
              position: { x: 0, y: 0 },
              frame: printSettings.frame,
              protection: printSettings.protection,
              signature: printSettings.signature,
            },
          }
        : art
    ));
    setShowPreview(false);
  };

  const handlePrint = async (artwork: PrintableArtwork) => {
    // First save the settings
    handleSaveSettings(artwork);
    
    // Show success message
    setShowSuccessMessage(true);
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccessMessage(false);
      setShowPreview(false);
    }, 3000);
  };

  const handleDeleteArtwork = (id: string) => {
    setArtworks(artworks.filter(art => art.id !== id));
    if (selectedArtwork === id) {
      setSelectedArtwork(null);
      setShowPreview(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {showSuccessMessage && (
        <motion.div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div 
            className="bg-white rounded-xl p-6 max-w-md text-center"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <motion.div
              className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring" }}
            >
              <Check className="w-8 h-8 text-green-500" />
            </motion.div>
            <h3 className="text-xl font-bold mb-2 title-font">تمت الطباعة بنجاح!</h3>
            <p className="text-gray-600 mb-4 body-font">
              تم إرسال طلب الطباعة بنجاح. سيتم تجهيز طلبك قريباً.
            </p>
          </motion.div>
        </motion.div>
      )}

      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-primary-900 title-font">استوديو الطباعة</h2>
          <p className="text-gray-600 mt-1 body-font">حول رسوماتك إلى هدايا تذكارية جميلة</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary">
            <Download className="w-5 h-5" />
            <span>تحميل التصاميم</span>
          </button>
          <button className="btn-primary">
            <Plus className="w-5 h-5" />
            <span>إضافة رسمة</span>
          </button>
        </div>
      </div>

      {/* Print Types */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {printTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setSelectedType(type.id as any)}
            className={`p-4 rounded-xl text-center transition-colors ${
              selectedType === type.id
                ? 'bg-primary-100 text-primary-900'
                : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <div className="flex flex-col items-center gap-2">
              {type.icon}
              <span className="font-medium title-font">{type.name}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Upload Area */}
      <div
        {...getRootProps()}
        className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center mb-8 cursor-pointer hover:border-primary-500 transition-colors"
      >
        <input {...getInputProps()} />
        <ImageIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <p className="text-gray-600 body-font">اسحب وأفلت الرسومات هنا أو انقر للاختيار</p>
      </div>

      {/* Artworks Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {artworks.map((artwork) => (
          <motion.div
            key={artwork.id}
            whileHover={{ scale: 1.02 }}
            className={`bg-gray-50 rounded-xl overflow-hidden ${
              selectedArtwork === artwork.id ? 'ring-2 ring-primary-500' : ''
            }`}
          >
            <div className="relative aspect-square">
              <img
                src={artwork.imageUrl}
                alt={artwork.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <div className="flex gap-2">
                  <button 
                    className="btn-primary"
                    onClick={() => handlePreview(artwork)}
                  >
                    <Eye className="w-5 h-5" />
                    <span>معاينة</span>
                  </button>
                  <button 
                    className="btn-secondary"
                    onClick={() => {
                      handlePreview(artwork);
                      setTimeout(() => handlePrint(artwork), 500);
                    }}
                  >
                    <Printer className="w-5 h-5" />
                    <span>طباعة</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold title-font">{artwork.title}</h3>
                <div className="flex gap-2">
                  <button 
                    className="p-1 hover:bg-gray-200 rounded"
                    onClick={() => handlePreview(artwork)}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    className="p-1 hover:bg-gray-200 rounded text-red-500"
                    onClick={() => handleDeleteArtwork(artwork.id)}
                  >
                    <Trash className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <span className="body-font">{artwork.dimensions} سم</span>
                <div className="flex gap-2">
                  <button className="flex items-center gap-1 text-primary-500 hover:text-primary-600">
                    <Share className="w-4 h-4" />
                  </button>
                  <button className="flex items-center gap-1 text-primary-500 hover:text-primary-600">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {showPreview && selectedArtwork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-xl p-6 max-w-4xl w-full mx-4"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold title-font">معاينة الطباعة</h3>
                <button
                  onClick={() => setShowPreview(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="relative">
                    <canvas
                      ref={previewCanvasRef}
                      width={600}
                      height={600}
                      className="w-full h-full border rounded-xl"
                    />
                    <div className="absolute top-2 right-2 bg-white bg-opacity-75 px-3 py-1 rounded-full text-sm">
                      {printSettings.frame && (
                        <span className="mr-2 text-primary-600">إطار خشبي ✓</span>
                      )}
                      {printSettings.protection && (
                        <span className="mr-2 text-primary-600">طبقة حماية ✓</span>
                      )}
                      {printSettings.signature && (
                        <span className="mr-2 text-primary-600">توقيع الفنان ✓</span>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-center gap-4 mt-4">
                    <button 
                      className="btn-secondary"
                      onClick={() => {
                        setScale(Math.max(0.5, scale - 0.1));
                        updatePreviewCanvas(artworks.find(a => a.id === selectedArtwork)!);
                      }}
                    >
                      <ZoomOut className="w-5 h-5" />
                    </button>
                    <button 
                      className="btn-secondary"
                      onClick={() => {
                        setScale(Math.min(1.5, scale + 0.1));
                        updatePreviewCanvas(artworks.find(a => a.id === selectedArtwork)!);
                      }}
                    >
                      <ZoomIn className="w-5 h-5" />
                    </button>
                    <button 
                      className="btn-secondary"
                      onClick={() => {
                        setRotation((rotation - 90) % 360);
                        updatePreviewCanvas(artworks.find(a => a.id === selectedArtwork)!);
                      }}
                    >
                      <RotateCcw className="w-5 h-5" />
                    </button>
                    <button 
                      className="btn-secondary"
                      onClick={() => {
                        setRotation((rotation + 90) % 360);
                        updatePreviewCanvas(artworks.find(a => a.id === selectedArtwork)!);
                      }}
                    >
                      <RotateCw className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1 body-font">الحجم</label>
                      <select 
                        className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        value={printSettings.size}
                        onChange={(e) => {
                          setPrintSettings({ ...printSettings, size: e.target.value });
                        }}
                      >
                        {printTypes.find(t => t.id === selectedType)?.sizes.map(size => (
                          <option key={size} value={size}>{size}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1 body-font">المادة</label>
                      <select 
                        className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        value={printSettings.material}
                        onChange={(e) => {
                          setPrintSettings({ ...printSettings, material: e.target.value });
                        }}
                      >
                        {printTypes.find(t => t.id === selectedType)?.materials.map(material => (
                          <option key={material} value={material}>{material}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1 body-font">لون الخلفية</label>
                      <div className="relative">
                        <button
                          className="w-full h-10 rounded-xl border-2"
                          style={{ backgroundColor: selectedColor }}
                          onClick={() => setShowColorPicker(!showColorPicker)}
                        />
                        {showColorPicker && (
                          <div className="absolute top-full left-0 mt-2 z-10">
                            <HexColorPicker 
                              color={selectedColor} 
                              onChange={(color) => {
                                setSelectedColor(color);
                                updatePreviewCanvas(artworks.find(a => a.id === selectedArtwork)!);
                              }}
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1 body-font">الكمية</label>
                      <input
                        type="number"
                        min="1"
                        value={printSettings.quantity}
                        onChange={(e) => setPrintSettings({ ...printSettings, quantity: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={printSettings.frame}
                          onChange={(e) => {
                            setPrintSettings({ ...printSettings, frame: e.target.checked });
                            setTimeout(() => {
                              updatePreviewCanvas(artworks.find(a => a.id === selectedArtwork)!);
                            }, 50);
                          }}
                          className="rounded text-primary-500 focus:ring-primary-500"
                        />
                        <span className="body-font">إطار خشبي</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={printSettings.protection}
                          onChange={(e) => {
                            setPrintSettings({ ...printSettings, protection: e.target.checked });
                            setTimeout(() => {
                              updatePreviewCanvas(artworks.find(a => a.id === selectedArtwork)!);
                            }, 50);
                          }}
                          className="rounded text-primary-500 focus:ring-primary-500"
                        />
                        <span className="body-font">طبقة حماية لامعة</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={printSettings.signature}
                          onChange={(e) => {
                            setPrintSettings({ ...printSettings, signature: e.target.checked });
                            setTimeout(() => {
                              updatePreviewCanvas(artworks.find(a => a.id === selectedArtwork)!);
                            }, 50);
                          }}
                          className="rounded text-primary-500 focus:ring-primary-500"
                        />
                        <span className="body-font">توقيع الفنان</span>
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1 body-font">ملاحظات إضافية</label>
                      <textarea
                        value={printSettings.notes}
                        onChange={(e) => setPrintSettings({ ...printSettings, notes: e.target.value })}
                        className="w-full px-3 py-2 border rounded-xl h-24 resize-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="أي تعليمات خاصة للطباعة..."
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 mt-6">
                    <button 
                      className="btn-secondary"
                      onClick={() => setShowPreview(false)}
                    >
                      إلغاء
                    </button>
                    <button 
                      className="btn-primary"
                      onClick={() => {
                        const artwork = artworks.find(a => a.id === selectedArtwork);
                        if (artwork) {
                          handlePrint(artwork);
                        }
                      }}
                    >
                      <Save className="w-5 h-5" />
                      <span>حفظ وطباعة</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PrintStudio;