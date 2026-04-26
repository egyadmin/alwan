import React, { useState, useRef, Suspense, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronLeft, Save, Undo, Redo, Download, Camera, Eye, EyeOff, ZoomIn, ZoomOut, RotateCw, RotateCcw } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, useGLTF, Text, Environment, Effects } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette, DotScreen, HueSaturation } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { useSpring, animated } from '@react-spring/three';
import * as THREE from 'three';
import useSculptureStore from '../store/sculptureStore';

// ... rest of the imports remain the same ...

function Clay({ toolSize, toolStrength, selectedTool, initialGeometry, position, rotation }) {
  const meshRef = useRef();
  const materialRef = useRef();
  
  // Stone material properties
  const stoneTexture = useMemo(() => {
    const texture = new THREE.TextureLoader().load('/textures/stone_normal.jpg');
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(4, 4);
    return texture;
  }, []);

  const stoneMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#8B7355',
      roughness: 0.8,
      metalness: 0.1,
      normalMap: stoneTexture,
      normalScale: new THREE.Vector2(0.5, 0.5),
      flatShading: true,
    });
  }, [stoneTexture]);

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.geometry.computeVertexNormals();
      meshRef.current.material = stoneMaterial;
    }
  }, [stoneMaterial]);

  // ... rest of the Clay component implementation ...

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <primitive object={initialGeometry} />
      <primitive object={stoneMaterial} ref={materialRef} />
    </mesh>
  );
}

function Scene({ toolSize, toolStrength, selectedTool, currentLevel }) {
  return (
    <>
      <Environment preset="sunset" />
      
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      
      <Effects>
        <EffectComposer>
          <Bloom
            intensity={0.5}
            luminanceThreshold={0.9}
            luminanceSmoothing={0.025}
          />
          <Noise opacity={0.02} />
          <Vignette eskil={false} offset={0.1} darkness={0.5} />
          <DotScreen
            blendFunction={BlendFunction.NORMAL}
            angle={Math.PI * 0.5}
            scale={1}
          />
          <HueSaturation
            hue={0}
            saturation={-0.15}
          />
        </EffectComposer>
      </Effects>

      <Clay 
        toolSize={toolSize}
        toolStrength={toolStrength}
        selectedTool={selectedTool}
        initialGeometry={currentLevel.model.geometry}
        position={new THREE.Vector3(...currentLevel.model.position)}
        rotation={new THREE.Euler(...currentLevel.model.rotation)}
      />
    </>
  );
}

// ... rest of the SculptureStudio component implementation remains the same ...