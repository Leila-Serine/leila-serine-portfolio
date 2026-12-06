"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { useEffect, useRef, useState, type RefObject } from "react";
import {
  BufferGeometry, CatmullRomCurve3, Float32BufferAttribute,
  Group, MathUtils, MeshPhysicalMaterial, Vector3,
} from "three";
import { ChromeStudio, WebGLBoundary } from "./ChromeStudio";

const turn = Math.PI * 2;

function createSculpture(variant: "hero" | "contact", compact: boolean) {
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
  spline.arcLengthDivisions = compact ? 440 : 720;

  const rings = compact ? 208 : 320;
  const sides = compact ? 18 : 28;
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
  const transfer = { value: 0 };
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
    shader.uniforms.uChromeTransfer = transfer;
    shader.vertexShader = `
      uniform float uChromePhase;
      uniform float uChromeFlex;
      varying vec3 vChromePosition;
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
      vChromePosition = transformed;
    `);
    shader.fragmentShader = `
      uniform float uChromeTransfer;
      varying vec3 vChromePosition;
    ` + shader.fragmentShader.replace("#include <roughnessmap_fragment>", `
      #include <roughnessmap_fragment>
      // A polished band travels across the metal as the camera passes into About.
      float reflectionBand = vChromePosition.x * 0.70 + vChromePosition.y * 0.39
        + sin(vChromePosition.z * 3.2 + vChromePosition.y * 2.0) * 0.12;
      float sweep = 1.0 - smoothstep(0.06, 0.51, abs(reflectionBand - mix(2.35, -2.35, uChromeTransfer)));
      roughnessFactor = max(0.065, roughnessFactor - sweep * 0.07);
    `);
  };
  return {
    material,
    deform(nextPhase: number, nextFlex: number, progress: number) {
      phase.value = nextPhase;
      flex.value = nextFlex;
      transfer.value = progress;
      material.envMapIntensity = 1.18 + Math.sin(nextPhase * 0.45) * 0.05;
    },
  };
}

