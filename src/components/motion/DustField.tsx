"use client";

import type * as THREE from "three";
import { useThreeScene } from "./useThreeScene";

/**
 * Ambient field of warm, softly glowing particles — like sawdust caught in
 * workshop light. Drifts upward and parallaxes with the cursor.
 */
export default function DustField({
  className = "",
  color = "#d9a66b",
  count = 900,
  opacity = 0.8,
}: {
  className?: string;
  color?: string;
  count?: number;
  opacity?: number;
}) {
  const ref = useThreeScene((T, canvas, w, h) => {
    const renderer = new T.WebGLRenderer({ canvas, antialias: false, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(60, w / h, 0.1, 100);
    camera.position.z = 8;

    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      seed[i] = Math.random();
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(pos, 3));
    geo.setAttribute("aSeed", new T.BufferAttribute(seed, 1));

    const mat: THREE.ShaderMaterial = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new T.Color(color) },
        uOpacity: { value: opacity },
        uPixel: { value: renderer.getPixelRatio() },
      },
      vertexShader: /* glsl */ `
        uniform float uTime; uniform float uPixel;
        attribute float aSeed;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          p.y = mod(p.y + uTime * (0.15 + aSeed * 0.35) + 5.0, 10.0) - 5.0;
          p.x += sin(uTime * 0.4 + aSeed * 20.0) * 0.35;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (2.0 + aSeed * 5.0) * uPixel * (8.0 / -mv.z);
          vAlpha = 0.35 + 0.65 * abs(sin(uTime * (0.5 + aSeed) + aSeed * 10.0));
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor; uniform float uOpacity;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(uColor, a * vAlpha * uOpacity);
        }`,
    });
    const points = new T.Points(geo, mat);
    scene.add(points);

    let px = 0, py = 0;
    return {
      render(t, p) {
        mat.uniforms.uTime.value = t;
        px += (p.x * 0.6 - px) * 0.03;
        py += (-p.y * 0.4 - py) * 0.03;
        camera.position.x = px;
        camera.position.y = py;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      },
      resize(nw, nh) {
        renderer.setSize(nw, nh, false);
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
      },
      dispose() {
        geo.dispose();
        mat.dispose();
        renderer.dispose();
      },
    };
  });
  return <div ref={ref} className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden />;
}
