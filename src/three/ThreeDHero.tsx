import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeDHeroProps {
  onExploreClick?: () => void;
}

export const ThreeDHero: React.FC<ThreeDHeroProps> = ({ onExploreClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mousePosition = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060913, 0.035);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.2, 7.5);

    // 2. Renderer with pixelRatio and alpha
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
      renderer.toneMappingExposure = 1.2;
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn('WebGL not available for 3D hero', e);
      return;
    }

    // 3. Lighting
    const ambientLight = new THREE.AmbientLight(0x2e1065, 1.2);
    scene.add(ambientLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 4, 15);
    purpleLight.position.set(3, 4, 3);
    scene.add(purpleLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 3.5, 15);
    cyanLight.position.set(-3.5, 2.5, 2);
    scene.add(cyanLight);

    const fillLight = new THREE.DirectionalLight(0xe0e7ff, 0.8);
    fillLight.position.set(0, 5, 5);
    scene.add(fillLight);

    // 4. Particle Field
    const particleCount = 280;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorPurple = new THREE.Color(0xa855f7);
    const colorCyan = new THREE.Color(0x38bdf8);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;

      const mixRatio = Math.random();
      const pColor = colorPurple.clone().lerp(colorCyan, mixRatio);
      colors[i * 3] = pColor.r;
      colors[i * 3 + 1] = pColor.g;
      colors[i * 3 + 2] = pColor.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });

    const particleField = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleField);

    // 5. Floating Books Group
    const booksGroup = new THREE.Group();
    scene.add(booksGroup);

    interface FloatingBookData {
      mesh: THREE.Group;
      basePos: THREE.Vector3;
      rotationSpeed: THREE.Vector3;
      floatPhase: number;
      floatSpeed: number;
    }

    const floatingBooks: FloatingBookData[] = [];

    const create3DBookMesh = (coverHex: number, accentHex: number, titleText: string) => {
      const bookGroup = new THREE.Group();

      // Cover & Spine
      const bookWidth = 0.95;
      const bookHeight = 1.35;
      const bookThickness = 0.22;

      // Cover material
      const coverMat = new THREE.MeshStandardMaterial({
        color: coverHex,
        roughness: 0.35,
        metalness: 0.3
      });

      // Pages material (creamy white)
      const pagesMat = new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.7,
        metalness: 0.05
      });

      // Gold/Cyan Accent
      const accentMat = new THREE.MeshStandardMaterial({
        color: accentHex,
        emissive: accentHex,
        emissiveIntensity: 0.4,
        roughness: 0.2,
        metalness: 0.8
      });

      // Main book body (pages)
      const pageGeo = new THREE.BoxGeometry(bookWidth * 0.92, bookHeight * 0.95, bookThickness * 0.88);
      const pageMesh = new THREE.Mesh(pageGeo, pagesMat);
      pageMesh.position.set(0.02, 0, 0);
      bookGroup.add(pageMesh);

      // Front cover
      const frontCoverGeo = new THREE.BoxGeometry(bookWidth, bookHeight, 0.025);
      const frontCover = new THREE.Mesh(frontCoverGeo, coverMat);
      frontCover.position.set(0, 0, bookThickness / 2);
      bookGroup.add(frontCover);

      // Back cover
      const backCover = new THREE.Mesh(frontCoverGeo, coverMat);
      backCover.position.set(0, 0, -bookThickness / 2);
      bookGroup.add(backCover);

      // Spine
      const spineGeo = new THREE.BoxGeometry(0.03, bookHeight, bookThickness);
      const spine = new THREE.Mesh(spineGeo, coverMat);
      spine.position.set(-bookWidth / 2, 0, 0);
      bookGroup.add(spine);

      // Glowing emblem on front cover
      const emblemGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.01, 16);
      emblemGeo.rotateX(Math.PI / 2);
      const emblem = new THREE.Mesh(emblemGeo, accentMat);
      emblem.position.set(0, 0.2, bookThickness / 2 + 0.015);
      bookGroup.add(emblem);

      // Golden foil stripes
      const stripeGeo = new THREE.BoxGeometry(bookWidth * 0.75, 0.04, 0.01);
      const stripe1 = new THREE.Mesh(stripeGeo, accentMat);
      stripe1.position.set(0, -0.25, bookThickness / 2 + 0.015);
      bookGroup.add(stripe1);

      return bookGroup;
    };

    // Spawn 5 floating aesthetic books
    const bookConfigs = [
      { cover: 0x1e1b4b, accent: 0xa855f7, title: 'Algorithms', pos: new THREE.Vector3(-2.6, 0.8, -0.5), scale: 1.1 },
      { cover: 0x064e3b, accent: 0x34d399, title: 'Networks', pos: new THREE.Vector3(2.4, 0.9, -0.8), scale: 1.05 },
      { cover: 0x311042, accent: 0xc084fc, title: 'OS Concepts', pos: new THREE.Vector3(-1.8, -1.2, 0.2), scale: 0.95 },
      { cover: 0x172554, accent: 0x38bdf8, title: 'Deep Learning', pos: new THREE.Vector3(2.2, -1.1, 0.1), scale: 0.9 },
      { cover: 0x1c1917, accent: 0xfbbf24, title: 'Databases', pos: new THREE.Vector3(0, 2.2, -1.8), scale: 1.15 }
    ];

    bookConfigs.forEach((cfg, idx) => {
      const mesh = create3DBookMesh(cfg.cover, cfg.accent, cfg.title);
      mesh.position.copy(cfg.pos);
      mesh.scale.setScalar(cfg.scale);
      mesh.rotation.y = (idx % 2 === 0 ? 0.35 : -0.4) + Math.random() * 0.2;
      mesh.rotation.x = 0.15;
      mesh.rotation.z = (Math.random() - 0.5) * 0.2;
      booksGroup.add(mesh);

      floatingBooks.push({
        mesh,
        basePos: cfg.pos.clone(),
        rotationSpeed: new THREE.Vector3(0.002, 0.003, 0.001),
        floatPhase: idx * 1.3,
        floatSpeed: 1.2 + idx * 0.2
      });
    });

    // 6. Holographic Bookshelf Backdrop
    const shelfGroup = new THREE.Group();
    const shelfMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.4
    });
    const shelfGlowMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.35
    });

    for (let s = -1; s <= 1; s++) {
      const shelfBar = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.06, 0.8), shelfMat);
      shelfBar.position.set(0, s * 1.6 - 0.3, -3.2);
      shelfGroup.add(shelfBar);

      const glowLine = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.02, 0.05), shelfGlowMat);
      glowLine.position.set(0, s * 1.6 - 0.33, -2.8);
      shelfGroup.add(glowLine);
    }
    scene.add(shelfGroup);

    // 7. Futuristic AI Assistant Companion (Orbiting Holographic Bot)
    const botGroup = new THREE.Group();
    const botHeadMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.2,
      metalness: 0.9
    });
    const botVisorMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.95
    });
    const botGlowMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.8
    });

    // Head Sphere
    const botHead = new THREE.Mesh(new THREE.SphereGeometry(0.32, 32, 32), botHeadMat);
    botGroup.add(botHead);

    // Visor / Glowing Eye Band
    const botVisor = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.12, 32, 1, true), botVisorMat);
    botVisor.rotation.x = Math.PI / 2;
    botGroup.add(botVisor);

    // Halo / Energy Ring
    const ringGeo = new THREE.TorusGeometry(0.48, 0.018, 16, 64);
    const botRing = new THREE.Mesh(ringGeo, botGlowMat);
    botRing.rotation.x = Math.PI / 3;
    botGroup.add(botRing);

    botGroup.position.set(0, 0.1, 1.2);
    scene.add(botGroup);

    // 8. Orbiting Educational & Mathematical Glyphs
    const glyphsGroup = new THREE.Group();
    const symbolMaterial = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.7
    });

    // Geometric primitives representing abstraction (Torus, Icosahedron, Octahedron, Tetrahedron)
    const geom1 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.18, 0), symbolMaterial);
    geom1.position.set(-1.2, 1.8, 0.5);
    glyphsGroup.add(geom1);

    const geom2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), symbolMaterial);
    geom2.position.set(1.4, 1.9, 0.3);
    glyphsGroup.add(geom2);

    const geom3 = new THREE.Mesh(new THREE.TetrahedronGeometry(0.15, 0), symbolMaterial);
    geom3.position.set(-0.8, -1.8, 0.8);
    glyphsGroup.add(geom3);

    const geom4 = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 12, 24), symbolMaterial);
    geom4.position.set(1.1, -1.6, 0.6);
    glyphsGroup.add(geom4);

    scene.add(glyphsGroup);

    // 9. Mouse interaction handler
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mousePosition.current.targetX = x * 0.8;
      mousePosition.current.targetY = y * 0.6;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 10. Resize Observer
    const resizeObserver = new ResizeObserver(entries => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        }
      }
    });
    resizeObserver.observe(container);

    // 11. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation
      mousePosition.current.x += (mousePosition.current.targetX - mousePosition.current.x) * 0.05;
      mousePosition.current.y += (mousePosition.current.targetY - mousePosition.current.y) * 0.05;

      // Parallax camera movement
      camera.position.x = mousePosition.current.x * 0.8;
      camera.position.y = 1.2 + mousePosition.current.y * 0.6;
      camera.lookAt(0, 0.2, 0);

      // Animate floating books
      floatingBooks.forEach((fb, idx) => {
        const floatOffset = Math.sin(elapsedTime * fb.floatSpeed + fb.floatPhase) * 0.12;
        fb.mesh.position.y = fb.basePos.y + floatOffset;
        fb.mesh.position.x = fb.basePos.x + Math.cos(elapsedTime * 0.5 + idx) * 0.04;
        fb.mesh.rotation.y += fb.rotationSpeed.y;
        fb.mesh.rotation.x = 0.15 + Math.sin(elapsedTime * 0.8 + idx) * 0.05;
      });

      // Animate Bot
      const botFloat = Math.sin(elapsedTime * 2.2) * 0.08;
      botGroup.position.y = 0.1 + botFloat;
      botGroup.position.x = Math.sin(elapsedTime * 0.9) * 0.25;
      botRing.rotation.z += 0.02;
      botRing.rotation.y += 0.01;
      botGroup.rotation.y = mousePosition.current.x * 0.6 + Math.sin(elapsedTime * 0.5) * 0.15;

      // Animate mathematical geometric glyphs
      geom1.rotation.x += 0.015;
      geom1.rotation.y += 0.02;
      geom2.rotation.y += 0.018;
      geom2.rotation.z += 0.012;
      geom3.rotation.x -= 0.014;
      geom3.rotation.z += 0.016;
      geom4.rotation.x += 0.02;
      geom4.rotation.y -= 0.015;

      // Rotate particle field slowly
      particleField.rotation.y = elapsedTime * 0.03;
      particleField.rotation.x = elapsedTime * 0.015;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full absolute inset-0 pointer-events-auto overflow-hidden"
      style={{ zIndex: 0 }}
      id="hero-3d-canvas-container"
    />
  );
};
