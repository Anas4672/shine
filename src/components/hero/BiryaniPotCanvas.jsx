import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function HandiPotBody() {
  const { potGeo, collarGeo } = useMemo(() => {
    const profile = [
      new THREE.Vector2(0.0, -0.95),
      new THREE.Vector2(0.75, -0.92),
      new THREE.Vector2(1.18, -0.68),
      new THREE.Vector2(1.36, -0.25),
      new THREE.Vector2(1.28, 0.16),
      new THREE.Vector2(1.06, 0.36),
      new THREE.Vector2(1.16, 0.48),
      new THREE.Vector2(1.12, 0.52),
      new THREE.Vector2(0.98, 0.36),
      new THREE.Vector2(0.94, 0.05),
      new THREE.Vector2(0.0, 0.05),
    ];
    const pot = new THREE.LatheGeometry(profile, 44);
    pot.computeVertexNormals();

    const collar = new THREE.TorusGeometry(1.11, 0.055, 14, 44);
    collar.rotateX(Math.PI / 2);

    return { potGeo: pot, collarGeo: collar };
  }, []);

  return (
    <group position={[0, -0.22, 0]}>
      {/* Dark Wood Serving Trivet Base */}
      <mesh position={[0, -1.01, 0]}>
        <cylinderGeometry args={[1.05, 1.15, 0.12, 36]} />
        <meshStandardMaterial color="#3A1F14" roughness={0.62} />
      </mesh>
      {/* Subtle Wood-Fired Ember Glow Ring */}
      <mesh position={[0, -0.94, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.92, 0.03, 10, 36]} />
        <meshBasicMaterial color="#F6B21A" transparent opacity={0.65} />
      </mesh>

      {/* Main Hammered Copper Handi */}
      <mesh geometry={potGeo}>
        <meshStandardMaterial color="#C86835" metalness={0.74} roughness={0.26} />
      </mesh>

      {/* Brass Rim Ring */}
      <mesh geometry={collarGeo} position={[0, 0.48, 0]}>
        <meshStandardMaterial color="#F6B21A" metalness={0.86} roughness={0.2} />
      </mesh>

      {/* Decorative Brass Belly Band */}
      <mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.31, 0.026, 12, 44]} />
        <meshStandardMaterial color="#F6B21A" metalness={0.82} roughness={0.24} />
      </mesh>

      {/* Left & Right Brass Handles */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 1.32, 0.06, 0]}
          rotation={[0, side === 1 ? -0.15 : 0.15, side * 0.4]}
        >
          <torusGeometry args={[0.21, 0.045, 12, 22, Math.PI * 1.35]} />
          <meshStandardMaterial color="#E6A118" metalness={0.82} roughness={0.24} />
        </mesh>
      ))}
    </group>
  );
}

function BiryaniRiceBed() {
  const { riceGrains, cashews } = useMemo(() => {
    const grains = [];
    for (let i = 0; i < 40; i++) {
      const angle = (i * 137.5 * Math.PI) / 180;
      const radius = 0.12 + ((i * 0.071) % 0.78);
      grains.push({
        pos: [
          Math.cos(angle) * radius,
          0.26 + Math.cos(radius * 1.4) * 0.18,
          Math.sin(angle) * radius,
        ],
        rot: [(i % 5) * 0.35, angle, (i % 3) * 0.4],
        color: i % 3 === 0 ? '#FFF9EC' : i % 3 === 1 ? '#F6B21A' : '#D97719',
      });
    }

    const nuts = [
      [0.34, 0.42, 0.22],
      [-0.36, 0.39, -0.16],
      [0.08, 0.46, -0.34],
      [-0.14, 0.45, 0.36],
    ];

    return { riceGrains: grains, cashews: nuts };
  }, []);

  return (
    <group>
      {/* Steaming Saffron Rice Mound */}
      <mesh position={[0, 0.18, 0]} scale={[1, 0.42, 1]}>
        <sphereGeometry args={[0.98, 28, 18]} />
        <meshStandardMaterial color="#E89B1E" roughness={0.82} metalness={0.05} />
      </mesh>

      {/* Basmati / Seeraga Samba Grains */}
      {riceGrains.map((grain, idx) => (
        <mesh key={idx} position={grain.pos} rotation={grain.rot}>
          <capsuleGeometry args={[0.022, 0.08, 4, 6]} />
          <meshStandardMaterial color={grain.color} roughness={0.65} />
        </mesh>
      ))}

      {/* Roasted Golden Cashews */}
      {cashews.map((pos, idx) => (
        <mesh key={idx} position={pos} rotation={[0.5, idx * 1.1, 0.3]}>
          <torusGeometry args={[0.045, 0.022, 8, 12, Math.PI * 1.25]} />
          <meshStandardMaterial color="#D9822B" roughness={0.45} />
        </mesh>
      ))}

      {/* Inner Caramelized Chicken Roast Pieces */}
      <mesh position={[-0.22, 0.36, 0.15]} rotation={[0.4, 0.5, 0.2]}>
        <dodecahedronGeometry args={[0.16, 1]} />
        <meshStandardMaterial color="#9C2A1A" roughness={0.55} />
      </mesh>
      <mesh position={[0.25, 0.35, -0.18]} rotation={[-0.3, 0.8, 0.1]}>
        <dodecahedronGeometry args={[0.14, 1]} />
        <meshStandardMaterial color="#8A2315" roughness={0.58} />
      </mesh>
    </group>
  );
}

