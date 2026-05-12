import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

const PulsingSphere = ({ sentiment }) => {
  const mesh = useRef();
  
  const colors = {
    neutral: '#00D1FF',
    positive: '#00FF94',
    negative: '#FF3D00',
  };

  const currentColor = useMemo(() => new THREE.Color(colors[sentiment] || colors.neutral), [sentiment]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.x = Math.cos(t / 4) / 2;
    mesh.current.rotation.y = Math.sin(t / 4) / 2;
    mesh.current.rotation.z = Math.sin(t / 4) / 2;
    mesh.current.position.y = Math.sin(t / 1.5) / 10;
    
    // Animate color transition
    mesh.current.material.color.lerp(currentColor, 0.05);
  });

  return (
    <Sphere ref={mesh} args={[1, 64, 64]} scale={1.5}>
      <MeshDistortMaterial
        color={colors.neutral}
        attach="material"
        distort={0.4}
        speed={2}
        roughness={0}
        metalness={1}
      />
    </Sphere>
  );
};

const AICore = ({ sentiment, isListening }) => {
  return (
    <div className="w-full h-80 relative cursor-pointer">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <pointLight position={[-10, -10, -10]} color={sentiment === 'negative' ? '#ff0000' : '#00d1ff'} />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <PulsingSphere sentiment={sentiment} />
        </Float>

        {isListening && (
          <mesh scale={[2, 2, 2]}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshBasicMaterial color="#00d1ff" wireframe transparent opacity={0.1} />
          </mesh>
        )}
      </Canvas>
      
      {/* Background Glow */}
      <div 
        className="absolute inset-0 rounded-full blur-[100px] opacity-20 transition-all duration-1000"
        style={{ 
          background: sentiment === 'positive' ? '#00FF94' : sentiment === 'negative' ? '#FF3D00' : '#00D1FF',
          transform: isListening ? 'scale(1.2)' : 'scale(1)'
        }}
      />
    </div>
  );
};

export default AICore;
