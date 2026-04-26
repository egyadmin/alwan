import React, { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { motion } from 'framer-motion-3d';
import { useSpring } from '@react-spring/three';
import * as THREE from 'three';
import useSculptureStore from '../store/sculptureStore';

interface SculptureWorkspaceProps {
  currentLevel: number;
  onProgress: (progress: number) => void;
}

const Clay = ({ vertices, onUpdate }) => {
  const meshRef = useRef<THREE.Mesh>();
  const { toolSize, toolStrength, selectedTool, toolColor } = useSculptureStore();

  const handlePointerDown = (e) => {
    e.stopPropagation();
    const { point, face } = e.intersections[0];
    if (!face || !meshRef.current) return;

    const normal = face.normal.clone();
    deformMesh(point, normal);
  };

  const deformMesh = (point: THREE.Vector3, normal: THREE.Vector3) => {
    if (!meshRef.current) return;

    const positions = meshRef.current.geometry.attributes.position;
    const newVertices = new Float32Array(positions.array);

    for (let i = 0; i < positions.count; i++) {
      const vertex = new THREE.Vector3(
        positions.getX(i),
        positions.getY(i),
        positions.getZ(i)
      );

      const distance = point.distanceTo(vertex);
      if (distance < toolSize) {
        const influence = Math.pow(1 - distance / toolSize, 2);
        const deformation = normal.clone().multiplyScalar(
          influence * toolStrength * (selectedTool === 'chisel' ? -1 : 1)
        );
        
        vertex.add(deformation);
        newVertices[i * 3] = vertex.x;
        newVertices[i * 3 + 1] = vertex.y;
        newVertices[i * 3 + 2] = vertex.z;
      }
    }

    onUpdate(newVertices);
  };

  return (
    <mesh
      ref={meshRef}
      onPointerDown={handlePointerDown}
      onPointerMove={(e) => e.buttons === 1 && handlePointerDown(e)}
    >
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={vertices.length / 3}
          array={vertices}
          itemSize={3}
        />
      </bufferGeometry>
      <meshStandardMaterial
        color={toolColor}
        roughness={0.7}
        metalness={0.3}
        flatShading
      />
    </mesh>
  );
};

const ToolPreview = ({ position, tool }) => {
  const { toolSize } = useSculptureStore();
  const [spring, api] = useSpring(() => ({
    scale: 1,
    rotation: [0, 0, 0],
    config: { mass: 1, tension: 180, friction: 12 },
  }));

  React.useEffect(() => {
    api.start({
      scale: 1.2,
      rotation: [0, Math.PI * 2, 0],
    });
  }, [tool]);

  return (
    <motion.mesh
      position={position}
      scale={spring.scale}
      rotation={spring.rotation}
    >
      {tool === 'chisel' ? (
        <cylinderGeometry args={[toolSize * 0.2, toolSize * 0.1, toolSize * 2]} />
      ) : (
        <sphereGeometry args={[toolSize]} />
      )}
      <meshStandardMaterial
        color="#FFD700"
        metalness={0.8}
        roughness={0.2}
        emissive="#FFD700"
        emissiveIntensity={0.5}
      />
    </motion.mesh>
  );
};

const SculptureWorkspace: React.FC<SculptureWorkspaceProps> = ({
  currentLevel,
  onProgress,
}) => {
  const {
    vertices,
    updateVertices,
    addToHistory,
    selectedTool,
  } = useSculptureStore();

  const handleVerticesUpdate = (newVertices: Float32Array) => {
    updateVertices(newVertices);
    addToHistory(newVertices);
    
    // Calculate progress based on deformation amount
    const deformationAmount = calculateDeformation(newVertices);
    onProgress(Math.min(100, deformationAmount * 100));
  };

  const calculateDeformation = (vertices: Float32Array) => {
    // Simple deformation calculation
    let totalDeformation = 0;
    for (let i = 0; i < vertices.length; i += 3) {
      totalDeformation += Math.abs(vertices[i] - vertices[i + 1] - vertices[i + 2]);
    }
    return totalDeformation / vertices.length;
  };

  return (
    <div className="w-full h-[600px] bg-gray-100 rounded-lg overflow-hidden">
      <Canvas shadows>
        <Suspense fallback={null}>
          <PerspectiveCamera
            makeDefault
            position={[0, 2, 5]}
            fov={50}
          />
          
          <Environment preset="sunset" />
          
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[5, 5, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />

          <Physics>
            <Clay
              vertices={vertices}
              onUpdate={handleVerticesUpdate}
            />
          </Physics>

          <ContactShadows
            opacity={0.5}
            scale={10}
            blur={1}
            far={10}
            resolution={256}
            color="#000000"
          />

          <ToolPreview
            position={[0, 2, 0]}
            tool={selectedTool}
          />

          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={2}
            maxDistance={10}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default SculptureWorkspace;