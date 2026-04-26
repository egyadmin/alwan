import React, { useState, useRef, Suspense, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronLeft, Save, Undo, Redo, Download, Camera, Eye, EyeOff, ZoomIn, ZoomOut, RotateCw, RotateCcw, Hammer, Brush, Eraser } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import useSculptureStore from '../store/sculptureStore';

// Custom Chisel icon since it's not in lucide-react
const Chisel = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6l6 6" />
    <path d="M14 4l-4 2 -2 4 8 8 2-4 2-4" />
    <path d="M14 18l-2 2" />
    <path d="M19 3l2 2" />
  </svg>
);

// Stone model component
const StoneModel = ({ toolSize, toolStrength, selectedTool, position, rotation }) => {
  const meshRef = useRef();
  const { vertices, updateVertices, addToHistory } = useSculptureStore();
  const [isDeforming, setIsDeforming] = useState(false);
  const lastDeformPoint = useRef(null);
  const deformTimeout = useRef(null);

  // Create initial stone geometry if not already created
  useEffect(() => {
    if (!vertices || vertices.length === 0) {
      // Create a stone-like geometry
      const geometry = new THREE.SphereGeometry(1.5, 32, 32);
      
      // Make it more stone-like by adding noise to vertices
      const positions = geometry.attributes.position;
      const newVertices = new Float32Array(positions.array);
      
      for (let i = 0; i < positions.count; i++) {
        const vertex = new THREE.Vector3(
          positions.getX(i),
          positions.getY(i),
          positions.getZ(i)
        );
        
        // Add random displacement to make it look like a rough stone
        const noise = 0.2;
        vertex.x += (Math.random() - 0.5) * noise;
        vertex.y += (Math.random() - 0.5) * noise;
        vertex.z += (Math.random() - 0.5) * noise;
        
        newVertices[i * 3] = vertex.x;
        newVertices[i * 3 + 1] = vertex.y;
        newVertices[i * 3 + 2] = vertex.z;
      }
      
      updateVertices(newVertices);
      addToHistory(newVertices);
    }
  }, []);

  // Stone material with realistic texture
  const stoneMaterial = new THREE.MeshStandardMaterial({
    color: '#8B7355',
    roughness: 0.8,
    metalness: 0.1,
    flatShading: true,
  });

  const handlePointerDown = (e) => {
    e.stopPropagation();
    setIsDeforming(true);
    lastDeformPoint.current = null;
  };

  const handlePointerUp = (e) => {
    e.stopPropagation();
    setIsDeforming(false);
    
    if (deformTimeout.current) {
      clearTimeout(deformTimeout.current);
      deformTimeout.current = null;
    }
    
    // Add current state to history
    if (meshRef.current) {
      const positions = meshRef.current.geometry.attributes.position;
      addToHistory(new Float32Array(positions.array));
    }
    
    lastDeformPoint.current = null;
  };

  const handlePointerMove = (e) => {
    if (!isDeforming || !meshRef.current) return;
    
    const intersects = e.intersections;
    if (intersects.length > 0) {
      const point = intersects[0].point;
      const normal = intersects[0].face?.normal || new THREE.Vector3();
      deform(point, normal);
    }
  };

  const deform = (point, normal) => {
    if (!meshRef.current || !isDeforming) return;

    const positions = meshRef.current.geometry.attributes.position;
    const newVertices = new Float32Array(positions.array);
    const toolEffect = getToolEffect(selectedTool);

    if (lastDeformPoint.current && lastDeformPoint.current.distanceTo(point) < 0.01) {
      return;
    }
    lastDeformPoint.current = point.clone();

    for (let i = 0; i < positions.count; i++) {
      const vertex = new THREE.Vector3(
        positions.getX(i),
        positions.getY(i),
        positions.getZ(i)
      );

      const distance = point.distanceTo(vertex);
      if (distance < toolEffect.radius) {
        const influence = Math.pow(1 - distance / toolEffect.radius, 2);
        const deformation = normal.clone().multiplyScalar(
          influence * toolEffect.strength * toolEffect.direction
        );
        
        vertex.add(deformation);
        newVertices[i * 3] = vertex.x;
        newVertices[i * 3 + 1] = vertex.y;
        newVertices[i * 3 + 2] = vertex.z;
      }
    }

    updateVertices(newVertices);
    positions.array = newVertices;
    positions.needsUpdate = true;
    meshRef.current.geometry.computeVertexNormals();
  };

  const getToolEffect = (tool) => {
    switch (tool) {
      case 'chisel':
        return {
          radius: toolSize * 0.5,
          strength: toolStrength * 1.5,
          direction: -1, // Carve inward
        };
      case 'hammer':
        return {
          radius: toolSize * 1.5,
          strength: toolStrength * 3,
          direction: -1, // Carve inward with larger impact
        };
      case 'brush':
        return {
          radius: toolSize * 0.8,
          strength: toolStrength * 0.8,
          direction: 1, // Smooth outward
        };
      case 'eraser':
        return {
          radius: toolSize * 1.0,
          strength: toolStrength * 2,
          direction: 1, // Restore outward
        };
      default:
        return {
          radius: toolSize,
          strength: toolStrength,
          direction: -1,
        };
    }
  };

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerMove={handlePointerMove}
      castShadow
      receiveShadow
    >
      <bufferGeometry attach="geometry">
        {vertices && vertices.length > 0 && (
          <bufferAttribute
            attach="attributes-position"
            count={vertices.length / 3}
            array={vertices}
            itemSize={3}
          />
        )}
      </bufferGeometry>
      <meshStandardMaterial
        color="#8B7355"
        roughness={0.8}
        metalness={0.1}
        flatShading={true}
      />
    </mesh>
  );
};