function LiftingLid({ isBoosted }) {
  const lidRef = useRef(null);
  const lidGeo = useMemo(() => {
    const profile = [
      new THREE.Vector2(1.13, 0.0),
      new THREE.Vector2(1.15, 0.05),
      new THREE.Vector2(1.04, 0.16),
      new THREE.Vector2(0.74, 0.36),
      new THREE.Vector2(0.32, 0.49),
      new THREE.Vector2(0.0, 0.52),
    ];
    const geo = new THREE.LatheGeometry(profile, 40);
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (!lidRef.current) return;
    const t = state.clock.elapsedTime;
    const targetY = (isBoosted ? 1.25 : 0.78) + Math.sin(t * 1.5) * 0.07;
    const targetTilt = (isBoosted ? -0.28 : -0.13) + Math.sin(t * 1.1) * 0.03;

    lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, targetY, delta * 4.5);
    lidRef.current.rotation.z = THREE.MathUtils.lerp(lidRef.current.rotation.z, targetTilt, delta * 4.5);
    lidRef.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={lidRef} position={[0, 0.8, 0]}>
      <mesh geometry={lidGeo}>
        <meshStandardMaterial color="#CD6C38" metalness={0.74} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.13, 0.035, 10, 40]} />
        <meshStandardMaterial color="#F6B21A" metalness={0.86} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.57, 0]}>
        <cylinderGeometry args={[0.06, 0.09, 0.1, 14]} />
        <meshStandardMaterial color="#F6B21A" metalness={0.86} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.68, 0]}>
        <sphereGeometry args={[0.13, 18, 18]} />
        <meshStandardMaterial color="#F6B21A" metalness={0.88} roughness={0.18} />
      </mesh>
    </group>
  );
}

function ChickenDrumstick({ position, rotation, phase = 0 }) {
  const ref = useRef(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime + phase;
    ref.current.position.y = position[1] + Math.sin(t * 1.6) * 0.09;
    ref.current.rotation.z = rotation[2] + Math.sin(t * 1.1) * 0.1;
  });

  return (
    <group ref={ref} position={position} rotation={rotation}>
      <mesh position={[-0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1.35, 1]}>
        <capsuleGeometry args={[0.16, 0.18, 6, 14]} />
        <meshStandardMaterial color="#A32E1C" roughness={0.46} metalness={0.08} />
      </mesh>
      <mesh position={[-0.12, 0.06, 0.08]} scale={[1.1, 0.85, 0.85]}>
        <sphereGeometry args={[0.1, 10, 10]} />
        <meshStandardMaterial color="#C84B24" roughness={0.42} />
      </mesh>
      <mesh position={[0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.045, 0.24, 10]} />
        <meshStandardMaterial color="#FFF6DE" roughness={0.5} />
      </mesh>
      <mesh position={[0.3, 0.03, 0]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color="#FFF6DE" roughness={0.5} />
      </mesh>
      <mesh position={[0.3, -0.03, 0]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color="#FFF6DE" roughness={0.5} />
      </mesh>
    </group>
  );
}

function BoiledEggHalf({ position, rotation, phase = 0 }) {
  const ref = useRef(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime + phase;
    ref.current.position.y = position[1] + Math.sin(t * 1.45) * 0.08;
    ref.current.rotation.y = rotation[1] + t * 0.35;
  });

  return (
    <group ref={ref} position={position} rotation={rotation}>
      <mesh scale={[1.25, 0.65, 0.95]}>
        <sphereGeometry args={[0.19, 18, 14]} />
        <meshStandardMaterial color="#FFF9EC" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.07, 0]} scale={[1, 0.72, 0.9]}>
        <sphereGeometry args={[0.11, 14, 14]} />
        <meshStandardMaterial color="#F6B21A" roughness={0.42} />
      </mesh>
    </group>
  );
}

