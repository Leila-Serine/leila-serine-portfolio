"use client";

import { OrthographicCamera } from "@react-three/drei";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { BufferGeometry, CatmullRomCurve3, DoubleSide, Float32BufferAttribute, Group, MathUtils, SRGBColorSpace, TextureLoader, Vector3 } from "three";
import { useScrollScene } from "@/components/animations/useScrollScene";
import { ChromeStudio, WebGLBoundary } from "./ChromeStudio";

const width = 4;
const height = 16 / 3;

function ribbon(points: [number, number, number][], thickness: number) {
  const curve = new CatmullRomCurve3(points.map(point => new Vector3(...point)));
  const steps = 100;
  const sides = 12;
  const frame = curve.computeFrenetFrames(steps, false);
  const positions: number[] = [];
  const indices: number[] = [];
  const position = new Vector3();
  for (let row = 0; row <= steps; row++) {
    const u = row / steps;
    curve.getPointAt(u, position);
    const radius = thickness * (0.14 + 0.86 * Math.sin(u * Math.PI) ** 0.6);
    for (let col = 0; col < sides; col++) {
      const angle = col / sides * Math.PI * 2 + u * 3.1;
      const a = radius * Math.cos(angle);
      const b = radius * 0.34 * Math.sin(angle);
      const n = frame.normals[row];
      const v = frame.binormals[row];
      positions.push(position.x + a * n.x + b * v.x, position.y + a * n.y + b * v.y, position.z + a * n.z + b * v.z);
      if (row < steps) {
        const i = row * sides + col;
        const next = row * sides + (col + 1) % sides;
        indices.push(i, next, i + sides, next, next + sides, i + sides);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const depthVertex = `
  varying vec2 shape;
  void main() {
    shape = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  }
`;

function PortraitScene({ src, animated, pointer, progress }: {
  src: string;
  animated: boolean;
  pointer: RefObject<{ x: number; y: number }>;
  progress: RefObject<number>;
}) {
  const imageTexture = useLoader(TextureLoader, src);
  const texture = useMemo(() => {
    const sample = imageTexture.clone();
    sample.colorSpace = SRGBColorSpace;
    sample.needsUpdate = true;
    return sample;
  }, [imageTexture]);
  const geometry = useMemo(() => ({
    chrome: ribbon([[-1.65, 2.10, -0.38], [-1.92, 1.50, -0.14], [-1.83, 0.55, 0.32],
      [-1.74, -0.25, 0.52], [-1.37, -1.18, 0.42], [-0.85, -1.85, 0.13], [-0.08, -2.33, -0.22]], 0.15),
    glass: ribbon([[1.36, 1.95, -0.45], [1.82, 1.42, -0.27], [1.91, 0.76, 0.32],
      [1.75, 0.05, 0.62], [1.59, -0.88, 0.32], [0.97, -1.64, 0.41], [0.25, -2.01, 0.10]], 0.22),
  }), []);
  const group = useRef<Group>(null);
  const zoom = useThree(({ size }) => size.width / width);
  const glassUniforms = useMemo(() => ({ portrait: { value: texture } }), [texture]);

  useEffect(() => () => {
    geometry.chrome.dispose();
    geometry.glass.dispose();
    texture.dispose();
  }, [geometry, texture]);

  useFrame((_, delta) => {
    if (!animated || !group.current) return;
    const step = Math.min(delta, 0.06);
    const { x, y } = pointer.current;
    const scroll = progress.current;
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, x * 0.065 + scroll * 0.14, 4, step);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, y * -0.055 + scroll * 0.10, 4, step);
    group.current.position.y = MathUtils.damp(group.current.position.y, (0.5 - scroll) * 0.30, 4, step);
  });

  return <>
    <OrthographicCamera makeDefault position={[0, 0, 7]} near={0.1} far={15} zoom={zoom} />
    <ChromeStudio />
    {/* An invisible oval writes depth where the portrait occludes the rear ribbon. */}
    <mesh>
      <planeGeometry args={[width, height]} />
      <shaderMaterial colorWrite={false} vertexShader={depthVertex} fragmentShader={`
        varying vec2 shape;
        void main() {
          if (length((shape - vec2(0.5,0.46)) / vec2(0.43,0.49)) > 1.0) discard;
          gl_FragColor = vec4(0.0);
        }
      `} />
    </mesh>
    <group ref={group}>
      <mesh geometry={geometry.chrome} renderOrder={1}>
        <meshPhysicalMaterial color="#a9a3ba" metalness={1} roughness={0.22} clearcoat={0.42} envMapIntensity={1.24} />
      </mesh>
      <mesh geometry={geometry.glass} renderOrder={2}>
        <shaderMaterial uniforms={glassUniforms} side={DoubleSide} transparent depthWrite={false}
          vertexShader={`
            varying vec3 surface;
            varying vec3 normalView;
            void main() {
              surface = (modelMatrix * vec4(position, 1.0)).xyz;
              normalView = normalize(normalMatrix * normal);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            uniform sampler2D portrait;
            varying vec3 surface;
            varying vec3 normalView;
            void main() {
              vec3 normal = normalize(normalView);
              vec2 uv = surface.xy / vec2(4.0, 5.333333) + 0.5;
              vec2 bend = normal.xy * 0.038;
              vec3 rgb = vec3(texture2D(portrait, uv + bend * 1.2).r,
                              texture2D(portrait, uv + bend).g,
                              texture2D(portrait, uv + bend * 0.82).b);
              float fresnel = pow(1.0 - abs(normal.z), 2.6);
              float glint = pow(max(0.0, dot(normal, normalize(vec3(0.48,0.48,0.72)))), 24.0);
              vec3 color = rgb * 0.92 + fresnel * vec3(0.25,0.13,0.47) + glint * vec3(0.70,0.63,0.88);
              gl_FragColor = vec4(color, 0.62 + fresnel * 0.30);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `} />
      </mesh>
    </group>
  </>;
}

export default function PortraitOptics({ src, region }: { src: string; region: RefObject<HTMLDivElement | null> }) {
  const pointer = useRef({ x: 0, y: 0 });
  const progress = useRef(0);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const motion = useMemo(() => ({
    start: "top 95%", end: "bottom 15%",
    onProgress: (value: number) => { progress.current = value; },
  }), []);
  useScrollScene(region, motion);

  useEffect(() => {
    const element = region.current;
    if (!element) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    update();
    preference.addEventListener("change", update);
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || preference.matches) return;
      const bounds = element.getBoundingClientRect();
      pointer.current = { x: (event.clientX - bounds.left) / bounds.width * 2 - 1, y: (event.clientY - bounds.top) / bounds.height * 2 - 1 };
    };
    const reset = () => { pointer.current = { x: 0, y: 0 }; };
    element.addEventListener("pointermove", move, { passive: true });
    element.addEventListener("pointerleave", reset);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
    };
  }, [region]);

  const animated = visible && !reduced;
  return <div className="portrait-optics" aria-hidden="true">
    {!reduced && <WebGLBoundary fallback={null}>
      <Canvas gl={{ alpha: true, antialias: true }} dpr={[1, 1.25]} frameloop={animated ? "always" : "demand"} fallback={null}>
        <Suspense fallback={null}><PortraitScene src={src} animated={animated} pointer={pointer} progress={progress} /></Suspense>
      </Canvas>
    </WebGLBoundary>}
  </div>;
}
