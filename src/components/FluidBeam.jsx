import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* ═══════════════════════════════════════════════════════════════
   CINEMATIC FOCUSED BEAM + LIQUID SPLASH
   
   A thin, laser-like beam of luminous energy descending from the
   top. When it impacts the dashboard surface (~y=-3.8), the energy
   disperses horizontally like liquid splashing, wrapping golden-amber
   light along the edges.
═══════════════════════════════════════════════════════════════ */

const noiseGLSL = `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(
    i.z+vec4(0.0,i1.z,i2.z,1.0))
    +i.y+vec4(0.0,i1.y,i2.y,1.0))
    +i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

// ──────────────── BEAM VERTEX SHADER ────────────────
const vertexShader = `
uniform float uTime;
varying vec2 vUv;
varying vec3 vPos;
${noiseGLSL}
void main() {
  vUv = uv;
  vec3 pos = position;
  
  // Very subtle, organic sway — beam stays thin and focused
  float sway = snoise(vec3(pos.y * 0.2 - uTime * 0.4, uTime * 0.15, 0.0)) * 0.15;
  float microSway = snoise(vec3(pos.y * 0.8, uTime * 0.6, 3.0)) * 0.05;
  pos.x += sway + microSway;
  
  // Tiny z-wobble for depth
  pos.z += snoise(vec3(pos.y * 0.3, uTime * 0.2, 7.0)) * 0.1;
  
  vPos = pos;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

// ──────────────── BEAM FRAGMENT SHADER ────────────────
const fragmentShader = `
uniform float uTime;
varying vec2 vUv;
varying vec3 vPos;
${noiseGLSL}

void main() {
  vec2 uv = vUv;
  float centerDist = abs(uv.x - 0.5);

  // ── IMPACT ZONE: bottom ~18% — wider for dramatic kinetic splash ──
  float impactZone = smoothstep(0.18, 0.0, uv.y);
  float deepImpact = smoothstep(0.07, 0.0, uv.y);

  // ── 1) HAIR-THIN CORE — blinding white laser ──
  float coreW = 0.012 + snoise(vec3(uv.y * 6.0, uTime * 1.0, 0.0)) * 0.003;
  float core = exp(-(centerDist * centerDist) / (coreW * coreW));
  core = pow(core, 1.1);

  // ── 2) INNER HOT GLOW — tight blue-white ──
  float innerW = 0.038 + snoise(vec3(uv.y * 4.0, uTime * 0.7, 5.0)) * 0.008;
  float inner = exp(-(centerDist * centerDist) / (innerW * innerW));

  // ── 3) MEDIUM GLOW — blue-violet halo, wider ──
  float midW = 0.11 + snoise(vec3(uv.y * 2.5, uTime * 0.4, 10.0)) * 0.025;
  float mid = exp(-(centerDist * centerDist) / (midW * midW));

  // ── 4) WIDE OUTER ATMOSPHERE ──
  float outerW = 0.24;
  float outer = exp(-(centerDist * centerDist) / (outerW * outerW)) * 0.15;

  // ── 5) ULTRA-WIDE CORONA — soft purple atmospheric haze ──
  float coronaW = 0.40;
  float corona = exp(-(centerDist * centerDist) / (coronaW * coronaW)) * 0.07;

  // ── 6) SPLASH SPREAD — horizontal liquid dispersion at impact ──
  float splashWidth = 0.75 * impactZone;
  float splashGlow = impactZone * exp(-(centerDist * centerDist) / (max(0.01, splashWidth * splashWidth)));

  // Splash waves — rippling energy spreading outward from impact
  float wave1 = sin(centerDist * 20.0 - uTime * 3.0) * 0.5 + 0.5;
  float wave2 = sin(centerDist * 35.0 - uTime * 5.0 + 1.5) * 0.5 + 0.5;
  float wave3 = sin(centerDist * 50.0 - uTime * 7.0 + 3.0) * 0.5 + 0.5;
  float splashRipple = (wave1 * 0.45 + wave2 * 0.35 + wave3 * 0.2) * impactZone * smoothstep(0.0, 0.1, centerDist);

  // ── 7) BRANCHING TENDRILS — organic rivulets like water on a flat surface ──
  float t1 = snoise(vec3(uv.x * 10.0, uTime * 1.2, uv.y * 6.0));
  float t2 = snoise(vec3(uv.x * 20.0 + 3.0, uTime * 0.9, uv.y * 12.0));
  float t3 = snoise(vec3(uv.x * 35.0 + 7.0, uTime * 1.5, uv.y * 22.0));
  float tendrils = (max(0.0, t1) * 0.55 + max(0.0, t2) * 0.3 + max(0.0, t3) * 0.15) * impactZone;

  // ── 8) SURFACE FILM — molten light spreading flat across the dashboard top ──
  float filmSpread = deepImpact * smoothstep(0.5, 0.0, centerDist) * 0.9;
  float filmNoise = snoise(vec3(uv.x * 8.0, uv.y * 5.0 + uTime * 0.3, uTime * 0.2));
  filmSpread *= (0.6 + filmNoise * 0.4);

  // ── Flowing texture along beam body ──
  float flowNoise = snoise(vec3(uv.x * 12.0, uv.y * 8.0 - uTime * 1.5, uTime * 0.3));

  // ── VERTICAL FADES ──
  float topFade = smoothstep(1.0, 0.85, uv.y);
  float botBrighten = 1.0 + impactZone * 3.5;

  // ── COLOR PALETTE ──
  vec3 coreColor   = vec3(1.0, 1.0, 1.0);
  vec3 innerColor  = vec3(0.75, 0.88, 1.0);
  vec3 blueColor   = vec3(0.15, 0.4, 1.0);
  vec3 violetColor = vec3(0.5, 0.2, 0.95);
  vec3 deepPurple  = vec3(0.3, 0.1, 0.6);
  vec3 amberColor  = vec3(1.0, 0.7, 0.2);
  vec3 warmWhite   = vec3(1.0, 0.92, 0.78);
  vec3 hotBlue     = vec3(0.6, 0.85, 1.0);

  float colorShift = snoise(vec3(uv.y * 2.0, uTime * 0.35, 20.0)) * 0.5 + 0.5;
  vec3 plasmaColor = mix(blueColor, violetColor, colorShift);
  vec3 coronaColor = mix(deepPurple, blueColor, 0.3);

  // Splash color: hot white-blue center fading to amber at edges
  vec3 splashCenterCol = mix(hotBlue, warmWhite, core * 0.5);
  vec3 splashColor = mix(amberColor, splashCenterCol, smoothstep(0.3, 0.0, centerDist));

  // ── ASSEMBLE ──
  vec3 beam = vec3(0.0);

  // Beam body
  beam += coronaColor * corona;
  beam += plasmaColor * outer;
  beam += plasmaColor * mid * 0.6 * (1.0 + flowNoise * 0.15);
  beam += innerColor * inner * 1.2;
  beam += coreColor * core * 3.8;

  // Kinetic impact splash
  beam += splashColor * splashGlow * 3.5;
  beam += amberColor * splashRipple * 0.55;
  beam += mix(amberColor, hotBlue, 0.3) * tendrils * 0.9;
  beam += hotBlue * filmSpread * 1.6;

  beam *= topFade * botBrighten;

  // ── ALPHA ──
  float alpha = max(core, inner * 0.7);
  alpha = max(alpha, mid * 0.5);
  alpha = max(alpha, splashGlow * 0.9);
  alpha += outer;
  alpha += corona * 0.5;
  alpha += splashRipple * 0.3 * impactZone;
  alpha += tendrils * 0.45;
  alpha += filmSpread * 0.6;
  alpha *= topFade;
  alpha = clamp(alpha, 0.0, 1.0);

  gl_FragColor = vec4(beam, alpha);
}
`;

// ──────────────── PARTICLE SYSTEM ────────────────
const particleVS = `
uniform float uTime;
attribute float aSize;
attribute float aRandom;
varying float vAlpha;
varying float vRandom;
void main() {
  vec3 pos = position;
  pos.x += sin(uTime * 0.2 + aRandom * 6.28) * 0.2;
  pos.y += cos(uTime * 0.15 + aRandom * 3.14) * 0.15 - uTime * 0.03;
  pos.z += sin(uTime * 0.1 + aRandom * 4.0) * 0.15;
  pos.y = mod(pos.y + 8.0, 16.0) - 8.0;
  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = aSize * (180.0 / -mvPos.z);
  gl_Position = projectionMatrix * mvPos;
  float dist = length(pos.xz);
  vAlpha = smoothstep(10.0, 2.0, dist) * (0.15 + aRandom * 0.25);
  vRandom = aRandom;
}
`;
const particleFS = `
varying float vAlpha;
varying float vRandom;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d) * vAlpha;
  vec3 col = mix(vec3(0.5, 0.65, 1.0), vec3(0.8, 0.75, 1.0), vRandom);
  gl_FragColor = vec4(col, a);
}
`;

// ──────────────── SPLASH WAVE RING (horizontal spread at impact) ────────────────
const splashVS = `
uniform float uTime;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
const splashFS = `
uniform float uTime;
varying vec2 vUv;
${noiseGLSL}
void main() {
  vec2 uv = vUv;
  vec2 center = vec2(0.5, 0.5);
  float dist = length(uv - center);
  float angle = atan(uv.y - 0.5, uv.x - 0.5);

  // Multi-ring pulsing waves spreading outward
  float ring1 = smoothstep(0.025, 0.0, abs(dist - mod(uTime * 0.15, 0.6))) * 0.7;
  float ring2 = smoothstep(0.018, 0.0, abs(dist - mod(uTime * 0.12 + 0.2, 0.55))) * 0.5;
  float ring3 = smoothstep(0.012, 0.0, abs(dist - mod(uTime * 0.18 + 0.4, 0.5))) * 0.35;

  // Bright central impact glow
  float centralGlow = exp(-dist * dist / 0.006) * 2.5;

  // Branching rivulets radiating outward — organic water-like spread
  float rivuletNoise = snoise(vec3(angle * 5.0, dist * 10.0, uTime * 0.6));
  float rivulets = max(0.0, rivuletNoise) * smoothstep(0.45, 0.04, dist) * 0.85;

  // Fine tendrils — small-scale branching
  float fineNoise = snoise(vec3(angle * 12.0 + 5.0, dist * 18.0, uTime * 0.9));
  float fineTendrils = max(0.0, fineNoise) * smoothstep(0.35, 0.08, dist) * 0.35;

  // Molten surface film — flat luminous spread
  float film = smoothstep(0.28, 0.0, dist) * 0.5;
  float filmTex = snoise(vec3(uv * 7.0, uTime * 0.35));
  film *= (0.65 + filmTex * 0.35);

  // Warm → cool color transition
  vec3 hotColor  = vec3(0.85, 0.92, 1.0);
  vec3 warmColor = vec3(1.0, 0.7, 0.2);
  vec3 coolColor = vec3(0.25, 0.45, 1.0);
  vec3 col = mix(warmColor, coolColor, smoothstep(0.08, 0.4, dist));
  col = mix(hotColor, col, smoothstep(0.0, 0.04, dist));

  float intensity = centralGlow + ring1 + ring2 + ring3 + rivulets + fineTendrils + film;
  float alpha = intensity * smoothstep(0.5, 0.06, dist);

  gl_FragColor = vec4(col * intensity, alpha);
}
`;

// ──────────────── SMOKE EFFECT (Illuminated by ground splash) ────────────────
const smokeVS = `
uniform float uTime;
varying vec2 vUv;
varying vec3 vPos;
void main() {
  vUv = uv;
  vec3 pos = position;
  pos.x += snoise(vec3(pos.y * 2.0, uTime * 0.2, 0.0)) * 0.3;
  vPos = pos;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;
const smokeFS = `
uniform float uTime;
varying vec2 vUv;
varying vec3 vPos;
${noiseGLSL}
void main() {
  vec2 uv = vUv;
  vec2 center = vec2(0.5, 0.5);
  
  // Drift and swell
  vec2 noiseUv = uv * 3.0 + vec2(snoise(vec3(uv.y * 4.0, uTime * 0.1, 0.0)) * 0.2, -uTime * 0.15);
  
  float dist = length(uv - vec2(0.5, 0.2));
  
  // Soft, diffuse cloud shape centered near bottom impact
  float smokeMask = smoothstep(0.5, 0.05, dist);
  
  // Layered noise for smoke texture
  float n1 = snoise(vec3(noiseUv * 2.0, uTime * 0.2));
  float n2 = snoise(vec3(noiseUv * 4.0 - 1.0, uTime * 0.3));
  float noise = max(0.0, n1 * 0.6 + n2 * 0.4);
  
  // Color blending (dark smoke illuminated by bright amber/blue splash from below)
  vec3 ambientSmoke = vec3(0.01, 0.02, 0.03); 
  vec3 splashGlow = vec3(1.0, 0.6, 0.2); // Golden amber
  vec3 hotCore = vec3(0.4, 0.7, 1.0); // Blue
  
  // Illumination intensity drops off sharply higher up and further out
  float illumination = smoothstep(0.8, 0.0, dist) * smoothstep(1.0, 0.0, uv.y);
  
  vec3 lightColor = mix(splashGlow, hotCore, snoise(vec3(uv * 5.0, uTime * 0.5)) * 0.5 + 0.5);
  vec3 finalColor = mix(ambientSmoke, lightColor, illumination * 1.5);
  
  // Smoke opacity varies with noise and fades near edges
  float alpha = smokeMask * noise * illumination * 2.5;
  
  gl_FragColor = vec4(finalColor, alpha);
}
`;

export default function FluidBeam() {
  const beamRef = useRef();
  const particlesRef = useRef();
  const splashRef = useRef();
  const smokeRef = useRef();

  const beamUniforms = useMemo(() => ({
    uTime: { value: 0 },
  }), []);
  const particleUniforms = useMemo(() => ({
    uTime: { value: 0 },
  }), []);
  const splashUniforms = useMemo(() => ({
    uTime: { value: 0 },
  }), []);
  const smokeUniforms = useMemo(() => ({
    uTime: { value: 0 },
  }), []);

  const { positions, sizes, randoms } = useMemo(() => {
    const count = 250;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const randoms = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      sizes[i] = Math.random() * 3.0 + 0.3;
      randoms[i] = Math.random();
    }
    return { positions, sizes, randoms };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (beamRef.current) beamRef.current.material.uniforms.uTime.value = t;
    if (particlesRef.current) particlesRef.current.material.uniforms.uTime.value = t;
    if (splashRef.current) splashRef.current.material.uniforms.uTime.value = t;
    if (smokeRef.current) smokeRef.current.material.uniforms.uTime.value = t;
  });

  return (
    <group>
      {/* Focused vertical beam — offset to the RIGHT */}
      <mesh ref={beamRef} position={[2.5, 0.8, 0]}>
        <planeGeometry args={[3, 20, 50, 300]} />
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={beamUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Splash ring at impact point — offset right to match beam */}
      <mesh ref={splashRef} position={[2.5, -7.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20, 1, 1]} />
        <shaderMaterial
          vertexShader={splashVS}
          fragmentShader={splashFS}
          uniforms={splashUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Illuminated Smoke right above the splash/impact */}
      <mesh ref={smokeRef} position={[2.5, -5.5, 0]}>
        <planeGeometry args={[12, 8, 32, 32]} />
        <shaderMaterial
          vertexShader={smokeVS}
          fragmentShader={smokeFS}
          uniforms={smokeUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Dust particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-aSize" count={sizes.length} array={sizes} itemSize={1} />
          <bufferAttribute attach="attributes-aRandom" count={randoms.length} array={randoms} itemSize={1} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={particleVS}
          fragmentShader={particleFS}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