function RedChilli({ position, rotation, phase = 0 }) {
  const ref = useRef(null);
  const chilliGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.2, 0),
      new THREE.Vector3(0.05, 0.06, 0.02),
      new THREE.Vector3(0.03, -0.1, 0.04),
      new THREE.Vector3(-0.04, -0.22, 0.02),
    ]);
    return new THREE.TubeGeometry(curve, 12, 0.042, 8, false);
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime + phase;
    ref.current.position.y = position[1] + Math.sin(t * 1.8) * 0.07;
    ref.current.rotation.z = rotation[2] + Math.cos(t * 1.3) * 0.14;
  });

  return (
    <group ref={ref} position={position} rotation={rotation}>
      <mesh geometry={chilliGeo}>
        <meshStandardMaterial color="#C81E2B" roughness={0.25} metalness={0.08} />
      </mesh>
      <mesh position={[-0.04, -0.22, 0.02]}>
        <coneGeometry args={[0.042, 0.09, 8]} />
        <meshStandardMaterial color="#C81E2B" roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.24, 0]} rotation={[0, 0, -0.2]}>
        <cylinderGeometry args={[0.015, 0.028, 0.09, 8]} />
        <meshStandardMaterial color="#257D43" roughness={0.55} />
      </mesh>
    </group>
  );
}

