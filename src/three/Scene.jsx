import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const GLYPHS = ["{ }", "</>", "=>", "[ ]", "git", "npm", "&&", "();", "AWS", "$ _", "0x1F", "async"];
const COLORS = ["#22d3ee", "#4ade80", "#a78bfa", "#fbbf24", "#60a5fa"];

function glyphTexture(text, color) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const g = c.getContext("2d");
  g.fillStyle = "rgba(10,16,26,0.82)";
  g.strokeStyle = color;
  g.lineWidth = 4;
  g.beginPath();
  g.roundRect(6, 6, 244, 116, 22);
  g.fill();
  g.stroke();
  g.fillStyle = color;
  g.font = "700 54px 'JetBrains Mono', monospace";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 128, 68);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function Core() {
  const outer = useRef();
  const inner = useRef();
  useFrame((_, dt) => {
    outer.current.rotation.y += dt * 0.25;
    outer.current.rotation.x += dt * 0.08;
    inner.current.rotation.y -= dt * 0.4;
    inner.current.rotation.z += dt * 0.15;
  });
  return (
    <group>
      <mesh ref={outer}>
        <icosahedronGeometry args={[1.5, 2]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.5} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial color="#4ade80" wireframe transparent opacity={0.9} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.45, 24, 24]} />
        <meshBasicMaterial color="#0a101a" />
      </mesh>
    </group>
  );
}

function Orbit() {
  const group = useRef();
  const items = useMemo(
    () =>
      GLYPHS.map((text, i) => {
        const color = COLORS[i % COLORS.length];
        const a = (i / GLYPHS.length) * Math.PI * 2;
        const r = 2.4 + (i % 3) * 0.4;
        return {
          texture: glyphTexture(text, color),
          pos: [Math.cos(a) * r, (Math.sin(i * 1.7) * 1.3), Math.sin(a) * r],
          phase: i,
        };
      }),
    []
  );
  useFrame((s, dt) => {
    group.current.rotation.y += dt * 0.12;
    group.current.children.forEach((sp, i) => {
      sp.position.y = items[i].pos[1] + Math.sin(s.clock.elapsedTime * 0.8 + items[i].phase) * 0.12;
    });
  });
  return (
    <group ref={group}>
      {items.map((it, i) => (
        <sprite key={i} position={it.pos} scale={[0.8, 0.4, 1]}>
          <spriteMaterial map={it.texture} transparent depthWrite={false} />
        </sprite>
      ))}
    </group>
  );
}

function Stars() {
  const ref = useRef();
  const positions = useMemo(() => {
    const n = 700;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 4 + Math.random() * 5;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(ph) * Math.cos(th);
      arr[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      arr[i * 3 + 2] = r * Math.cos(ph);
    }
    return arr;
  }, []);
  useFrame((_, dt) => (ref.current.rotation.y -= dt * 0.03));
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#7dd3fc" size={0.025} sizeAttenuation transparent opacity={0.7} />
    </points>
  );
}

function Rig({ children }) {
  const ref = useRef();
  const { viewport } = useThree();
  // wide screens: park the scene on the right so the text column stays clear
  const wide = viewport.aspect > 1.2;
  useFrame((s) => {
    const { x, y } = s.pointer;
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, x * 0.5, 0.05);
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -y * 0.3, 0.05);
  });
  return (
    <group position={[wide ? viewport.width * 0.24 : 0, 0, 0]} scale={wide ? 1 : 0.8}>
      <group ref={ref}>{children}</group>
    </group>
  );
}

export default function Scene({ active = true }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.6, 7], fov: 50 }}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <Rig>
        <Core />
        <Orbit />
        <Stars />
      </Rig>
      <gridHelper args={[30, 40, "#164e63", "#0e2a3a"]} position={[0, -2.6, 0]} />
    </Canvas>
  );
}