function Sculpture({ pointer, scroll, variant, compact, onReady, onFailure }: {
  pointer: RefObject<{ x: number; y: number }>;
  scroll: RefObject<number>;
  variant: "hero" | "contact";
  compact: boolean;
  onReady: (ready: boolean) => void;
  onFailure: (failed: boolean) => void;
}) {
  const shape = useRef<Group>(null);
  const time = useRef(0);
  const size = useThree((state) => state.size);
  const gl = useThree((state) => state.gl);
  const setDpr = useThree((state) => state.setDpr);
  const [baseDpr] = useState(() => MathUtils.clamp(devicePixelRatio, 0.7, compact ? 1 : 1.35));
  const quality = useRef({ samples: 0, elapsed: 0, slow: 0, fast: 0, dpr: baseDpr });
  const presentation = useRef({ started: false, frame: 0 });
  const span = variant === "hero" && !compact ? 5.72 : 5.45;
  const portraitAspect = Math.min(1, Math.max(1, size.width) / Math.max(1, size.height));
  const frustum = MathUtils.radToDeg(2 * Math.atan(span / (24 * portraitAspect)));
  const [{ geometry, material, deform }] = useState(() => ({ geometry: createSculpture(variant, compact), ...createChrome() }));

  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  useEffect(() => {
    const canvas = gl.domElement;
    const contextLost = () => onFailure(true);
    const pending = presentation.current;
    canvas.addEventListener("webglcontextlost", contextLost);
    return () => {
      canvas.removeEventListener("webglcontextlost", contextLost);
      cancelAnimationFrame(pending.frame);
      pending.started = false;
      onReady(false);
    };
  }, [gl, onFailure, onReady]);

  useFrame(({ camera, scene }, delta) => {
    const group = shape.current;
    if (!group) return;
    const firstFrame = presentation.current;
    if (!firstFrame.started) {
      firstFrame.started = true;
      firstFrame.frame = requestAnimationFrame(() => onReady(true));
    }

    // Evaluate sustained load in windows so scroll and shader warm-up cannot flicker DPR.
    const grade = quality.current;
    if (delta > 0) {
      grade.samples++;
      grade.elapsed += Math.min(delta, 0.25);
      if (grade.elapsed >= 1.25) {
        const fps = grade.samples / grade.elapsed;
        grade.slow = fps < 43 ? grade.slow + 1 : 0;
        grade.fast = fps > 55 ? grade.fast + 1 : 0;
        const next = grade.slow >= 2 ? Math.max(0.7, grade.dpr - 0.18)
          : grade.fast >= 4 ? Math.min(baseDpr, grade.dpr + 0.12) : grade.dpr;
        if (next !== grade.dpr) {
          grade.dpr = next;
          setDpr(next);
          grade.slow = grade.fast = 0;
        }
        grade.samples = grade.elapsed = 0;
      }
    }

    const step = Math.min(delta, 0.05);
    time.current += step;
    const t = time.current;
    const { x, y } = pointer.current;
    const progress = variant === "hero" ? MathUtils.smootherstep(scroll.current, 0.08, 0.97) : 0;
    const bend = Math.sin(Math.PI * progress);
    const reach = compact ? 0.52 : 1;
    deform(t * 0.81 + progress * 3.2, (0.069 + 0.11 * bend) * reach, progress);
    const pitch = 0.17 + Math.sin(t * 0.51) * 0.09 + y * 0.19 + progress * 0.58;
    const yaw = -0.24 + Math.sin(t * 0.36) * 0.15 + x * 0.31 - progress * 0.83;
    const roll = -0.26 + Math.sin(t * 0.31) * 0.19 + progress * 0.48;
    group.rotation.x = MathUtils.damp(group.rotation.x, pitch, 4.1, step);
    group.rotation.y = MathUtils.damp(group.rotation.y, yaw, 4.1, step);
    group.rotation.z = MathUtils.damp(group.rotation.z, roll, 4.1, step);
    group.position.y = Math.sin(t * 0.74) * 0.083 - progress * 0.25;
    camera.position.x = MathUtils.damp(camera.position.x, (x * 0.52 + progress * 0.58) * reach, 3.2, step);
    camera.position.y = MathUtils.damp(camera.position.y, (y * 0.31 - progress * 0.46) * reach, 3.2, step);
    camera.position.z = MathUtils.damp(camera.position.z, 12 + progress * 1.65 - bend * 0.32, 3.2, step);
    camera.lookAt(0, 0, 0);
    scene.environmentRotation.y = MathUtils.damp(scene.environmentRotation.y, x * 0.19 + progress * 0.72, 3.3, step);
  });

  return <>
    <PerspectiveCamera makeDefault position={[0, 0, 12]} near={0.1} far={25} fov={frustum} />
    <ChromeStudio resolution={compact ? 128 : 256} />
    <group ref={shape} rotation={[0.17, -0.24, -0.26]}>
      <mesh geometry={geometry} material={material} dispose={null} />
    </group>
  </>;
}

export default function ChromeSculpture({ section, scroll, variant, onReady, onFailure }: {
  section: RefObject<HTMLElement | null>;
  scroll: RefObject<number>;
  variant: "hero" | "contact";
  onReady: (ready: boolean) => void;
  onFailure: (failed: boolean) => void;
}) {
  const pointer = useRef({ x: 0, y: 0 });
  const [compact] = useState(() => matchMedia("(max-width: 820px), (pointer: coarse)").matches);

  useEffect(() => {
    const element = section.current;
    if (!element || compact) return;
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
  }, [compact, section]);

  return <div className="sculpture-live">
    <WebGLBoundary fallback={<WebGLFallback onFailure={onFailure} />}>
      <Canvas dpr={[0.7, compact ? 1 : 1.35]}
        gl={{ alpha: true, antialias: !compact, powerPreference: "default" }}
        aria-hidden="true">
        <Sculpture pointer={pointer} scroll={scroll} variant={variant} compact={compact} onReady={onReady} onFailure={onFailure} />
      </Canvas>
    </WebGLBoundary>
  </div>;
}

function WebGLFallback({ onFailure }: { onFailure: (failed: boolean) => void }) {
  useEffect(() => { onFailure(true); }, [onFailure]);
  return null;
}
