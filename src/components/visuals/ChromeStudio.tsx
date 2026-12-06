"use client";

import { Environment } from "@react-three/drei";
import { Component, useMemo, type ReactNode } from "react";
import { Color, DoubleSide, Group } from "three";

type SoftboxProps = {
  position: [number, number, number];
  size: [number, number];
  color: string;
  intensity: number;
  roll?: number;
};

function Softbox({ position, size, color, intensity, roll = 0 }: SoftboxProps) {
  const orientation = useMemo(() => {
    const plane = new Group();
    plane.position.set(...position);
    plane.lookAt(0, 0, 0);
    plane.rotateZ(roll);
    return plane.rotation.clone();
  }, [position, roll]);
  const uniforms = useMemo(() => ({
    radiance: { value: new Color(color).multiplyScalar(intensity) },
  }), [color, intensity]);

  return <mesh position={position} rotation={orientation}>
    <planeGeometry args={size} />
    <shaderMaterial side={DoubleSide} toneMapped={false} uniforms={uniforms}
      vertexShader={`
        varying vec2 cardUV;
        void main() {
          cardUV = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `}
      fragmentShader={`
        varying vec2 cardUV;
        uniform vec3 radiance;
        void main() {
          vec2 edge = abs(cardUV * 2.0 - 1.0);
          float diffuser = (1.0 - smoothstep(0.58, 1.0, edge.x))
                         * (1.0 - smoothstep(0.52, 1.0, edge.y));
          gl_FragColor = vec4(radiance * diffuser, 1.0);
        }
      `} />
  </mesh>;
}

export function ChromeStudio({ resolution = 256 }: { resolution?: number }) {
  return <Environment resolution={resolution} frames={1}>
      <color attach="background" args={["#181821"]} />
      <Softbox position={[-3.4, 4.3, 3]} size={[2.4, 5.8]} roll={-0.47} color="#f1f3ff" intensity={5.7} />
      <Softbox position={[3.3, -2.1, 3.4]} size={[1.3, 5.2]} roll={-0.56} color="#fffaf3" intensity={4.7} />
      <Softbox position={[1.4, 3.9, -3.2]} size={[2.5, 4]} roll={0.65} color="#8b5aff" intensity={5.1} />
      <Softbox position={[-3.6, -1.4, -2.6]} size={[1.7, 4.5]} roll={0.81} color="#b49aff" intensity={3.1} />
      <Softbox position={[0.3, -4.5, -0.7]} size={[5.9, 2.1]} color="#aaaec5" intensity={1.45} />
      <Softbox position={[0, 1, 5]} size={[5.5, 3.5]} color="#d5d7e6" intensity={0.36} />
    </Environment>;
}

export class WebGLBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
