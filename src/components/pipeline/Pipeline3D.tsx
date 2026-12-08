"use client";
import { useEffect, useRef } from "react";
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  Color,
  DoubleSide,
  Group,
  InstancedMesh,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Glass funnel: clicks fall in, spiral down, and some come out as amber "booked" tiles.
// Not every click becomes a job, and the animation says so: one tile per few particles.

const N = 64; // particles
const T = 6; // tile pool
const RIM_Y = 2.0;
const NECK_Y = -0.55;
const SPOUT_Y = -1.75;
const RIM_R = 2.05;
const NECK_R = 0.3;

// Height of the glass at radius r (inverse of the lathe profile below).
const surfaceY = (r: number) =>
  NECK_Y + (RIM_Y - NECK_Y) * Math.pow(Math.min(1, Math.max(0, (r - NECK_R) / (RIM_R - NECK_R))), 1 / 1.15) + 0.05;

type P = { t: number; speed: number; a: number; r0: number; x0: number; z0: number; spin: number };

export default function Pipeline3D({ onReady }: { onReady?: () => void }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.opacity = "0";
    renderer.domElement.style.transition = "opacity 1.2s cubic-bezier(0.16,1,0.3,1)";

    const scene = new Scene();
    const pmrem = new PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;

    const camera = new PerspectiveCamera(28, 1, 0.1, 100);
    camera.position.set(0, 0.6, 13);
    camera.lookAt(0, 0, 0);

    const rig = new Group();
    rig.rotation.x = 0.32;
    scene.add(rig);

    // Funnel profile
    const prof: Vector2[] = [];
    const steps = 24;
    for (let i = 0; i <= steps; i++) {
      const k = i / steps;
      prof.push(new Vector2(NECK_R + (RIM_R - NECK_R) * Math.pow(1 - k, 1.15), RIM_Y + (NECK_Y - RIM_Y) * k));
    }
    prof.push(new Vector2(NECK_R, SPOUT_Y));
    const funnelGeo = new LatheGeometry(prof.reverse(), 72);
    const glass = new MeshPhysicalMaterial({
      color: new Color("#a9bcff"),
      metalness: 0.05,
      roughness: 0.06,
      transparent: true,
      opacity: 0.2,
      side: DoubleSide,
      depthWrite: false,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 2.4,
      iridescence: 0.35,
    });
    const funnel = new Mesh(funnelGeo, glass);
    rig.add(funnel);

    const rimMat = new MeshBasicMaterial({ color: "#dfe6ff", transparent: true, opacity: 0.85 });
    const rim = new Mesh(new TorusGeometry(RIM_R, 0.012, 8, 128), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = RIM_Y;
    rig.add(rim);
    const lip = new Mesh(new TorusGeometry(NECK_R, 0.012, 8, 48), rimMat);
    lip.rotation.x = Math.PI / 2;
    lip.position.y = SPOUT_Y;
    rig.add(lip);

    // Particles (clicks)
    const dots = new InstancedMesh(
      new SphereGeometry(0.055, 12, 8),
      new MeshBasicMaterial({ color: "#d9e1ff" }),
      N,
    );
    rig.add(dots);
    const ps: P[] = Array.from({ length: N }, (_, i) => spawn(i / N));
    function spawn(t = 0): P {
      const a = Math.random() * Math.PI * 2;
      const r0 = 0.4 + Math.random() * 1.45;
      return { t, speed: 0.07 + Math.random() * 0.05, a, r0, x0: Math.cos(a) * r0, z0: Math.sin(a) * r0, spin: 1.6 + Math.random() * 1.4 };
    }

    // Tiles (booked jobs)
    const tileMat = new MeshStandardMaterial({ color: "#ffb238", emissive: "#ff9a1f", emissiveIntensity: 0.35, roughness: 0.35, metalness: 0.1 });
    const tiles = new InstancedMesh(new BoxGeometry(0.62, 0.32, 0.08), tileMat, T);
    rig.add(tiles);
    const ts = Array.from({ length: T }, () => ({ life: -1, rot: 0 }));
    let nextTile = 0;
    let exits = 0;

    const o = new Object3D();
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);

    let raf = 0;
    let last = performance.now();
    let first = true;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      rig.rotation.y = now * 0.00012 + pointer.x * 0.35;
      rig.rotation.x = 0.32 + pointer.y * 0.12;

      for (let i = 0; i < N; i++) {
        const p = ps[i];
        p.t += p.speed * dt;
        if (p.t >= 1) {
          exits++;
          if (exits % 5 === 0) {
            ts[nextTile] = { life: 0, rot: (Math.random() - 0.5) * 0.6 };
            nextTile = (nextTile + 1) % T;
          }
          ps[i] = spawn(0);
          continue;
        }
        let x: number, y: number, z: number;
        if (p.t < 0.22) {
          // falling straight down until it meets the glass
          const k = p.t / 0.22;
          x = p.x0; z = p.z0;
          const top = RIM_Y + 1.7;
          y = top + (surfaceY(p.r0) - top) * k * k;
        } else if (p.t < 0.8) {
          // sliding down the cone in a spiral
          const k = (p.t - 0.22) / 0.58;
          const r = p.r0 + (NECK_R * 0.6 - p.r0) * k;
          const ang = p.a + k * p.spin * Math.PI;
          x = Math.cos(ang) * r; z = Math.sin(ang) * r;
          y = surfaceY(Math.max(r, NECK_R));
        } else {
          // through the spout
          const k = (p.t - 0.8) / 0.2;
          x = 0; z = 0;
          y = NECK_Y + (SPOUT_Y - 0.2 - NECK_Y) * k;
        }
        o.position.set(x, y, z);
        const s = p.t > 0.92 ? (1 - p.t) / 0.08 : p.t < 0.04 ? p.t / 0.04 : 1;
        o.scale.setScalar(s);
        o.rotation.set(0, 0, 0);
        o.updateMatrix();
        dots.setMatrixAt(i, o.matrix);
      }
      dots.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < T; i++) {
        const t = ts[i];
        if (t.life < 0) {
          o.scale.setScalar(0);
        } else {
          t.life += dt / 2.6;
          if (t.life > 1) t.life = -1;
          const k = Math.max(0, t.life);
          const ease = 1 - Math.pow(1 - Math.min(1, k * 3), 3);
          o.position.set(0, SPOUT_Y - 0.35 - k * 1.5, 0);
          o.rotation.set(0.25, -rig.rotation.y, t.rot * k);
          o.scale.setScalar(t.life < 0 ? 0 : ease * (k > 0.8 ? (1 - k) / 0.2 : 1));
        }
        o.updateMatrix();
        tiles.setMatrixAt(i, o.matrix);
      }
      tiles.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      if (first) {
        first = false;
        renderer.domElement.style.opacity = "1";
        onReady?.();
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      scene.traverse((obj) => {
        const m = obj as Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as { dispose?: () => void } | undefined;
        mat?.dispose?.();
      });
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onReady]);

  return <div ref={host} className="absolute inset-0" aria-hidden="true" />;
}
