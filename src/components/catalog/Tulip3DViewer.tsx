import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, ContactShadows, Environment, Lightformer, useProgress, AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { asset } from '../../lib/asset';
import { IPause, IPlay, IPlus, IMinus, IReset, IExpand, IShrink } from '../ui/Icons';

const TARGET = new THREE.Vector3(0, 0.31, 0);
const START = new THREE.Vector3(0.5, 0.5, 0.72);
const MIN_D = 0.16;
const BLOOM_Y = 0.47;
const MAX_D = 1.9;

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lowPower = () => typeof window !== 'undefined' && (window.matchMedia('(max-width: 767px)').matches || (navigator.hardwareConcurrency ?? 8) <= 4);

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url, false, true); // meshopt decoder enabled
  const group = useRef<THREE.Group>(null);
  const still = useMemo(reducedMotion, []);
  useMemo(() => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = true;
        const mat = m.material as THREE.MeshPhysicalMaterial;
        if (mat.name === 'AdRem_Petal') {
          mat.side = THREE.DoubleSide;
          mat.sheen = 1;
          mat.envMapIntensity = 0.9;
        }
      }
    });
  }, [scene]);
  // A barely perceptible sway, like air moving through a greenhouse
  useFrame(({ clock }) => {
    if (still || !group.current) return;
    const t = clock.elapsedTime;
    group.current.rotation.z = Math.sin(t * 0.6) * 0.012;
    group.current.rotation.x = Math.sin(t * 0.43 + 1) * 0.008;
  });
  return <group ref={group}><primitive object={scene} /></group>;
}

function Controls({ api, autoRotate }: { api: React.MutableRefObject<ViewerApi | null>; autoRotate: boolean }) {
  const controls = useRef<OrbitControlsImpl>(null);
  const { camera, invalidate, size } = useThree();
  // Portrait frames (phones) need the camera further back to fit the leaves
  const start = useMemo(() => {
    const aspect = size.width / Math.max(1, size.height);
    return START.clone().sub(TARGET).multiplyScalar(aspect < 0.95 ? 1.32 : 1).add(TARGET).add(new THREE.Vector3(0, aspect < 0.95 ? -0.02 : 0, 0));
  }, [size.width, size.height]);
  useEffect(() => {
    camera.position.copy(start);
    camera.lookAt(TARGET);
    api.current = {
      reset: () => {
        const c = controls.current; if (!c) return;
        const from = camera.position.clone();
        const fromT = c.target.clone();
        const t0 = performance.now();
        const step = () => {
          const k = Math.min(1, (performance.now() - t0) / 700);
          const e = 1 - Math.pow(1 - k, 3);
          camera.position.lerpVectors(from, start, e);
          c.target.lerpVectors(fromT, TARGET, e);
          c.update(); invalidate();
          if (k < 1) requestAnimationFrame(step);
        };
        step();
      },
      zoom: (factor: number) => {
        const c = controls.current; if (!c) return;
        const dir = camera.position.clone().sub(c.target);
        const d = THREE.MathUtils.clamp(dir.length() * factor, MIN_D, MAX_D);
        camera.position.copy(c.target).add(dir.setLength(d));
        c.update(); invalidate();
      },
    };
  }, [api, camera, invalidate, start]);
  // As the visitor zooms in, the orbit centre glides up from the whole plant to the bloom
  useFrame(() => {
    const c = controls.current; if (!c) return;
    const d = camera.position.distanceTo(c.target);
    const k = THREE.MathUtils.clamp(1 - (d - MIN_D) / (0.85 - MIN_D), 0, 1);
    const wantY = THREE.MathUtils.lerp(TARGET.y, BLOOM_Y, k * k * (3 - 2 * k));
    const dy = wantY - c.target.y;
    if (Math.abs(dy) > 1e-4) { c.target.y += dy * 0.12; camera.position.y += dy * 0.12; }
  });
  return (
    <OrbitControls
      ref={controls}
      target={TARGET}
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      minDistance={MIN_D}
      maxDistance={MAX_D}
      minPolarAngle={0.15}
      maxPolarAngle={Math.PI * 0.62}
      autoRotate={autoRotate}
      autoRotateSpeed={1.1}
      rotateSpeed={0.8}
      zoomSpeed={0.8}
    />
  );
}

function Loader() {
  const { progress, active } = useProgress();
  return (
    <div className={`v3d__loader ${active ? '' : 'is-done'}`} aria-live="polite">
      <span className="label">Готовим 3D-модель · {Math.round(progress)}%</span>
      <span className="v3d__bar"><span style={{ transform: `scaleX(${progress / 100})` }} /></span>
    </div>
  );
}

class ViewerBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(e: unknown) { console.warn('[Tulip3DViewer] model failed to load', e); }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

const webglAvailable = () => {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
};

interface ViewerApi { reset: () => void; zoom: (f: number) => void }

export interface Tulip3DViewerProps {
  modelUrl: string;
  name: string;
  /** Rendered if WebGL is missing or the model fails to load */
  fallback?: ReactNode;
}

