'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, MeshTransmissionMaterial, RoundedBox } from '@react-three/drei';
import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';

export type BottleDrive = { p: number; drag: number };

// Frasco modelado em código: corpo de vidro facetado, líquido âmbar, gargalo e colar dourado,
// tampa octogonal preta, tubo do atomizador e plaquinha dourada.
function Bottle({ drive, lite }: { drive: MutableRefObject<BottleDrive>; lite: boolean }) {
  const group = useRef<THREE.Group>(null);
  const rot = useRef(0);
  const { camera } = useThree();

  const capGeo = useMemo(() => new THREE.CylinderGeometry(0.36, 0.4, 0.9, 8, 1), []);
  const liquidColor = useMemo(() => new THREE.Color('#b8641a'), []);

  useFrame((_, dt) => {
    const d = drive.current;
    const targetRot = d.p * Math.PI * 2 + d.drag + 0.5;
    rot.current = THREE.MathUtils.damp(rot.current, targetRot, 6, dt);
    if (group.current) {
      group.current.rotation.y = rot.current;
      group.current.position.y = -0.3 + Math.sin(d.p * Math.PI) * 0.08;
    }
    const z = THREE.MathUtils.lerp(11, 8.2, Math.sin(Math.min(1, d.p) * Math.PI * 0.5));
    camera.position.z = THREE.MathUtils.damp(camera.position.z, z, 4, dt);
  });

  return (
    <group ref={group}>
      {/* Corpo de vidro */}
      <RoundedBox args={[2, 2.3, 1.15]} radius={0.12} smoothness={4} position={[0, -0.2, 0]}>
        {lite ? (
          <meshPhysicalMaterial transmission={1} thickness={0.6} roughness={0.04} ior={1.5} color="#f4efe6" envMapIntensity={1.2} clearcoat={1} />
        ) : (
          <MeshTransmissionMaterial samples={6} resolution={512} thickness={0.7} roughness={0.03} ior={1.5} chromaticAberration={0.04} anisotropy={0.2} distortion={0.05} distortionScale={0.3} temporalDistortion={0} backside backsideThickness={0.4} color="#f6f1e8" />
        )}
      </RoundedBox>
      {/* Líquido */}
      <mesh position={[0, -0.45, 0]}>
        <boxGeometry args={[1.72, 1.6, 0.9]} />
        <meshPhysicalMaterial color={liquidColor} transmission={0.9} thickness={1} roughness={0.06} ior={1.33} attenuationColor="#8a3c06" attenuationDistance={1.4} emissive="#5a2806" emissiveIntensity={0.18} transparent opacity={0.92} />
      </mesh>
      {/* Tubo do atomizador */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 1.95, 8]} />
        <meshStandardMaterial color="#ddd6cc" transparent opacity={0.55} roughness={0.2} />
      </mesh>
      {/* Plaquinha dourada */}
      <mesh position={[0, -0.3, 0.585]}>
        <boxGeometry args={[0.95, 0.62, 0.02]} />
        <meshStandardMaterial color="#c8a06a" metalness={1} roughness={0.32} />
      </mesh>
      {/* Gargalo + colar */}
      <mesh position={[0, 1.05, 0]}>
        <cylinderGeometry args={[0.32, 0.36, 0.22, 32]} />
        <meshStandardMaterial color="#c8a06a" metalness={1} roughness={0.22} />
      </mesh>
      {/* Tampa octogonal */}
      <mesh geometry={capGeo} position={[0, 1.6, 0]} rotation={[0, Math.PI / 8, 0]}>
        <meshPhysicalMaterial color="#0b0a09" metalness={0.3} roughness={0.18} clearcoat={1} clearcoatRoughness={0.1} flatShading />
      </mesh>
    </group>
  );
}

function FrameControl({ active }: { active: boolean }) {
  const { invalidate, setFrameloop } = useThree() as unknown as { invalidate: () => void; setFrameloop: (v: 'always' | 'never' | 'demand') => void };
  useEffect(() => {
    setFrameloop(active ? 'always' : 'never');
    if (active) invalidate();
  }, [active, invalidate, setFrameloop]);
  return null;
}

export default function BottleScene({ drive, active, lite }: { drive: MutableRefObject<BottleDrive>; active: boolean; lite: boolean }) {
  return (
    <Canvas
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0.2, 11], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      style={{ background: 'transparent' }}
    >
      <FrameControl active={active} />
      <ambientLight intensity={0.15} />
      <spotLight position={[-5, 4, 4]} angle={0.35} penumbra={1} intensity={60} color="#f0b46a" />
      <pointLight position={[4, 1, -2]} intensity={8} color="#8fb4ff" />
      <Bottle drive={drive} lite={lite} />
      <Environment resolution={lite ? 64 : 256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#f2c27e" position={[-4, 2, 3]} scale={[2, 6, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[4, 1, 2]} scale={[1, 6, 1]} />
        <Lightformer form="ring" intensity={0.8} color="#c8a06a" position={[0, 4, -4]} scale={3} />
      </Environment>
    </Canvas>
  );
}