// Tool visualization component
const ToolPreview = ({ position, tool, size }) => {
  const meshRef = useRef();
  
  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.lookAt(0, 0, 0);
    }
  }, [position]);

  const getToolGeometry = () => {
    switch (tool) {
      case 'chisel':
        return <cylinderGeometry args={[0.05, 0.02, 0.3]} />;
      case 'hammer':
        return <boxGeometry args={[0.15, 0.15, 0.15]} />;
      case 'brush':
        return <coneGeometry args={[0.05, 0.2, 32]} />;
      case 'eraser':
        return <sphereGeometry args={[0.08, 16, 16]} />;
      default:
        return <sphereGeometry args={[0.05]} />;
    }
  };

  return (
    <mesh ref={meshRef} position={position}>
      {getToolGeometry()}
      <meshStandardMaterial 
        color="#FFD700" 
        metalness={0.8} 
        roughness={0.2}
        emissive="#FFD700"
        emissiveIntensity={0.5}
      />
    </mesh>
  );
};

// Main scene component
const Scene = ({ toolSize, toolStrength, selectedTool }) => {
  const [toolPosition, setToolPosition] = useState([2, 0, 0]);
  
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1}
        castShadow
      />
      <StoneModel
        toolSize={toolSize}
        toolStrength={toolStrength}
        selectedTool={selectedTool}
        position={[0, 0, 0]}
        rotation={[0, 0, 0]}
      />
      <ToolPreview 
        position={toolPosition} 
        tool={selectedTool}
        size={toolSize}
      />
      <ContactShadows
        opacity={0.5}
        scale={10}
        blur={1}
        far={10}
        resolution={256}
        color="#000000"
      />
      <gridHelper args={[10, 10, '#888888', '#444444']} position={[0, -2, 0]} />
    </>
  );
};

