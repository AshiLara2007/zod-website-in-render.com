'use client';

import { useEffect, useRef, useState } from 'react';
import { useSite } from './context';

const ASSEMBLE_SECONDS = 0.8;
const PART_DELAY_SECONDS = 0.09;
const TURN = 0.42;

/** Builds the logo from its traced outline. Returns a function that removes it. */
async function startLogo(canvas: HTMLCanvasElement, onReady: () => void): Promise<() => void> {
  const [T, { default: outline }] = await Promise.all([import('three'), import('./logo3d.json')]);
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(30, 1, 0.1, 50);
  const group = new T.Group();
  scene.add(group, new T.HemisphereLight(0xffffff, 0xd9d6ea, 2.2));
  const keyLight = new T.DirectionalLight(0xffffff, 3);
  keyLight.position.set(-3, 4, 6);
  const rimLight = new T.DirectionalLight(0xffc08a, 2);
  rimLight.position.set(5, -1, 2);
  scene.add(keyLight, rimLight);

  const navy = new T.MeshStandardMaterial({ color: 0x231c6e, roughness: 0.32, metalness: 0.1 });
  const orange = new T.MeshStandardMaterial({ color: 0xf07a22, roughness: 0.38, metalness: 0.05 });
  const parts = (outline as [string, number[][]][]).map(([kind, points]) => {
    const shape = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
    const solid = (depth: number) =>
      new T.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.025, bevelSegments: 4 });
    const part = new T.Group();
    part.add(new T.Mesh(solid(0.26), kind === 'n' ? navy : orange));
    if (kind === 'n') {
      const shadow = new T.Mesh(solid(0.12), orange);
      shadow.position.set(0.045, -0.035, -0.24);
      part.add(shadow);
    }
    group.add(part);
    return part;
  });

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let start = 0;
  let visible = false;
  let ready = false;

  const draw = (time: number) => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (w && h) {
      const ratio = renderer.getPixelRatio();
      if (canvas.width !== Math.floor(w * ratio) || canvas.height !== Math.floor(h * ratio)) {
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = 8.4 / Math.min(1, camera.aspect * 1.25);
        camera.updateProjectionMatrix();
      }
      const seconds = calm.matches ? Infinity : (time - start) / 1000;
      parts.forEach((part, i) => {
        const progress = Math.min(1, Math.max(0, (seconds - i * PART_DELAY_SECONDS) / ASSEMBLE_SECONDS));
        const left = Math.pow(1 - progress, 4);
        part.position.z = left * -2.4;
        part.rotation.y = left * 1.2;
      });
      group.rotation.set(0.1, calm.matches ? -TURN : -TURN * Math.cos(seconds * 0.6), 0);
      renderer.render(scene, camera);
      if (!ready) {
        ready = true;
        onReady();
      }
    }
    frame = visible && !calm.matches ? requestAnimationFrame(draw) : 0;
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame((time) => { start ||= time; draw(time); });
  };
  // Draw only while the logo is on screen, to save battery.
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  }, { threshold: 0.15 });
  observer.observe(canvas);
  calm.addEventListener('change', wake);
  window.addEventListener('resize', wake);

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    calm.removeEventListener('change', wake);
    window.removeEventListener('resize', wake);
    parts.forEach((part) => part.children.forEach((mesh: any) => mesh.geometry.dispose()));
    navy.dispose();
    orange.dispose();
    renderer.dispose();
  };
}

/** The flat logo shows until the 3D one is ready, and stays if 3D is not possible. */
export function Logo3D() {
  const { t } = useSite();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stop: (() => void) | null = null;
    let gone = false;
    startLogo(canvas.current!, () => setReady(true))
      .then((remove) => { if (gone) remove(); else stop = remove; })
      .catch(() => {});
    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  return (
    <div className="logo3d" role="img" aria-label={t.logoAlt} data-ready={ready}>
      <img src="/site/logo.webp" alt="" />
      <canvas ref={canvas} />
    </div>
  );
}
