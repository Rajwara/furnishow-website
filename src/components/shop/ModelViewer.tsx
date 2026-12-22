"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Interactive 3D view of a .glb model: drag to turn, scroll or pinch to zoom.
 * three.js and the loaders are only downloaded when this component mounts.
 */
export default function ModelViewer({ src, title }: { src: string; title: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = host.current!;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { DRACOLoader } = await import("three/examples/jsm/loaders/DRACOLoader.js");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);
      renderer.domElement.style.touchAction = "none";

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      const sun = new THREE.DirectionalLight(0xffffff, 1.2);
      sun.position.set(3, 5, 4);
      scene.add(sun);

      const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 100);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.autoRotate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      controls.autoRotateSpeed = 1.2;
      controls.addEventListener("start", () => (controls.autoRotate = false));

      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight;
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      const draco = new DRACOLoader().setDecoderPath("/draco/");
      const loader = new GLTFLoader().setDRACOLoader(draco);
      let raf = 0;
      const loop = () => {
        controls.update();
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };

      loader.load(
        src,
        (gltf) => {
          if (disposed) return;
          const model = gltf.scene;
          // centre the model, sit it on the floor and frame it
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          const centre = box.getCenter(new THREE.Vector3());
          model.position.sub(centre);
          model.position.y += size.y / 2;
          scene.add(model);
          const radius = size.length() / 2;
          const dist = radius / Math.sin((camera.fov * Math.PI) / 360) * 1.05;
          camera.position.set(dist * 0.62, size.y * 0.55 + dist * 0.28, dist * 0.78);
          controls.target.set(0, size.y / 2, 0);
          controls.minDistance = radius * 0.8;
          controls.maxDistance = dist * 2.2;
          controls.update();
          setState("ready");
          loop();
        },
        (e) => e.total && setProgress(Math.round((e.loaded / e.total) * 100)),
        () => !disposed && setState("error"),
      );

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        controls.dispose();
        draco.dispose();
        envTex.dispose();
        pmrem.dispose();
        scene.traverse((o) => {
          const m = o as import("three").Mesh;
          m.geometry?.dispose();
          const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
          mats.forEach((mat) => {
            Object.values(mat).forEach((v) => (v as { isTexture?: boolean; dispose?: () => void })?.isTexture && (v as { dispose: () => void }).dispose());
            mat.dispose();
          });
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [src]);

  return (
    <div className="absolute inset-0 cursor-grab active:cursor-grabbing" ref={host} role="img" aria-label={`3D model of the ${title}. Drag to rotate, scroll to zoom.`}>
      {state !== "ready" && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center text-[13px] font-semibold text-body">
          {state === "error" ? "The 3D model couldn't be loaded." : `Loading 3D model… ${progress ? `${progress}%` : ""}`}
        </div>
      )}
      {state === "ready" && (
        <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/85 px-3 py-1.5 text-[12px] font-semibold text-ink backdrop-blur">
          Drag to rotate · Scroll to zoom
        </p>
      )}
    </div>
  );
}