const SculptureStudio = () => {
  const [selectedTool, setSelectedTool] = useState('chisel');
  const [toolSize, setToolSize] = useState(0.2);
  const [toolStrength, setToolStrength] = useState(0.1);
  const [showGrid, setShowGrid] = useState(true);
  const [cameraPosition, setCameraPosition] = useState([0, 0, 5]);
  const { undo, redo, canUndo, canRedo } = useSculptureStore();
  const canvasRef = useRef(null);

  const tools = [
    { id: 'chisel', name: 'إزميل', icon: <Chisel />, description: 'لنحت التفاصيل الدقيقة في الحجر' },
    { id: 'hammer', name: 'مطرقة', icon: <Hammer className="w-6 h-6" />, description: 'لتشكيل الأجزاء الكبيرة من الحجر' },
    { id: 'brush', name: 'فرشاة', icon: <Brush className="w-6 h-6" />, description: 'لتنعيم سطح الحجر وإزالة الخشونة' },
    { id: 'eraser', name: 'إعادة', icon: <Eraser className="w-6 h-6" />, description: 'لإعادة الحجر إلى شكله الأصلي' },
  ];

  const captureScreenshot = () => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const link = document.createElement('a');
      link.download = 'stone-sculpture.png';
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-lg p-3 md:p-6"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-4 md:mb-8 mobile-page-header">
          <div>
            <h1 className="text-xl md:text-3xl font-bold text-primary-900 title-font">استوديو النحت على الحجر</h1>
            <p className="text-sm text-gray-600 mt-1 body-font hidden md:block">اكتشف فن النحت النبطي من خلال تجربة تفاعلية ثلاثية الأبعاد</p>
          </div>
          <div className="flex flex-wrap gap-2 mobile-btn-row">
            <button 
              className={`btn-secondary ${!canUndo && 'opacity-50 cursor-not-allowed'}`}
              onClick={undo}
              disabled={!canUndo}
            >
              <Undo className="w-5 h-5" />
              <span>تراجع</span>
            </button>
            <button 
              className={`btn-secondary ${!canRedo && 'opacity-50 cursor-not-allowed'}`}
              onClick={redo}
              disabled={!canRedo}
            >
              <Redo className="w-5 h-5" />
              <span>إعادة</span>
            </button>
            <button 
              className="btn-secondary"
              onClick={captureScreenshot}
            >
              <Camera className="w-5 h-5" />
              <span>التقاط</span>
            </button>
            <button className="btn-primary">
              <Save className="w-5 h-5" />
              <span>حفظ</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          <div className="md:col-span-3 bg-gray-50 rounded-lg p-3 md:p-4 order-2 md:order-1">
            <h3 className="text-lg font-semibold mb-4 title-font">أدوات النحت</h3>
            <div className="space-y-3">
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setSelectedTool(tool.id)}
                  className={`w-full p-3 rounded-md transition-colors ${
                    selectedTool === tool.id ? 'bg-primary-100 text-primary-900' : 'hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {tool.icon}
                    <span className="body-font">{tool.name}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1 text-right body-font">
                    {tool.description}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 body-font">
                  حجم الأداة
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.1"
                  value={toolSize}
                  onChange={(e) => setToolSize(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 body-font">
                  قوة التأثير
                </label>
                <input
                  type="range"
                  min="0.01"
                  max="0.5"
                  step="0.01"
                  value={toolStrength}
                  onChange={(e) => setToolStrength(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            <div className="mt-6 bg-primary-50 rounded-lg p-4">
              <h4 className="font-semibold mb-2 title-font">نصائح النحت</h4>
              <ul className="space-y-2 text-sm text-gray-600 body-font">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5" />
                  <span>استخدم الإزميل لنحت التفاصيل الدقيقة</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5" />
                  <span>استخدم المطرقة لتشكيل الأجزاء الكبيرة</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5" />
                  <span>استخدم الفرشاة لتنعيم السطح</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5" />
                  <span>اضغط واسحب على سطح الحجر للنحت</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-6 order-1 md:order-2">
            <div className="bg-gray-100 rounded-lg p-2 md:p-4 min-h-[320px] md:min-h-[600px] relative">
              <div className="absolute top-4 right-4 z-10 flex gap-2">
                <button 
                  className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                  onClick={() => {
                    const newPos = cameraPosition.map(p => p * 0.8);
                    setCameraPosition(newPos);
                  }}
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
                <button 
                  className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                  onClick={() => {
                    const newPos = cameraPosition.map(p => p * 1.2);
                    setCameraPosition(newPos);
                  }}
                >
                  <ZoomOut className="w-5 h-5" />
                </button>
                <button 
                  className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                >
                  <RotateCw className="w-5 h-5" />
                </button>
              </div>

              <Canvas 
                ref={canvasRef}
                shadows 
                camera={{ position: [0, 0, 5], fov: 50 }}
              style={{ width: '100%', height: '100%', minHeight: '300px' }}
                dpr={[1, 2]}
              >
                <Suspense fallback={null}>
                  <Scene
                    toolSize={toolSize}
                    toolStrength={toolStrength}
                    selectedTool={selectedTool}
                  />
                  <OrbitControls
                    enablePan={true}
                    enableZoom={true}
                    enableRotate={true}
                    minDistance={2}
                    maxDistance={10}
                  />
                  <Environment preset="sunset" />
                </Suspense>
              </Canvas>
            </div>
          </div>

          <div className="md:col-span-3 bg-gray-50 rounded-lg p-3 md:p-4 order-3">
            <h3 className="text-lg font-semibold mb-4 title-font">فن النحت النبطي</h3>
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <h4 className="font-semibold mb-2 title-font">الزخارف النبطية</h4>
                <p className="text-sm text-gray-600 body-font">
                  تميز الفن النبطي بالنحت على الحجر وإنشاء واجهات معمارية مزخرفة بدقة عالية، خاصة في مدائن صالح.
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <h4 className="font-semibold mb-2 title-font">تقنيات النحت</h4>
                <p className="text-sm text-gray-600 body-font">
                  استخدم النبطيون أدوات مختلفة للنحت، من الإزميل الدقيق للتفاصيل الصغيرة إلى المطارق الكبيرة لتشكيل الكتل الحجرية.
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <h4 className="font-semibold mb-2 title-font">العناصر المعمارية</h4>
                <p className="text-sm text-gray-600 body-font">
                  تضمنت العناصر المعمارية النبطية الأعمدة والتيجان والزخارف النباتية والهندسية المنحوتة بدقة في الحجر.
                </p>
              </div>
            </div>
            
            <div className="mt-6">
              <h4 className="font-semibold mb-2 title-font">مراحل النحت</h4>
              <ol className="space-y-2 text-sm text-gray-600 body-font">
                <li className="flex items-start gap-2">
                  <span className="font-bold">1.</span>
                  <span>تحديد الشكل الأساسي باستخدام المطرقة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">2.</span>
                  <span>نحت التفاصيل الرئيسية باستخدام الإزميل</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">3.</span>
                  <span>إضافة الزخارف الدقيقة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">4.</span>
                  <span>تنعيم السطح وإزالة الخشونة</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SculptureStudio;