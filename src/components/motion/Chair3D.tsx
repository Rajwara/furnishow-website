"use client";

import type * as THREE from "three";
import { useThreeScene } from "./useThreeScene";

/**
 * A handcrafted lounge chair modelled from primitives: walnut frame, tapered
 * legs, cushioned seat and back. Turns slowly and leans toward the cursor.
 */
export default function Chair3D({ className = "" }: { className?: string }) {
  const ref = useThreeScene((THREE, canvas, w, h) => {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, w / h, 0.1, 50);
    camera.position.set(0, 1.5, 5.3);
    camera.lookAt(0, 0.55, 0);

    // Lighting: warm key, cool rim, soft fill
    scene.add(new THREE.HemisphereLight(0xfff1df, 0x2a2420, 1.1));
    const key = new THREE.DirectionalLight(0xffd7a8, 2.6);
    key.position.set(3, 5, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.radius = 6;
    key.shadow.camera.left = -3;
    key.shadow.camera.right = 3;
    key.shadow.camera.top = 3;
    key.shadow.camera.bottom = -3;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x9fb7ff, 0.9);
    rim.position.set(-4, 2, -3);
    scene.add(rim);

    const wood = new THREE.MeshStandardMaterial({ color: 0x7a4a2a, roughness: 0.55, metalness: 0.05 });
    const fabric = new THREE.MeshStandardMaterial({ color: 0xe9dcc8, roughness: 0.95 });

    const chair = new THREE.Group();
    const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, rx = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.rotation.set(rx, 0, rz);
      m.castShadow = true;
      m.receiveShadow = true;
      chair.add(m);
      return m;
    };
    const rounded = (wd: number, ht: number, dp: number, r: number) => {
      const shape = new THREE.Shape();
      const x = -wd / 2, y = -dp / 2;
      shape.moveTo(x + r, y);
      shape.lineTo(x + wd - r, y);
      shape.quadraticCurveTo(x + wd, y, x + wd, y + r);
      shape.lineTo(x + wd, y + dp - r);
      shape.quadraticCurveTo(x + wd, y + dp, x + wd - r, y + dp);
      shape.lineTo(x + r, y + dp);
      shape.quadraticCurveTo(x, y + dp, x, y + dp - r);
      shape.lineTo(x, y + r);
      shape.quadraticCurveTo(x, y, x + r, y);
      const g = new THREE.ExtrudeGeometry(shape, { depth: ht, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 6, curveSegments: 12 });
      g.rotateX(-Math.PI / 2);
      g.center();
      return g;
    };

    // Tapered, splayed legs
    const leg = new THREE.CylinderGeometry(0.045, 0.028, 0.75, 16);
    for (const [x, z] of [[-0.62, 0.42], [0.62, 0.42], [-0.62, -0.42], [0.62, -0.42]] as const) {
      add(leg, wood, x * 1.05, 0.37, z * 1.05, z * 0.18, -x * 0.12);
    }
    // Frame + arms
    add(new THREE.BoxGeometry(1.45, 0.08, 1.0), wood, 0, 0.76, 0);
    const arm = new THREE.BoxGeometry(0.09, 0.07, 0.95);
    add(arm, wood, -0.74, 1.12, 0.02);
    add(arm, wood, 0.74, 1.12, 0.02);
    const post = new THREE.CylinderGeometry(0.03, 0.03, 0.36, 12);
    for (const x of [-0.74, 0.74]) for (const z of [0.38, -0.32]) add(post, wood, x, 0.95, z);
    // Cushions
    add(rounded(1.28, 0.14, 0.86, 0.14), fabric, 0, 0.9, 0.04);
    const back = add(rounded(1.24, 0.12, 0.72, 0.14), fabric, 0, 1.28, -0.42);
    back.rotation.set(Math.PI / 2 - 0.25, 0, 0); // stand upright, leaning back
    // Back rail
    add(new THREE.BoxGeometry(1.3, 0.07, 0.07), wood, 0, 1.66, -0.52);

    chair.position.y = 0;
    scene.add(chair);

    // Shadow catcher
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.35 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Warm halo behind
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = glowCanvas.height = 256;
    const g2d = glowCanvas.getContext("2d")!;
    const grad = g2d.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, "rgba(201,154,104,0.55)");
    grad.addColorStop(0.5, "rgba(184,131,79,0.18)");
    grad.addColorStop(1, "rgba(184,131,79,0)");
    g2d.fillStyle = grad;
    g2d.fillRect(0, 0, 256, 256);
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    const halo = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 3.6),
      new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false }),
    );
    halo.position.set(0, 0.95, -1.2);
    scene.add(halo);

    let rotY = 0.6, tiltX = 0;
    return {
      render(t, p) {
        rotY += ((t * 0.25 + p.x * 0.6) - rotY) * 0.04;
        tiltX += (p.y * 0.08 - tiltX) * 0.05;
        chair.rotation.y = rotY;
        chair.rotation.x = tiltX;
        chair.position.y = Math.sin(t * 1.2) * 0.04;
        halo.scale.setScalar(1 + Math.sin(t * 0.8) * 0.04);
        renderer.render(scene, camera);
      },
      resize(nw, nh) {
        renderer.setSize(nw, nh, false);
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
      },
      dispose() {
        scene.traverse((o) => {
          const m = o as THREE.Mesh;
          m.geometry?.dispose();
          const mat = m.material as THREE.Material | THREE.Material[] | undefined;
          (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
        });
        glowTex.dispose();
        renderer.dispose();
      },
    };
  });
  return <div ref={ref} className={`relative ${className}`} aria-hidden />;
}