/**
 * Interactive 3D tulip. Real geometry (GLB, Meshopt-compressed) — rotate with
 * mouse or finger, pinch / wheel / buttons to zoom, auto-rotate, reset, fullscreen.
 */
export default function Tulip3DViewer({ modelUrl, name, fallback }: Tulip3DViewerProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const api = useRef<ViewerApi | null>(null);
  const [autoRotate, setAutoRotate] = useState(() => !reducedMotion());
  const [full, setFull] = useState(false);
  const [visible, setVisible] = useState(true);
  const [interacted, setInteracted] = useState(false);
  const low = useMemo(lowPower, []);
  const canWebGL = useMemo(webglAvailable, []);

  // Stop rendering when the viewer is off-screen
  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.01 });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const on = () => setFull(document.fullscreenElement === wrap.current);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);

  const toggleFull = useCallback(async () => {
    const el = wrap.current; if (!el) return;
    if (document.fullscreenEnabled) {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await el.requestFullscreen().catch(() => setFull((f) => !f));
    } else {
      setFull((f) => !f); // iPhone Safari: CSS fullscreen fallback
    }
  }, []);

  // CSS-fallback fullscreen: lock scroll & Esc to close
  useEffect(() => {
    if (!full || document.fullscreenElement) return;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setFull(false);
    window.addEventListener('keydown', onKey);
    return () => { document.documentElement.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [full]);

  const fb = fallback ?? <div className="v3d__fallback"><p className="h3">3D-просмотр недоступен на этом устройстве.</p><p>Переключитесь на «Фото», чтобы посмотреть сорт.</p></div>;
  if (!canWebGL) return <div className="v3d v3d--fallback">{fb}</div>;

  return (
    <div ref={wrap} className={`v3d ${full ? 'v3d--full' : ''}`} onPointerDown={() => setInteracted(true)}>
      <ViewerBoundary fallback={<div className="v3d--fallback">{fb}</div>}>
        <Canvas
          className="v3d__canvas"
          shadows
          dpr={low ? [1, 1.5] : [1, 2]}
          frameloop={visible ? 'always' : 'never'}
          camera={{ fov: 32, near: 0.01, far: 20, position: START.toArray() }}
          gl={{ alpha: true, antialias: !low, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
          aria-label={`Интерактивная 3D-модель тюльпана ${name}`}
          role="img"
        >
          <ambientLight intensity={0.35} />
          <directionalLight position={[1.2, 2.2, 1.4]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} />
          <directionalLight position={[-1.5, 0.8, -1]} intensity={0.5} color="#ffe6cf" />
          {/* Local studio environment — no network HDR needed */}
          <Environment resolution={low ? 64 : 128} frames={1}>
            <Lightformer form="rect" intensity={2.2} position={[0, 3, 1]} scale={[4, 2, 1]} rotation-x={Math.PI / 2} />
            <Lightformer form="rect" intensity={1.2} color="#fff3e2" position={[-3, 1, 1]} scale={[2, 3, 1]} rotation-y={Math.PI / 2} />
            <Lightformer form="rect" intensity={0.9} color="#e8f0e4" position={[3, 1, -1]} scale={[2, 3, 1]} rotation-y={-Math.PI / 2} />
          </Environment>
          <Suspense fallback={null}>
            <Model url={asset(modelUrl)} />
          </Suspense>
          <ContactShadows position={[0, 0.001, 0]} opacity={0.42} scale={1.2} blur={2.6} far={0.6} resolution={low ? 256 : 512} color="#2a3a2c" />
          <Controls api={api} autoRotate={autoRotate} />
          <AdaptiveDpr pixelated={false} />
        </Canvas>
        <Loader />
      </ViewerBoundary>

      <p className={`v3d__hint ${interacted ? 'is-faded' : ''}`}>Потяните, чтобы повернуть тюльпан и рассмотреть его со всех сторон.</p>

      <div className="v3d__controls" role="toolbar" aria-label="Управление 3D-просмотром">
        <button type="button" onClick={() => setAutoRotate((a) => !a)} aria-pressed={autoRotate} aria-label={autoRotate ? 'Остановить вращение' : 'Запустить вращение'} title={autoRotate ? 'Остановить вращение' : 'Запустить вращение'}>
          {autoRotate ? <IPause /> : <IPlay />}
        </button>
        <button type="button" onClick={() => api.current?.zoom(0.78)} aria-label="Приблизить" title="Приблизить"><IPlus /></button>
        <button type="button" onClick={() => api.current?.zoom(1.28)} aria-label="Отдалить" title="Отдалить"><IMinus /></button>
        <button type="button" onClick={() => api.current?.reset()} aria-label="Сбросить вид" title="Сбросить вид"><IReset /></button>
        <button type="button" onClick={toggleFull} aria-pressed={full} aria-label={full ? 'Выйти из полноэкранного режима' : 'На весь экран'} title={full ? 'Выйти из полноэкранного режима' : 'На весь экран'}>
          {full ? <IShrink /> : <IExpand />}
        </button>
      </div>
    </div>
  );
}
