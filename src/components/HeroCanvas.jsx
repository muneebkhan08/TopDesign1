import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import FluidBeam from './FluidBeam';

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ 
        antialias: false, 
        powerPreference: 'high-performance',
        alpha: true,
      }}
      style={{ background: 'transparent' }}
    >
      <color attach="background" args={['#000000']} />
      
      <Suspense fallback={null}>
        <FluidBeam />
      </Suspense>

      <EffectComposer disableNormalPass multisampling={0}>
        {/* Wide atmospheric glow — cinematic volumetric bloom */}
        <Bloom 
          luminanceThreshold={0.2}
          mipmapBlur
          intensity={2.4}
          radius={0.7}
          levels={6}
        />
        {/* Tight core bloom — keeps the hot center blinding */}
        <Bloom
          luminanceThreshold={0.7}
          mipmapBlur
          intensity={1.2}
          radius={0.3}
          levels={4}
        />
        <Noise opacity={0.015} />
        <Vignette offset={0.25} darkness={0.7} />
      </EffectComposer>
    </Canvas>
  );
}
