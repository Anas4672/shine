import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedCourse({ visible, targetY = 0, children }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const goalScale = visible ? 1 : 0.001;
    const goalY = visible ? targetY : targetY + 0.85;

    groupRef.current.scale.x = THREE.MathUtils.lerp(groupRef.current.scale.x, goalScale, delta * 7);
    groupRef.current.scale.y = THREE.MathUtils.lerp(groupRef.current.scale.y, goalScale, delta * 7);
    groupRef.current.scale.z = THREE.MathUtils.lerp(groupRef.current.scale.z, goalScale, delta * 7);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, goalY, delta * 6);
    groupRef.current.visible = groupRef.current.scale.x > 0.02;
  });

  return (
    <group
      ref={groupRef}
      scale={visible ? 1 : 0.001}
      position={[0, visible ? targetY : targetY + 0.85, 0]}
    >
      {children}
    </group>
  );
}

function BananaLeafMesh({ visible }) {
  const leafGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-2.15, 0);
    shape.bezierCurveTo(-1.85, 0.92, 0.65, 1.15, 2.05, 0.85);
    shape.bezierCurveTo(2.2, 0.3, 2.2, -0.3, 2.05, -0.85);
    shape.bezierCurveTo(0.65, -1.15, -1.85, -0.92, -2.15, 0);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, []);

  return (
    <AnimatedCourse visible={visible} targetY={0}>
      {/* Banana Leaf */}
      <mesh geometry={leafGeo}>
        <meshStandardMaterial color="#137041" roughness={0.34} metalness={0.05} />
      </mesh>
      {/* Leaf Center Midrib Vein */}
      <mesh position={[0, 0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.038, 4.1, 10]} />
        <meshStandardMaterial color="#58B676" roughness={0.45} />
      </mesh>
      {/* Brass Water Tumbler beside the leaf */}
      <group position={[1.88, 0.25, -0.95]}>
        <mesh>
          <cylinderGeometry args={[0.17, 0.14, 0.44, 20]} />
          <meshStandardMaterial color="#F6B21A" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.21, 0]}>
          <cylinderGeometry args={[0.145, 0.145, 0.02, 20]} />
          <meshStandardMaterial color="#BFE7F5" roughness={0.15} metalness={0.1} />
        </mesh>
      </group>
    </AnimatedCourse>
  );
}

function RiceCourse({ visible }) {
  return (
    <AnimatedCourse visible={visible} targetY={0.05}>
      <group position={[-0.08, 0, 0.26]}>
        <mesh scale={[1.15, 0.56, 0.95]}>
          <sphereGeometry args={[0.62, 22, 16]} />
          <meshStandardMaterial color="#FFF9EC" roughness={0.78} />
        </mesh>
        <mesh position={[0.14, 0.24, 0.08]} scale={[0.9, 0.5, 0.8]}>
          <sphereGeometry args={[0.25, 14, 12]} />
          <meshStandardMaterial color="#FFFDF7" roughness={0.8} />
        </mesh>
      </group>
    </AnimatedCourse>
  );
}

function SambarCourse({ visible }) {
  return (
    <AnimatedCourse visible={visible} targetY={0.06}>
      <group position={[-0.06, 0.34, 0.26]}>
        <mesh scale={[1.1, 0.28, 0.9]}>
          <sphereGeometry args={[0.35, 16, 12]} />
          <meshStandardMaterial color="#D96B16" roughness={0.28} metalness={0.06} />
        </mesh>
        <mesh position={[0.06, 0.09, 0.04]} rotation={[0.2, 0.5, 1.3]}>
          <cylinderGeometry args={[0.032, 0.035, 0.26, 8]} />
          <meshStandardMaterial color="#429E52" roughness={0.5} />
        </mesh>
      </group>
      <group position={[-0.82, 0.12, -0.45]}>
        <mesh>
          <cylinderGeometry args={[0.24, 0.18, 0.18, 20]} />
          <meshStandardMaterial color="#F6B21A" metalness={0.8} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.075, 0]}>
          <cylinderGeometry args={[0.21, 0.21, 0.03, 20]} />
          <meshStandardMaterial color="#D96B16" roughness={0.28} />
        </mesh>
      </group>
    </AnimatedCourse>
  );
}

