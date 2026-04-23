import { useEffect, useRef } from "react";
import * as THREE from "three";

const CONNECTION_POINTS = [
  { label: "Paris", lat: 48.8566, lon: 2.3522 },
  { label: "New York", lat: 40.7128, lon: -74.006 },
  { label: "Sao Paulo", lat: -23.5505, lon: -46.6333 },
  { label: "Lagos", lat: 6.5244, lon: 3.3792 },
  { label: "Dubai", lat: 25.2048, lon: 55.2708 },
  { label: "Mumbai", lat: 19.076, lon: 72.8777 },
  { label: "Singapore", lat: 1.3521, lon: 103.8198 },
  { label: "Tokyo", lat: 35.6762, lon: 139.6503 },
  { label: "Sydney", lat: -33.8688, lon: 151.2093 },
];

/**
 * Calcualte lat lon to vector
 */
function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

/**
 * Create point textures in canvas
 * @returns canvas texture
 */
function createPointTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return null;
  }

  const gradient = ctx.createRadialGradient(64, 64, 6, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255, 245, 180, 1)");
  gradient.addColorStop(0.25, "rgba(255, 214, 10, 1)");
  gradient.addColorStop(0.55, "rgba(255, 214, 10, 0.45)");
  gradient.addColorStop(1, "rgba(255, 214, 10, 0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Main component
 * @returns globe
 */
export default function InteractiveGlobe() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return undefined;
    }

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0.2, 8.6);

    const root = new THREE.Group();
    scene.add(root);
    root.rotation.y = -0.48;
    root.rotation.x = 0.18;

    const ambientLight = new THREE.AmbientLight("#ffffff", 1.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight("#fff7d1", 2.8);
    keyLight.position.set(6, 3, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#ffd60a", 1.6);
    rimLight.position.set(-8, -2, -5);
    scene.add(rimLight);

    const textureLoader = new THREE.TextureLoader();
    const earthTexture = textureLoader.load("/textures/earth_atmos_2048.jpg");
    earthTexture.colorSpace = THREE.SRGBColorSpace;
    earthTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const earthGeometry = new THREE.SphereGeometry(2.65, 96, 96);
    const earthMaterial = new THREE.MeshStandardMaterial({
      color: "#ffe6a0",
      map: earthTexture,
      emissive: "#7a5f00",
      emissiveIntensity: 0.2,
      metalness: 0.08,
      roughness: 0.94,
    });
    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    root.add(earth);

    const earthTint = new THREE.Mesh(
      new THREE.SphereGeometry(2.67, 96, 96),
      new THREE.MeshBasicMaterial({
        color: "#ffd60a",
        transparent: true,
        opacity: 0.07,
      }),
    );
    root.add(earthTint);

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(2.9, 64, 64),
      new THREE.MeshBasicMaterial({
        color: "#ffd60a",
        transparent: true,
        opacity: 0.08,
        side: THREE.BackSide,
      }),
    );
    root.add(atmosphere);

    const grid = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.SphereGeometry(2.68, 16, 12)),
      new THREE.LineBasicMaterial({
        color: "#fff2b8",
        transparent: true,
        opacity: 0.08,
      }),
    );
    root.add(grid);

    const starGeometry = new THREE.BufferGeometry();
    const starCount = 1200;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      const radius = 12 + Math.random() * 12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.cos(phi);
      starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        color: "#fff5c2",
        transparent: true,
        opacity: 0.8,
        size: 0.05,
        sizeAttenuation: true,
      }),
    );
    scene.add(stars);

    const pointTexture = createPointTexture();
    const markerGroup = new THREE.Group();
    root.add(markerGroup);

    CONNECTION_POINTS.forEach((point) => {
      const position = latLonToVector3(point.lat, point.lon, 2.78);

      const marker = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: pointTexture,
          color: "#ffd60a",
          transparent: true,
          depthWrite: false,
        }),
      );
      marker.position.copy(position);
      marker.scale.setScalar(0.26);
      marker.userData = { label: point.label, baseScale: 0.26 };
      markerGroup.add(marker);

      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.01, 0.3, 8),
        new THREE.MeshBasicMaterial({ color: "#fff5c2" }),
      );
      stem.position.copy(position.clone().multiplyScalar(0.95));
      stem.lookAt(position);
      stem.rotateX(Math.PI / 2);
      markerGroup.add(stem);
    });

    for (let i = 0; i < CONNECTION_POINTS.length; i += 1) {
      const start = latLonToVector3(CONNECTION_POINTS[i].lat, CONNECTION_POINTS[i].lon, 2.78);
      const end = latLonToVector3(
        CONNECTION_POINTS[(i + 2) % CONNECTION_POINTS.length].lat,
        CONNECTION_POINTS[(i + 2) % CONNECTION_POINTS.length].lon,
        2.78,
      );
      const arcMid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(4.3);
      const curve = new THREE.QuadraticBezierCurve3(start, arcMid, end);
      const curvePoints = curve.getPoints(64);
      const geometry = new THREE.BufferGeometry().setFromPoints(curvePoints);
      const line = new THREE.Line(
        geometry,
        new THREE.LineBasicMaterial({
          color: "#ffd60a",
          transparent: true,
          opacity: 0.28,
        }),
      );
      root.add(line);
    }

    const pointer = new THREE.Vector2();
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let pointerTargetX = root.rotation.y;
    let pointerTargetY = root.rotation.x;

    const onResize = () => {
      if (!container) {
        return;
      }
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    const onPointerDown = (event) => {
      isDragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
    };

    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      if (!isDragging) {
        return;
      }

      const deltaX = event.clientX - lastX;
      const deltaY = event.clientY - lastY;
      pointerTargetX += deltaX * 0.0045;
      pointerTargetY += deltaY * 0.0035;
      pointerTargetY = THREE.MathUtils.clamp(pointerTargetY, -0.55, 0.55);

      lastX = event.clientX;
      lastY = event.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const clock = new THREE.Clock();
    const raycaster = new THREE.Raycaster();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      root.rotation.y += 0.0018;
      root.rotation.y += (pointerTargetX - root.rotation.y) * 0.035;
      root.rotation.x += (pointerTargetY - root.rotation.x) * 0.04;

      stars.rotation.y = elapsed * 0.02;
      atmosphere.scale.setScalar(1 + Math.sin(elapsed * 1.4) * 0.01);

      raycaster.setFromCamera(pointer, camera);
      const intersections = raycaster.intersectObjects(markerGroup.children, false);
      const hovered = intersections[0]?.object;

      markerGroup.children.forEach((child, index) => {
        if (child instanceof THREE.Sprite) {
          const baseScale = child.userData.baseScale ?? 0.26;
          const isHovered = child === hovered;
          const pulse = 1 + Math.sin(elapsed * 2.5 + index) * 0.12;
          const targetScale = isHovered ? baseScale * 1.45 : baseScale * pulse;
          child.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
        }
      });

      renderer.render(scene, camera);
      animationFrameId = window.requestAnimationFrame(animate);
    };

    let animationFrameId = window.requestAnimationFrame(animate);

    window.addEventListener("resize", onResize);
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointerleave", onPointerUp);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointerleave", onPointerUp);
      container.removeEventListener("pointerdown", onPointerDown);

      scene.traverse((object) => {
        if (object.geometry) {
          object.geometry.dispose();
        }
        if (Array.isArray(object.material)) {
          object.material.forEach((material) => material.dispose());
        } else if (object.material) {
          object.material.dispose();
        }
      });

      earthTexture?.dispose();
      pointTexture?.dispose();
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-10 rounded-full bg-canary/12 blur-3xl" />
      <div className="card-brutal relative overflow-hidden rounded-[2rem] border-2 border-charcoal bg-charcoal">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,214,10,0.18),_transparent_40%),linear-gradient(180deg,_rgba(255,255,255,0.04),_transparent_60%)]" />
        <div
          ref={containerRef}
          className="relative z-10 h-[320px] w-full cursor-grab touch-none md:h-[380px] xl:h-[440px]"
        />
        <div className="pointer-events-none absolute bottom-4 left-4 z-20 max-w-[210px] rounded-xl border border-white/10 bg-foreground/55 px-4 py-3 text-white backdrop-blur-sm">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-canary">
            Réseau mondial
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            Faites glisser le globe pour explorer les pôles de connexion actifs.
          </p>
        </div>
      </div>
    </div>
  );
}
