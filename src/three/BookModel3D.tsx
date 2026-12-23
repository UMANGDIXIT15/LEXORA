import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, Sparkles, ZoomIn, ZoomOut } from 'lucide-react';
import { Book } from '../types';

interface BookModel3DProps {
  book: Book;
  height?: string;
  autoRotate?: boolean;
}

export const BookModel3D: React.FC<BookModel3DProps> = ({
  book,
  height = '420px',
  autoRotate = true
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRotating, setIsRotating] = useState(autoRotate);
  const [zoomLevel, setZoomLevel] = useState(1);
  const isDraggingRef = useRef(false);
  const prevMousePos = useRef({ x: 0, y: 0 });
  const bookGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      50
    );
    camera.position.set(0, 0, 4.2);
    cameraRef.current = camera;

    // 2. Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn('WebGL initialization failed in BookModel3D', e);
      return;
    }

    // 3. Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambient);

    const light1 = new THREE.DirectionalLight(0xa855f7, 3);
    light1.position.set(3, 3, 4);
    scene.add(light1);

    const light2 = new THREE.DirectionalLight(0x06b6d4, 2.5);
    light2.position.set(-3, -2, 3);
    scene.add(light2);

    const backRim = new THREE.PointLight(0xffffff, 2, 10);
    backRim.position.set(0, 2, -3);
    scene.add(backRim);

    // 4. Book Mesh Construction
    const bookGroup = new THREE.Group();
    bookGroupRef.current = bookGroup;
    scene.add(bookGroup);

    const bWidth = 1.6;
    const bHeight = 2.25;
    const bThick = 0.38;

    // Cover color parser
    const hexColor = parseInt((book.coverColor || '#1e1b4b').replace('#', ''), 16);
    const accentHex = parseInt((book.accentColor || '#818cf8').replace('#', ''), 16);

    const coverMat = new THREE.MeshStandardMaterial({
      color: hexColor,
      roughness: 0.3,
      metalness: 0.25
    });

    const pagesMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.8,
      metalness: 0.05
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 0.35,
      roughness: 0.15,
      metalness: 0.85
    });

    // Inner Pages block
    const pagesMesh = new THREE.Mesh(
      new THREE.BoxGeometry(bWidth * 0.94, bHeight * 0.96, bThick * 0.9),
      pagesMat
    );
    pagesMesh.position.set(0.04, 0, 0);
    bookGroup.add(pagesMesh);

    // Front Cover
    const frontCover = new THREE.Mesh(
      new THREE.BoxGeometry(bWidth, bHeight, 0.035),
      coverMat
    );
    frontCover.position.set(0, 0, bThick / 2);
    bookGroup.add(frontCover);

    // Back Cover
    const backCover = new THREE.Mesh(
      new THREE.BoxGeometry(bWidth, bHeight, 0.035),
      coverMat
    );
    backCover.position.set(0, 0, -bThick / 2);
    bookGroup.add(backCover);

    // Spine
    const spine = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, bHeight, bThick),
      coverMat
    );
    spine.position.set(-bWidth / 2, 0, 0);
    bookGroup.add(spine);

    // Gold Foil Ribbon / Badge on Front Cover
    const ribbon = new THREE.Mesh(
      new THREE.BoxGeometry(bWidth * 0.85, 0.08, 0.01),
      goldMat
    );
    ribbon.position.set(0, 0.45, bThick / 2 + 0.02);
    bookGroup.add(ribbon);

    const emblem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.02, 32),
      goldMat
    );
    emblem.rotateX(Math.PI / 2);
    emblem.position.set(0, 0, bThick / 2 + 0.02);
    bookGroup.add(emblem);

    const ribbon2 = new THREE.Mesh(
      new THREE.BoxGeometry(bWidth * 0.7, 0.04, 0.01),
      goldMat
    );
    ribbon2.position.set(0, -0.45, bThick / 2 + 0.02);
    bookGroup.add(ribbon2);

    // Initial angle
    bookGroup.rotation.y = 0.45;
    bookGroup.rotation.x = 0.15;

    // 5. Mouse Drag Controls
    const onMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      prevMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !bookGroupRef.current) return;
      const deltaX = e.clientX - prevMousePos.current.x;
      const deltaY = e.clientY - prevMousePos.current.y;

      bookGroupRef.current.rotation.y += deltaX * 0.01;
      bookGroupRef.current.rotation.x += deltaY * 0.01;

      prevMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    // Touch support for mobile/tablets
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDraggingRef.current = true;
        prevMousePos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || !bookGroupRef.current || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - prevMousePos.current.x;
      const deltaY = e.touches[0].clientY - prevMousePos.current.y;

      bookGroupRef.current.rotation.y += deltaX * 0.01;
      bookGroupRef.current.rotation.x += deltaY * 0.01;

      prevMousePos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchEnd = () => {
      isDraggingRef.current = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    dom.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // Resize Observer
    const ro = new ResizeObserver(entries => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        }
      }
    });
    ro.observe(container);

    // Animation Loop
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (bookGroupRef.current && isRotating && !isDraggingRef.current) {
        bookGroupRef.current.rotation.y += 0.008;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);

      dom.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);

      ro.disconnect();
      cancelAnimationFrame(animId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [book, isRotating]);

  const handleZoom = (delta: number) => {
    if (!cameraRef.current) return;
    const newZoom = Math.max(0.6, Math.min(1.8, zoomLevel + delta));
    setZoomLevel(newZoom);
    cameraRef.current.position.z = 4.2 / newZoom;
  };

  const handleResetAngle = () => {
    if (bookGroupRef.current) {
      bookGroupRef.current.rotation.set(0.15, 0.45, 0);
    }
  };

  return (
    <div className="relative w-full rounded-2xl overflow-hidden glass-panel border border-purple-500/20 shadow-2xl flex flex-col items-center justify-center p-2 group" id="book-3d-model-wrapper">
      {/* 3D Canvas viewport */}
      <div
        ref={containerRef}
        style={{ height }}
        className="w-full cursor-grab active:cursor-grabbing relative"
      />

      {/* Floating control bar */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0d1224]/85 backdrop-blur-md border border-purple-500/30 text-xs text-slate-300 shadow-lg z-10">
        <button
          onClick={() => setIsRotating(!isRotating)}
          className={`p-1.5 rounded-full transition ${isRotating ? 'bg-purple-600/50 text-purple-200' : 'hover:bg-slate-800 text-slate-400'}`}
          title={isRotating ? 'Pause Rotation' : 'Auto Rotate'}
          id="btn-toggle-3d-rotation"
        >
          <RotateCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
        </button>

        <button
          onClick={() => handleZoom(0.2)}
          className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
          title="Zoom In"
          id="btn-zoom-in-3d"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => handleZoom(-0.2)}
          className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
          title="Zoom Out"
          id="btn-zoom-out-3d"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={handleResetAngle}
          className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-cyan-300 transition"
          title="Reset Angle"
          id="btn-reset-angle-3d"
        >
          <Sparkles className="w-3.5 h-3.5" />
        </button>

        <span className="text-[10px] text-slate-400 font-mono pl-1 border-l border-slate-700 hidden sm:inline">
          Drag to 360° Rotate
        </span>
      </div>
    </div>
  );
};