function CurryLeafSprig({ position, rotation, phase = 0 }) {
  const ref = useRef(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime + phase;
    ref.current.position.y = position[1] + Math.sin(t * 1.55) * 0.07;
    ref.current.rotation.x = rotation[0] + Math.sin(t * 1.2) * 0.12;
  });

  const leaves = [
    { pos: [-0.08, 0.08, 0], rot: [0.2, 0, 0.55] },
    { pos: [0.08, 0.04, 0.02], rot: [-0.2, 0, -0.55] },
    { pos: [-0.07, -0.05, 0], rot: [0.15, 0, 0.6] },
    { pos: [0.07, -0.09, -0.02], rot: [-0.15, 0, -0.6] },
  ];

  return (
    <group ref={ref} position={position} rotation={rotation}>
      <mesh>
        <cylinderGeometry args={[0.01, 0.012, 0.3, 6]} />
        <meshStandardMaterial color="#186836" roughness={0.6} />
      </mesh>
      {leaves.map((leaf, i) => (
        <mesh key={i} position={leaf.pos} rotation={leaf.rot} scale={[1.4, 0.7, 0.18]}>
          <sphereGeometry args={[0.06, 8, 6]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#1E8A49' : '#289F57'} roughness={0.38} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingBiristaAndSpices() {
  const groupRef = useRef(null);
  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.25;
  });

  return (
    <group ref={groupRef}>
      {/* Crispy Fried Onion Rings */}
      {[
        [1.15, 0.42, 0.72],
        [-1.12, 0.52, -0.62],
        [0.42, 1.05, 0.92],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos} rotation={[0.7, idx, 0.5]}>
          <torusGeometry args={[0.09, 0.022, 8, 16]} />
          <meshStandardMaterial color="#9E4A16" roughness={0.55} />
        </mesh>
      ))}

      {/* Star Anise */}
      {[0, 1, 2, 3].map((arm) => (
        <mesh
          key={arm}
          position={[-0.78, 0.88, -0.78]}
          rotation={[0.3, arm * (Math.PI / 4), 0.4]}
        >
          <boxGeometry args={[0.16, 0.035, 0.04]} />
          <meshStandardMaterial color="#5E2C16" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function RisingSteam() {
  const particles = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        offsetX: Math.sin(i * 1.7) * 0.36,
        offsetZ: Math.cos(i * 1.3) * 0.3,
        speed: 0.38 + (i % 3) * 0.09,
        phase: i * 0.75,
        baseScale: 0.13 + (i % 3) * 0.05,
      })),
    []
  );

  const refs = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    particles.forEach((p, idx) => {
      const mesh = refs.current[idx];
      if (!mesh) return;
      const cycle = ((t * p.speed + p.phase) % 2.4) / 2.4;
      mesh.position.y = 0.42 + cycle * 1.55;
      mesh.position.x = p.offsetX + Math.sin(t * 1.5 + p.phase) * 0.12;
      mesh.position.z = p.offsetZ + Math.cos(t * 1.3 + p.phase) * 0.09;
      const s = p.baseScale * (0.6 + cycle * 1.65);
      mesh.scale.set(s, s * 0.85, s);
      mesh.material.opacity = Math.sin(cycle * Math.PI) * 0.28;
    });
  });

  return (
    <group>
      {particles.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial color="#FFF9EC" transparent opacity={0.2} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function BiryaniPotScene({ isBoosted, onToggleBoost }) {
  return (
    <group
      position={[0, -0.2, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onToggleBoost();
      }}
    >
      <HandiPotBody />
      <BiryaniRiceBed />
      <LiftingLid isBoosted={isBoosted} />
      <RisingSteam />
      <FloatingBiristaAndSpices />

      <ChickenDrumstick position={[-1.45, 0.72, 0.36]} rotation={[0.2, 0.4, 0.45]} phase={0.2} />
      <ChickenDrumstick position={[1.42, 0.56, -0.25]} rotation={[-0.2, -0.5, -0.55]} phase={2.1} />

      <BoiledEggHalf position={[1.28, 0.96, 0.42]} rotation={[0.4, 0.3, -0.25]} phase={1.0} />
      <BoiledEggHalf position={[-1.22, 0.18, 0.75]} rotation={[0.25, -0.4, 0.2]} phase={3.2} />

      <RedChilli position={[-1.58, 0.08, -0.22]} rotation={[0.3, 0.2, 0.6]} phase={0.7} />
      <RedChilli position={[1.55, 0.05, 0.48]} rotation={[-0.2, 0.4, -0.5]} phase={1.9} />
      <RedChilli position={[0.55, 1.38, -0.78]} rotation={[0.5, 0.1, 0.8]} phase={2.8} />

      <CurryLeafSprig position={[-0.95, 1.25, 0.4]} rotation={[0.2, 0.4, -0.35]} phase={0.5} />
      <CurryLeafSprig position={[0.98, 1.28, -0.38]} rotation={[-0.2, -0.3, 0.4]} phase={2.3} />
      <CurryLeafSprig position={[0.05, 1.56, 0.72]} rotation={[0.4, 0.2, 0.15]} phase={1.4} />
    </group>
  );
}

export default function BiryaniPotCanvas({ isLidOpen, onToggleLid }) {
  return (
    <div className="hero-canvas-wrap">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.2, 5.25], fov: 39 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault(), false);
        }}
        aria-label="Interactive 3D biryani pot with floating ingredients. Drag to rotate."
      >
        <ambientLight intensity={0.85} color="#FFF4DA" />
        <directionalLight position={[4, 6, 4]} intensity={2.1} color="#FFE9BD" />
        <directionalLight position={[-4, 3, -3]} intensity={1.1} color="#8CE6B2" />
        <pointLight position={[0, 0.7, 0.2]} intensity={2.2} distance={3.2} color="#F6B21A" />

        <Environment resolution={64}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#FFE2A8"
            scale={[6, 3, 1]}
            position={[3, 4, 4]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#FFF9EC"
            scale={[5, 4, 1]}
            position={[-4, 2, -2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="circle"
            intensity={1.8}
            color="#F6B21A"
            scale={3}
            position={[0, 5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </Environment>

        <BiryaniPotScene isBoosted={isLidOpen} onToggleBoost={onToggleLid} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.07}
          autoRotate
          autoRotateSpeed={0.95}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.9}
          rotateSpeed={0.85}
        />
      </Canvas>
    </div>
  );
}