function PoriyalCourse({ visible }) {
  return (
    <AnimatedCourse visible={visible} targetY={0.05}>
      <group position={[-1.25, 0.09, -0.15]}>
        <mesh scale={[1.15, 0.52, 0.95]}>
          <dodecahedronGeometry args={[0.28, 1]} />
          <meshStandardMaterial color="#258046" roughness={0.7} />
        </mesh>
        {[
          [-0.08, 0.14, 0.04],
          [0.09, 0.12, -0.05],
          [0.01, 0.16, 0.07],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.032, 8, 8]} />
            <meshStandardMaterial color="#FFF9EC" roughness={0.6} />
          </mesh>
        ))}
      </group>
      {/* Mango Pickle (Oorugai) */}
      <mesh position={[-1.56, 0.07, -0.42]} scale={[1.2, 0.55, 1]}>
        <sphereGeometry args={[0.13, 12, 10]} />
        <meshStandardMaterial color="#B3202A" roughness={0.35} />
      </mesh>
    </AnimatedCourse>
  );
}

function RasamCourse({ visible }) {
  return (
    <AnimatedCourse visible={visible} targetY={0.05}>
      <group position={[0.72, 0.14, -0.42]}>
        <mesh>
          <cylinderGeometry args={[0.25, 0.19, 0.19, 20]} />
          <meshStandardMaterial color="#E6A118" metalness={0.8} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.03, 20]} />
          <meshStandardMaterial color="#B3202A" roughness={0.22} />
        </mesh>
      </group>
    </AnimatedCourse>
  );
}

function AppalamCourse({ visible }) {
  return (
    <AnimatedCourse visible={visible} targetY={0.08}>
      <group position={[-1.08, 0.18, 0.42]} rotation={[0.35, 0.2, 0.25]}>
        <mesh>
          <cylinderGeometry args={[0.34, 0.34, 0.024, 22]} />
          <meshStandardMaterial color="#F7C75C" roughness={0.72} />
        </mesh>
      </group>
      {/* Crispy Golden Medu Vada */}
      <mesh position={[-0.78, 0.08, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.13, 0.065, 10, 18]} />
        <meshStandardMaterial color="#C87424" roughness={0.62} />
      </mesh>
    </AnimatedCourse>
  );
}

function PayasamCourse({ visible }) {
  return (
    <AnimatedCourse visible={visible} targetY={0.05}>
      <group position={[1.15, 0.14, 0.28]}>
        <mesh>
          <cylinderGeometry args={[0.24, 0.18, 0.18, 20]} />
          <meshStandardMaterial color="#F6B21A" metalness={0.82} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.075, 0]}>
          <cylinderGeometry args={[0.21, 0.21, 0.03, 20]} />
          <meshStandardMaterial color="#FFE29A" roughness={0.32} />
        </mesh>
        <mesh position={[0.04, 0.095, 0.02]} rotation={[0.4, 0.5, 0]}>
          <capsuleGeometry args={[0.022, 0.04, 4, 6]} />
          <meshStandardMaterial color="#C87522" roughness={0.5} />
        </mesh>
      </group>
    </AnimatedCourse>
  );
}

export default function BananaLeafCanvas({ activeStep }) {
  return (
    <div className="leaf-canvas-wrap">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 3.2, 3.45], fov: 37 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault(), false);
        }}
        aria-label="Interactive 3D Banana Leaf Meal assembly"
      >
        <ambientLight intensity={0.95} color="#FFF6E2" />
        <directionalLight position={[3, 5, 3]} intensity={1.9} color="#FFF2D6" />
        <directionalLight position={[-3, 3, -2]} intensity={0.9} color="#BCEFD0" />

        <Environment resolution={64}>
          <Lightformer
            form="rect"
            intensity={2.1}
            color="#FFE6B3"
            scale={[5, 3, 1]}
            position={[3, 4, 3]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="circle"
            intensity={1.5}
            color="#FFF9EC"
            scale={3}
            position={[0, 5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </Environment>

        <group position={[0, -0.1, 0]}>
          <mesh position={[0, -0.06, 0]}>
            <boxGeometry args={[5.4, 0.08, 3.4]} />
            <meshStandardMaterial color="#3A1F14" roughness={0.65} />
          </mesh>

          <BananaLeafMesh visible={activeStep >= 0} />
          <RiceCourse visible={activeStep >= 1} />
          <SambarCourse visible={activeStep >= 2} />
          <PoriyalCourse visible={activeStep >= 3} />
          <RasamCourse visible={activeStep >= 4} />
          <AppalamCourse visible={activeStep >= 5} />
          <PayasamCourse visible={activeStep >= 6} />
        </group>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.3}
          minAzimuthAngle={-Math.PI / 4}
          maxAzimuthAngle={Math.PI / 4}
        />
      </Canvas>
    </div>
  );
}
