import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  applyStudioEnvironment,
  createContactShadowTexture,
  detectSoftwareGl,
  disposeThreeHierarchy,
  isWebGLAvailable,
} from './webglUtils';

const _targetPointer = { x: 0, y: 0 };

function createAnatomicalMolarCrownGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 72, 56);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const nx = v.x;
    const ny = v.y;
    const nz = v.z;

    // Slight squaring of horizontal profile (rounded rectangular molar contour)
    const rHoriz = Math.hypot(nx, nz) + 1e-6;
    const angle = Math.atan2(nz, nx);
    const squareFactor = 1 + 0.085 * Math.cos(4 * angle + Math.PI);
    const buccoLingualBulge = 1 + 0.06 * Math.sin(angle) ** 2;

    // Cervical taper near bottom of crown (ny < 0)
    let radialScale = 1.05 * squareFactor * buccoLingualBulge;
    if (ny < 0.05) {
      const t = THREE.MathUtils.clamp((0.05 - ny) / 1.05, 0, 1);
      radialScale *= 1 - 0.34 * Math.pow(t, 1.35);
    }

    let x = nx * radialScale;
    let z = nz * radialScale * 0.94;
    let y = ny * 0.86;

    // Occlusal table & 4 anatomical cusps on upper hemisphere
    if (ny > 0.15) {
      const topBlend = THREE.MathUtils.smoothstep(ny, 0.15, 0.85);
      // Four cusps positioned in quadrants
      const cusp1 = Math.exp(-((nx - 0.44) ** 2 + (nz - 0.4) ** 2) * 3.6);
      const cusp2 = Math.exp(-((nx + 0.44) ** 2 + (nz - 0.4) ** 2) * 3.8);
      const cusp3 = Math.exp(-((nx - 0.42) ** 2 + (nz + 0.42) ** 2) * 3.5);
      const cusp4 = Math.exp(-((nx + 0.44) ** 2 + (nz + 0.42) ** 2) * 3.9);

      // Central fossa and mesial-distal developmental groove
      const centralFossa = Math.exp(-(nx ** 2 + nz ** 2) * 5.2);
      const grooveX = Math.exp(-(nz ** 2) * 28) * Math.exp(-(nx ** 2) * 1.4);
      const grooveZ = Math.exp(-(nx ** 2) * 28) * Math.exp(-(nz ** 2) * 1.4);

      const occlusalHeight =
        0.58 +
        0.24 * (cusp1 + cusp2 + cusp3 + cusp4) -
        0.24 * centralFossa -
        0.085 * grooveX -
        0.07 * grooveZ;

      y = THREE.MathUtils.lerp(y, occlusalHeight, topBlend);
    }

    // Subtle facial/lingual cervical ridge near neck
    if (ny < -0.15 && ny > -0.7) {
      const bulge = Math.exp(-((ny + 0.32) ** 2) * 14) * 0.04;
      x *= 1 + bulge;
      z *= 1 + bulge;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

function createCurvedRootGeometry(
  curvePoints: THREE.Vector3[],
  baseRadius: number,
  tipRadius: number
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(curvePoints);
  const radialSegments = 24;
  const tubularSegments = 32;
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const p = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const radius = THREE.MathUtils.lerp(baseRadius, tipRadius, Math.pow(t, 0.85));

    for (let j = 0; j <= radialSegments; j++) {
      const theta = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(theta);
      const cos = -Math.cos(theta);
      // Slightly oval root cross-section
      const rx = radius * 1.08;
      const rz = radius * 0.88;
      const vx = p.x + rx * cos * N.x + rz * sin * B.x;
      const vy = p.y + rx * cos * N.y + rz * sin * B.y;
      const vz = p.z + rx * cos * N.z + rz * sin * B.z;
      positions.push(vx, vy, vz);
      uvs.push(j / radialSegments, t);
    }
  }

  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * (radialSegments + 1) + j;
      const b = (i + 1) * (radialSegments + 1) + j;
      const c = (i + 1) * (radialSegments + 1) + (j + 1);
      const d = i * (radialSegments + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  // Cap the apex tip smoothly
  const apexCenterIndex = positions.length / 3;
  const tipPoint = curve.getPointAt(1);
  positions.push(tipPoint.x, tipPoint.y - 0.015, tipPoint.z);
  uvs.push(0.5, 1);
  const lastRingStart = tubularSegments * (radialSegments + 1);
  for (let j = 0; j < radialSegments; j++) {
    indices.push(lastRingStart + j, apexCenterIndex, lastRingStart + j + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function StaticMolarFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center bg-[#F0E7DB]/60 p-8"
      role="img"
      aria-label="Sculptural porcelain molar tooth illustration"
    >
      <svg
        viewBox="0 0 320 340"
        className="h-72 w-72 drop-shadow-sm sm:h-80 sm:w-80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="enamelGrad" cx="40%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#F5F0E6" />
            <stop offset="100%" stopColor="#DFD5C3" />
          </radialGradient>
          <linearGradient id="rootGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EAE0CF" />
            <stop offset="100%" stopColor="#D3C3AA" />
          </linearGradient>
        </defs>
        <ellipse cx="160" cy="312" rx="74" ry="12" fill="#183D35" fillOpacity="0.09" />
        <path
          d="M95 162C90 210 92 272 114 294C124 302 135 280 144 235C150 205 154 202 160 202C166 202 170 205 176 235C185 280 196 302 206 294C228 272 230 210 225 162Z"
          fill="url(#rootGrad)"
          stroke="#C2A478"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M72 98C72 60 100 42 128 48C144 52 152 60 160 60C168 60 176 52 192 48C220 42 248 60 248 98C248 136 226 168 206 176C184 185 136 185 114 176C94 168 72 136 72 98Z"
          fill="url(#enamelGrad)"
          stroke="#C2A478"
          strokeOpacity="0.55"
          strokeWidth="1.4"
        />
        <path
          d="M112 88C130 98 145 102 160 102C175 102 190 98 208 88"
          stroke="#C2A478"
          strokeOpacity="0.4"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M160 72C160 92 160 112 160 128"
          stroke="#C2A478"
          strokeOpacity="0.3"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function HeroMolarCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglSupported, setWebglSupported] = useState<boolean>(() => isWebGLAvailable());
  const [isPaused, setIsPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const isPausedRef = useRef(isPaused);
  const resetCallbackRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount || !webglSupported) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = mount.clientWidth || 520;
    const height = mount.clientHeight || 520;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglSupported(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTexture = applyStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 40);
    const defaultCameraPos = new THREE.Vector3(0.35, 0.95, 5.15);
    camera.position.copy(defaultCameraPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.rotateSpeed = 0.72;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.target.set(0, -0.05, 0);
    controls.update();

    // Studio lighting rig (warm key, cool hemisphere fill, champagne rim)
    const hemiLight = new THREE.HemisphereLight(0xf6f8f5, 0xd8cbb8, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ea, 1.65);
    keyLight.position.set(3.4, 4.6, 3.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -2.2;
    keyLight.shadow.camera.right = 2.2;
    keyLight.shadow.camera.top = 2.2;
    keyLight.shadow.camera.bottom = -2.2;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd9e4de, 0.65);
    fillLight.position.set(-3.8, 1.5, 2.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xead3b3, 0.95);
    rimLight.position.set(-1.5, 3.0, -4.0);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xfffaf0, 1.8, 3.2, 2.2);
      softbox.position.set(2.4, 2.8, 3.0);
      softbox.lookAt(0, 0.2, 0);
      scene.add(softbox);
    }

    // Anatomical Molar Group (composite multi-part geometry)
    const toothPivot = new THREE.Group();
    const toothGroup = new THREE.Group();
    toothPivot.add(toothGroup);
    scene.add(toothPivot);

    const enamelMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf9f6ef,
      roughness: 0.14,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      ior: 1.54,
      reflectivity: 0.68,
      sheen: 0.25,
      sheenRoughness: 0.35,
      sheenColor: new THREE.Color(0xfff2dc),
      envMapIntensity: 0.95,
    });

    const dentinRootMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xeae0cf,
      roughness: 0.44,
      metalness: 0.0,
      clearcoat: 0.12,
      clearcoatRoughness: 0.4,
      envMapIntensity: 0.55,
    });

    const collarMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf1eadc,
      roughness: 0.28,
      metalness: 0.0,
      clearcoat: 0.4,
      clearcoatRoughness: 0.25,
    });

    // 1. Sculpted anatomical crown
    const crownGeo = createAnatomicalMolarCrownGeometry();
    const crownMesh = new THREE.Mesh(crownGeo, enamelMaterial);
    crownMesh.position.set(0, 0.42, 0);
    crownMesh.castShadow = !isSoftwareGl;
    crownMesh.receiveShadow = !isSoftwareGl;
    toothGroup.add(crownMesh);

    // 2. Cementoenamel junction / furcation trunk
    const furcationGeo = new THREE.CylinderGeometry(0.66, 0.54, 0.34, 36);
    const furcationMesh = new THREE.Mesh(furcationGeo, collarMaterial);
    furcationMesh.position.set(0, -0.24, 0);
    furcationMesh.castShadow = !isSoftwareGl;
    toothGroup.add(furcationMesh);

    // 3. Mesiobuccal root
    const mbRootGeo = createCurvedRootGeometry(
      [
        new THREE.Vector3(-0.34, -0.32, 0.24),
        new THREE.Vector3(-0.44, -0.78, 0.3),
        new THREE.Vector3(-0.46, -1.24, 0.22),
        new THREE.Vector3(-0.36, -1.56, 0.12),
      ],
      0.27,
      0.06
    );
    const mbRootMesh = new THREE.Mesh(mbRootGeo, dentinRootMaterial);
    mbRootMesh.castShadow = !isSoftwareGl;
    toothGroup.add(mbRootMesh);

    // 4. Distobuccal root
    const dbRootGeo = createCurvedRootGeometry(
      [
        new THREE.Vector3(0.34, -0.32, 0.24),
        new THREE.Vector3(0.45, -0.78, 0.26),
        new THREE.Vector3(0.44, -1.22, 0.14),
        new THREE.Vector3(0.32, -1.52, 0.04),
      ],
      0.26,
      0.055
    );
    const dbRootMesh = new THREE.Mesh(dbRootGeo, dentinRootMaterial);
    dbRootMesh.castShadow = !isSoftwareGl;
    toothGroup.add(dbRootMesh);

    // 5. Palatal / Lingual primary root
    const palatalRootGeo = createCurvedRootGeometry(
      [
        new THREE.Vector3(0.0, -0.32, -0.26),
        new THREE.Vector3(-0.02, -0.82, -0.42),
        new THREE.Vector3(0.0, -1.32, -0.38),
        new THREE.Vector3(0.04, -1.66, -0.22),
      ],
      0.3,
      0.065
    );
    const palatalRootMesh = new THREE.Mesh(palatalRootGeo, dentinRootMaterial);
    palatalRootMesh.castShadow = !isSoftwareGl;
    toothGroup.add(palatalRootMesh);

    // Subtle champagne architectural ring pedestal & contact shadow
    const ringGeo = new THREE.RingGeometry(1.12, 1.155, 64);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc2a478,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    const pedestalRing = new THREE.Mesh(ringGeo, ringMat);
    pedestalRing.position.set(0, -1.86, 0);
    scene.add(pedestalRing);

    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 2.8),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.72,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.88, 0);
    scene.add(shadowPlane);

    // Slight initial sculptural presentation tilt
    toothGroup.rotation.set(0.14, -0.45, 0.06);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let resetTargetActive = false;
    resetCallbackRef.current = () => {
      resetTargetActive = true;
      requestAnimationRender();
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      _targetPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _targetPointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    mount.addEventListener('pointermove', handlePointerMove, { passive: true });

    let isUserDragging = false;
    controls.addEventListener('start', () => {
      isUserDragging = true;
      resetTargetActive = false;
    });
    controls.addEventListener('end', () => {
      isUserDragging = false;
    });

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglSupported(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 200);
      const h = Math.max(entry.contentRect.height, 200);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(mount);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) scheduleTick();
      },
      { threshold: 0.05 }
    );
    io.observe(mount);

    let frameId = 0;
    let isDisposed = false;
    let lastTime = performance.now();
    let elapsedAnim = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (isDisposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function requestAnimationRender() {
      if (isDisposed) return;
      renderer.render(scene, camera);
    }

    function tick(now?: number) {
      if (isDisposed || !isVisible) return;
      const current = now ?? performance.now();
      const delta = Math.min((current - lastTime) / 1000, 0.08);
      lastTime = current;

      if (!isPausedRef.current && !isUserDragging) {
        elapsedAnim += delta;
        toothGroup.rotation.y += delta * 0.28;
        toothPivot.position.y = Math.sin(elapsedAnim * 1.45) * 0.075;
      }

      // Mouse-responsive gentle tilt
      const targetTiltX = isPausedRef.current ? 0 : _targetPointer.y * 0.14;
      const targetTiltZ = isPausedRef.current ? 0 : -_targetPointer.x * 0.12;
      toothPivot.rotation.x = THREE.MathUtils.damp(toothPivot.rotation.x, targetTiltX, 5, delta);
      toothPivot.rotation.z = THREE.MathUtils.damp(toothPivot.rotation.z, targetTiltZ, 5, delta);

      if (resetTargetActive) {
        camera.position.lerp(defaultCameraPos, 1 - Math.exp(-8 * delta));
        controls.target.lerp(new THREE.Vector3(0, -0.05, 0), 1 - Math.exp(-8 * delta));
        if (camera.position.distanceTo(defaultCameraPos) < 0.015) {
          camera.position.copy(defaultCameraPos);
          toothGroup.rotation.set(0.14, -0.45, 0.06);
          resetTargetActive = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(() => tick());
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    function scheduleTick() {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      lastTime = performance.now();
      tick();
    }

    scheduleTick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      io.disconnect();
      resizeObserver.disconnect();
      mount.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      controls.dispose();
      envTexture.dispose();
      disposeThreeHierarchy(scene);
      renderer.dispose();
    };
  }, [webglSupported]);

  return (
    <div className="relative flex h-[410px] w-full flex-col justify-between overflow-hidden bg-[#F0E7DB]/70 sm:h-[480px] lg:h-[560px]">
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D porcelain molar tooth model. Drag to rotate."
      >
        {!webglSupported && <StaticMolarFallback />}
      </div>

      {/* Subtle architectural corner markers */}
      <div className="pointer-events-none absolute top-4 left-5 flex items-center gap-3 text-xs tracking-wide text-[#183D35]/70">
        <span>Anatomical Enamel Study</span>
        <span aria-hidden="true">·</span>
        <span>Drag to inspect</span>
      </div>

      {/* Clean minimal dock controls */}
      {webglSupported && (
        <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[#183D35]/65">
            Ceramic crown · Trifurcated root study
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#183D35]/20 bg-[#FAF8F3]/95 px-3.5 py-1.5 text-xs font-medium text-[#183D35] transition-colors hover:border-[#183D35] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
              aria-pressed={isPaused}
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="whitespace-nowrap">Resume Motion</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="whitespace-nowrap">Pause Motion</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => resetCallbackRef.current?.()}
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#183D35]/20 bg-[#FAF8F3]/95 px-3.5 py-1.5 text-xs font-medium text-[#183D35] transition-colors hover:border-[#183D35] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="whitespace-nowrap">Reset View</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
