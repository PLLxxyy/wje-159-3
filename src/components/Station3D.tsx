import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";
import type { TrainInfo } from "../types";

interface Props {
  trains: TrainInfo[];
  selectedPlatform: number | null;
}

const PLATFORM_COUNT = 6;
const PLATFORM_SPACING = 3.2;
const PLATFORM_WIDTH = 2.0;
const PLATFORM_LENGTH = 14;
const TRACK_WIDTH = 0.08;

function Platform({ index, isSelected }: { index: number; isSelected: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const z = (index - (PLATFORM_COUNT - 1) / 2) * PLATFORM_SPACING;

  useFrame((_, delta) => {
    if (glowRef.current) {
      const mat = glowRef.current.material as THREE.MeshStandardMaterial;
      if (isSelected) {
        mat.opacity = 0.2 + Math.sin(Date.now() * 0.005) * 0.15;
        mat.emissiveIntensity = 1.0 + Math.sin(Date.now() * 0.005) * 0.5;
      } else {
        mat.opacity = 0.0;
        mat.emissiveIntensity = 0;
      }
    }
  });

  return (
    <group ref={ref} position={[0, 0, z]}>
      {/* Platform base */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[PLATFORM_LENGTH, 0.5, PLATFORM_WIDTH]} />
        <meshStandardMaterial color="#1a2a3a" roughness={0.8} />
      </mesh>

      {/* Platform surface */}
      <mesh position={[0, 0.56, 0]}>
        <boxGeometry args={[PLATFORM_LENGTH, 0.02, PLATFORM_WIDTH]} />
        <meshStandardMaterial color="#2a3a4a" />
      </mesh>

      {/* Platform edge line */}
      <mesh position={[0, 0.57, PLATFORM_WIDTH / 2 - 0.06]}>
        <boxGeometry args={[PLATFORM_LENGTH, 0.01, 0.08]} />
        <meshStandardMaterial color="#ffc800" emissive="#ffc800" emissiveIntensity={0.3} />
      </mesh>

      {/* Highlight glow when selected */}
      <mesh ref={glowRef} position={[0, 0.6, 0]}>
        <boxGeometry args={[PLATFORM_LENGTH + 0.4, 0.1, PLATFORM_WIDTH + 0.4]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Platform number label */}
      <Text
        position={[-PLATFORM_LENGTH / 2 - 0.6, 1.0, 0]}
        fontSize={0.5}
        color={isSelected ? "#00ffaa" : "#00d4ff"}
        anchorX="center"
        anchorY="middle"
        font={undefined}
      >
        {`${index + 1}`}
      </Text>
      <Text
        position={[-PLATFORM_LENGTH / 2 - 0.6, 0.55, 0]}
        fontSize={0.18}
        color="#5577aa"
        anchorX="center"
        anchorY="middle"
        font={undefined}
      >
        站台
      </Text>
    </group>
  );
}

function Tracks() {
  const positions = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i <= PLATFORM_COUNT; i++) {
      arr.push((i - PLATFORM_COUNT / 2) * PLATFORM_SPACING);
    }
    return arr;
  }, []);

  return (
    <group>
      {positions.map((z, i) => (
        <group key={i}>
          {/* Rail 1 */}
          <mesh position={[0, 0.1, z - 0.4]}>
            <boxGeometry args={[PLATFORM_LENGTH + 4, 0.08, TRACK_WIDTH]} />
            <meshStandardMaterial color="#556677" metalness={0.7} roughness={0.3} />
          </mesh>
          {/* Rail 2 */}
          <mesh position={[0, 0.1, z + 0.4]}>
            <boxGeometry args={[PLATFORM_LENGTH + 4, 0.08, TRACK_WIDTH]} />
            <meshStandardMaterial color="#556677" metalness={0.7} roughness={0.3} />
          </mesh>
          {/* Sleepers */}
          {Array.from({ length: 12 }, (_, j) => (
            <mesh key={j} position={[-8 + j * 1.5, 0.04, z]}>
              <boxGeometry args={[0.1, 0.04, 1.2]} />
              <meshStandardMaterial color="#3a3020" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function TrainBox({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <group position={position}>
      {/* Body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[3.5, 0.55, 0.9]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.3} />
      </mesh>
      {/* Roof */}
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[3.6, 0.1, 1.0]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.4} />
      </mesh>
      {/* Front windshield */}
      <mesh position={[1.7, 0.55, 0]}>
        <boxGeometry args={[0.12, 0.35, 0.8]} />
        <meshStandardMaterial color="#1a2a44" />
      </mesh>
      {/* Windows */}
      {[-1.0, -0.3, 0.4, 1.1].map((x, i) => (
        <mesh key={i} position={[x, 0.58, 0.46]}>
          <boxGeometry args={[0.5, 0.22, 0.02]} />
          <meshStandardMaterial color="#1a3355" />
        </mesh>
      ))}
    </group>
  );
}

function Trains({ trains }: { trains: TrainInfo[] }) {
  const trainPositions = useMemo(() => {
    const positions: { train: TrainInfo; pos: [number, number, number]; color: string }[] = [];
    trains.forEach((train) => {
      const z = (train.platform - 1 - (PLATFORM_COUNT - 1) / 2) * PLATFORM_SPACING;
      if (train.status !== "departed") {
        const numericId = Number(train.id.replace(/\D/g, "")) || 0;
        const x = ((numericId * 37) % 100) / 100 * 6 - 3;
        positions.push({
          train,
          pos: [x, 0.15, z],
          color: train.status === "checking" ? "#1a6b3a" : "#2a3a6a",
        });
      }
    });
    return positions;
  }, [trains]);

  return (
    <group>
      {trainPositions.map((tp, i) => (
        <TrainBox key={`${tp.train.id}-${i}`} position={tp.pos} color={tp.color} />
      ))}
    </group>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
      <planeGeometry args={[40, 30]} />
      <meshStandardMaterial color="#080c18" />
    </mesh>
  );
}

function Roof() {
  return (
    <group>
      {/* Main roof canopy */}
      <mesh position={[0, 5, 0]}>
        <boxGeometry args={[20, 0.3, PLATFORM_COUNT * PLATFORM_SPACING + 4]} />
        <meshStandardMaterial
          color="#0a1428"
          transparent
          opacity={0.6}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      {/* Support columns */}
      {[-1, 1].map((side) =>
        [0, 1, 2].map((j) => (
          <mesh
            key={`${side}-${j}`}
            position={[side * 8, 2.5, (j - 1) * 6]}
          >
            <cylinderGeometry args={[0.12, 0.12, 5, 8]} />
            <meshStandardMaterial color="#223344" metalness={0.6} />
          </mesh>
        ))
      )}
    </group>
  );
}

function Scene({ trains, selectedPlatform }: Props) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 15, 10]} intensity={0.7} color="#aabbdd" />
      <pointLight position={[0, 8, 0]} intensity={0.4} color="#00aaff" />
      <pointLight position={[-5, 3, 0]} intensity={0.2} color="#ffaa00" />
      <pointLight position={[5, 3, 0]} intensity={0.2} color="#ffaa00" />

      <Ground />
      <Tracks />
      {Array.from({ length: PLATFORM_COUNT }, (_, i) => (
        <Platform
          key={i}
          index={i}
          isSelected={selectedPlatform === i + 1}
        />
      ))}
      <Trains trains={trains} />
      <Roof />

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={8}
        maxDistance={25}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.5}
        autoRotate
        autoRotateSpeed={0.3}
        target={[0, 1, 0]}
      />
    </>
  );
}

export default function Station3D({ trains, selectedPlatform }: Props) {
  return (
    <Canvas
      camera={{ position: [12, 10, 12], fov: 50, near: 0.1, far: 100 }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
    >
      <Scene trains={trains} selectedPlatform={selectedPlatform} />
    </Canvas>
  );
}
