// components/FrontStars.jsx
import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export function Stars({ count = 1000 }) {
  const starsRef = useRef();

  // Create star positions
  const positions = useMemo(() => {
    const positions = [];
    for (let i = 0; i < count; i++) {
      positions.push(
        (Math.random() - 0.5) * 2000, // x (-1000 to 1000)
        (Math.random() - 0.5) * 2000, // y (-1000 to 1000)
        -Math.random() * 1000 - 100    // z (-100 to -1100)
      );
    }
    return new Float32Array(positions);
  }, [count]);

  // Create star sizes
  const sizes = useMemo(() => {
    const sizes = [];
    for (let i = 0; i < count; i++) {
      sizes.push(Math.random() * 2 + 1); // Size between 1 and 3
    }
    return new Float32Array(sizes);
  }, [count]);

  // Animation
  useGSAP(() => {
    if (starsRef.current) {
      gsap.to(starsRef.current.rotation, {
        y: Math.PI * 2,
        duration: 200,
        repeat: -1,
        ease: "none"
      });
    }
  }, []);

  return (
    <points ref={starsRef} renderOrder={999}>
      <bufferGeometry attach="geometry">
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          array={sizes}
          count={sizes.length}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        attach="material"
        size={2}
        scale={2}
        sizeAttenuation={true}
        color={0xfff000}
        transparent
        opacity={0.8}
        alphaTest={0.01}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}