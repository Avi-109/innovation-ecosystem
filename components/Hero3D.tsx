
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

// Manually define Three.js elements as variables to bypass JSX intrinsic element type errors
const Group = 'group' as any;
const Points = 'points' as any;
const BufferGeometry = 'bufferGeometry' as any;
const BufferAttribute = 'bufferAttribute' as any;
const PointsMaterial = 'pointsMaterial' as any;
const AmbientLight = 'ambientLight' as any;
const PointLight = 'pointLight' as any;

const FloatingNodes = () => {
  const nodes = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      ] as [number, number, number],
      size: Math.random() * 0.5 + 0.2,
      speed: Math.random() * 0.5 + 0.2,
      color: ['#E0C3FC', '#8EC5FC', '#C3FBD8', '#FDE2E4'][Math.floor(Math.random() * 4)]
    }));
  }, []);

  return (
    <Group>
      {nodes.map((node, i) => (
        <Float key={i} speed={node.speed} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[node.size, 32, 32]} position={node.position}>
            <MeshDistortMaterial
              color={node.color}
              speed={2}
              distort={0.4}
              radius={node.size}
            />
          </Sphere>
        </Float>
      ))}
    </Group>
  );
};

const Background = () => {
  const meshRef = useRef<THREE.Points>(null!);
  
  const particlesCount = 2000;
  const positions = useMemo(() => {
    const pos = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Safety check for mesh ref to prevent property access errors
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.05;
      meshRef.current.rotation.x = time * 0.03;
    }
  });

  return (
    <Points ref={meshRef}>
      <BufferGeometry>
        <BufferAttribute
          attach="attributes-position"
          count={particlesCount}
          array={positions}
          itemSize={3}
        />
      </BufferGeometry>
      <PointsMaterial
        size={0.02}
        color="#a855f7"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </Points>
  );
};

export const Hero3D: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <AmbientLight intensity={0.5} />
        <PointLight position={[10, 10, 10]} />
        <FloatingNodes />
        <Background />
      </Canvas>
    </div>
  );
};
