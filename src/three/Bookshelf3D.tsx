import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Book } from '../types';

interface Bookshelf3DProps {
  books: Book[];
  onSelectBook?: (book: Book) => void;
  selectedBookId?: string;
}

export const Bookshelf3D: React.FC<Bookshelf3DProps> = ({
  books,
  onSelectBook,
  selectedBookId
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 50);
    camera.position.set(0, 0.6, 4.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);
    } catch (e) {
      return;
    }

    const ambient = new THREE.AmbientLight(0x382bf0, 1.2);
    scene.add(ambient);

    const pointLight = new THREE.PointLight(0xa855f7, 3, 10);
    pointLight.position.set(2, 3, 2);
    scene.add(pointLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 2.5, 10);
    cyanLight.position.set(-2, 1, 2);
    scene.add(cyanLight);

    // Glowing Shelf Plank
    const shelfGeo = new THREE.BoxGeometry(4.8, 0.08, 1.2);
    const shelfMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.8,
      roughness: 0.2
    });
    const shelf = new THREE.Mesh(shelfGeo, shelfMat);
    shelf.position.set(0, -0.6, 0);
    scene.add(shelf);

    const glowBar = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, 0.02, 0.04),
      new THREE.MeshBasicMaterial({ color: 0x8b5cf6 })
    );
    glowBar.position.set(0, -0.55, 0.58);
    scene.add(glowBar);

    // Display up to 5-6 books standing on the shelf
    const displayBooks = (books || []).slice(0, 6);
    const bookMeshes: THREE.Group[] = [];

    const spacing = 0.65;
    const startX = -((displayBooks.length - 1) * spacing) / 2;

    displayBooks.forEach((b, idx) => {
      const bGroup = new THREE.Group();
      const hex = parseInt((b.coverColor || '#1e1b4b').replace('#', ''), 16);
      const isSelected = b.id === selectedBookId;

      const mat = new THREE.MeshStandardMaterial({
        color: hex,
        roughness: 0.3,
        metalness: 0.3
      });

      // Spine & cover
      const bookMesh = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.3, 0.85), mat);
      bGroup.add(bookMesh);

      // Gold spine stripe
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.19, 0.06, 0.86),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b })
      );
      stripe.position.set(0, 0.35, 0);
      bGroup.add(stripe);

      bGroup.position.set(startX + idx * spacing, 0.08, 0);
      if (isSelected) {
        bGroup.position.z = 0.25;
        bGroup.position.y = 0.15;
      }
      bGroup.rotation.y = -0.15 + (idx - 2) * 0.05;

      scene.add(bGroup);
      bookMeshes.push(bGroup);
    });

    // Resize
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

    let animId: number;
    let time = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      time += 0.015;
      bookMeshes.forEach((mesh, i) => {
        if (displayBooks[i]?.id === selectedBookId) {
          mesh.rotation.y = Math.sin(time) * 0.1 - 0.1;
        }
      });
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(animId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [books, selectedBookId]);

  return (
    <div
      ref={containerRef}
      className="w-full h-48 rounded-xl overflow-hidden glass-panel relative"
      id="bookshelf-3d-canvas"
    />
  );
};
