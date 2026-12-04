"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import {
  BufferGeometry, CatmullRomCurve3, Float32BufferAttribute,
  Group, MathUtils, MeshPhysicalMaterial, Vector3,
} from "three";
import { useScrollScene } from "@/components/animations/useScrollScene";
import { ChromeStudio, WebGLBoundary } from "./ChromeStudio";

const turn = Math.PI * 2;

function createSculpture(variant: "hero" | "contact") {
  // The spline winds around the center twice and rises through five lobes.
  // Vary their reach, elevation and spacing to give the crossings an organic rhythm.
  const spline = new CatmullRomCurve3(Array.from({ length: 100 }, (_, index) => {
    const t = index / 100 * turn;
    const lobe = (variant === "hero" ? 5 : 3) * t + 0.22 * Math.sin(3 * t + 0.4);
    const angle = 2 * t + 0.145 * Math.sin(lobe) + 0.055 * Math.sin(3 * t);
    const radius = 1.42 + (0.81 + 0.105 * Math.sin(3 * t - 0.5)) * Math.cos(lobe)
      + 0.08 * Math.sin(t + 1);
    return new Vector3(radius * Math.cos(angle), radius * Math.sin(angle),
      (0.64 + 0.07 * Math.cos(3 * t)) * Math.sin(lobe) + 0.13 * Math.cos(2 * t + 0.5));
  }), true);
  spline.arcLengthDivisions = 720;

  const rings = 320;
  const sides = 28;
  const frames = spline.computeFrenetFrames(rings, true);
  const point = new Vector3();
  const positions = [];
  const indices = [];

  for (let ring = 0; ring < rings; ring++) {
    const u = ring / rings;
    spline.getPointAt(u, point);
    const size = 0.214 + 0.078 * MathUtils.smoothstep(Math.hypot(point.x, point.y), 0.75, 2.22)
      + 0.027 * Math.sin(u * turn * 3 + 0.3);
    const twist = u * turn + 0.34 * Math.sin(u * turn * 4);
    const normal = frames.normals[ring];
    const binormal = frames.binormals[ring];

    for (let side = 0; side < sides; side++) {
      const angle = side / sides * turn;
      const a = size * Math.cos(angle);
      const b = size * 0.80 * Math.sin(angle);
      const x = a * Math.cos(twist) - b * Math.sin(twist);
      const y = a * Math.sin(twist) + b * Math.cos(twist);
      positions.push(point.x + x * normal.x + y * binormal.x,
        point.y + x * normal.y + y * binormal.y, point.z + x * normal.z + y * binormal.z);

      const current = ring * sides + side;
      const nextSide = (side + 1) % sides;
      const across = ring * sides + nextSide;
      const next = ((ring + 1) % rings) * sides;
      indices.push(current, across, next + side, across, next + nextSide, next + side);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  // Include the maximum procedural displacement in the culling bounds.
  if (geometry.boundingSphere) geometry.boundingSphere.radius += 0.31;
  return geometry;
}

// Warp the metal in two shears. Apply their inverse transpose to the normals
// so that the shape and its reflections bend together.
function createChrome() {
  const phase = { value: 0 };
  const flex = { value: 0.038 };
  const material = new MeshPhysicalMaterial({
    color: "#9b9aa3",
    metalness: 1,
    roughness: 0.145,
    clearcoat: 0.46,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.18,
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uChromePhase = phase;
    shader.uniforms.uChromeFlex = flex;
    shader.vertexShader = `
      uniform float uChromePhase;
      uniform float uChromeFlex;
    ` + shader.vertexShader.replace("#include <beginnormal_vertex>", `
      #include <beginnormal_vertex>
      float yWave = position.y * 1.65 + uChromePhase * 0.64;
      float bentX = position.x + uChromeFlex * 0.50 * sin(yWave);
      float xWave = bentX * 1.63 - uChromePhase;
      float zWave = position.y * 1.35 + uChromePhase * 0.8;
      objectNormal.y -= objectNormal.x * uChromeFlex * 0.825 * cos(yWave);
      objectNormal.xy -= objectNormal.z * uChromeFlex * vec2(
        1.63 * cos(xWave), 0.675 * cos(zWave)
      );
    `).replace("#include <begin_vertex>", `
      #include <begin_vertex>
      transformed.x = bentX;
      transformed.z += uChromeFlex * (sin(xWave) + 0.50 * sin(zWave));
    `);
  };
  return {
    material,
    deform(nextPhase: number, nextFlex: number) {
      phase.value = nextPhase;
      flex.value = nextFlex;
      material.envMapIntensity = 1.18 + Math.sin(nextPhase * 0.45) * 0.035;
    },
  };
}

function Sculpture({ motionEnabled, pointer, scroll, variant }: {
  motionEnabled: boolean;
  pointer: RefObject<{ x: number; y: number }>;
  scroll: RefObject<number>;
  variant: "hero" | "contact";
}) {
  const shape = useRef<Group>(null);
  const time = useRef(0);
  const zoom = useThree(({ size }) => Math.min(size.width, size.height) / 5.45);
  const [{ geometry, material, deform }] = useState(() => ({ geometry: createSculpture(variant), ...createChrome() }));

  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  useFrame(({ camera }, delta) => {
    const group = shape.current;
    if (!group || !motionEnabled) return;
    const step = Math.min(delta, 0.05);
    time.current += step;
    const t = time.current;
    const { x, y } = pointer.current;
    const progress = scroll.current;
    deform(t * 0.83 + progress * 2.4, 0.080 + 0.046 * progress);
    group.rotation.x = MathUtils.damp(group.rotation.x, 0.17 + Math.sin(t * 0.47) * 0.08 + y * 0.16 + progress * 0.4, 3.1, step);
    group.rotation.y = MathUtils.damp(group.rotation.y, -0.24 + Math.sin(t * 0.38) * 0.2 + x * 0.31 + progress * 0.84, 3.1, step);
    group.rotation.z = -0.26 + t * 0.085 + progress * 0.44;
    group.position.y = Math.sin(t * 0.74) * 0.10;
    camera.position.x = MathUtils.damp(camera.position.x, x * 0.20, 3.1, step);
    camera.position.y = MathUtils.damp(camera.position.y, y * 0.13, 3.1, step);
    camera.lookAt(0, 0, 0);
  });

  return <>
    <OrthographicCamera makeDefault position={[0, 0, 9]} near={0.1} far={25} zoom={zoom} />
    <ChromeStudio />
    <group ref={shape} rotation={[0.17, -0.24, -0.26]}>
      <mesh geometry={geometry} material={material} dispose={null} />
    </group>
  </>;
}

function SculptureFallback() {
  return <span className="sculpture-fallback">3D preview unavailable on this device.</span>;
}

export default function ChromeSculpture({ hero, variant = "hero" }: {
  hero: RefObject<HTMLElement | null>;
  variant?: "hero" | "contact";
}) {
  const stage = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const scrollScene = useMemo(() => ({
    start: "top top",
    end: "bottom top",
    onProgress: (value: number) => { scroll.current = value; },
  }), []);
  useScrollScene(hero, scrollScene);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    const updateMotion = () => setReduced(preference.matches);
    observer.observe(element);
    preference.addEventListener("change", updateMotion);
    updateMotion();
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    const element = hero.current;
    if (!element || reduced) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      const bounds = element.getBoundingClientRect();
      pointer.current.x = MathUtils.clamp((event.clientX - bounds.left) / bounds.width * 2 - 1, -1, 1);
      pointer.current.y = MathUtils.clamp(1 - (event.clientY - bounds.top) / bounds.height * 2, -1, 1);
    };
    const reset = () => { pointer.current = { x: 0, y: 0 }; };
    element.addEventListener("pointermove", move, { passive: true });
    element.addEventListener("pointerleave", reset);
    return () => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [hero, reduced]);

  const motionEnabled = visible && !reduced;

  return <div ref={stage} className="sculpture-stage">
    <WebGLBoundary fallback={<SculptureFallback />}>
      <Canvas dpr={[1, 1.5]} frameloop={motionEnabled ? "always" : "demand"}
        gl={{ alpha: true, antialias: true, powerPreference: "default" }}
        fallback={<SculptureFallback />}
        aria-hidden="true">
        <Sculpture motionEnabled={motionEnabled} pointer={pointer} scroll={scroll} variant={variant} />
      </Canvas>
    </WebGLBoundary>
  </div>;
}
