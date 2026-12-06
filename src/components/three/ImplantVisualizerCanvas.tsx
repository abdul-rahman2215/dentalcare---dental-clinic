import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Layers, RotateCcw } from 'lucide-react';
import {
  applyStudioEnvironment,
  createContactShadowTexture,
  detectSoftwareGl,
  disposeThreeHierarchy,
  isWebGLAvailable,
} from './webglUtils';

export type ImplantPartKey = 'all' | 'crown' | 'abutment' | 'fixture';

interface ImplantPartInfo {
  key: ImplantPartKey;
  label: string;
  materialNote: string;
  description: string;
}

const IMPLANT_PARTS: ImplantPartInfo[] = [
  {
    key: 'all',
    label: 'Complete System',
    materialNote: 'Three-part biomechanical restoration',
    description:
      'Toggle between assembled and exploded views to see how the ceramic crown, titanium abutment, and root-form implant fixture fit together.',
  },
  {
    key: 'crown',
    label: 'Ceramic Crown',
    materialNote: 'Layered lithium disilicate or zirconia',
    description:
      'Custom-shaded to match neighbouring tooth translucency and sculpted to distribute natural chewing contacts smoothly.',
  },
  {
    key: 'abutment',
    label: 'Precision Abutment',
    materialNote: 'Anodized titanium connector collar',
    description:
      'Links the submerged implant fixture to the visible crown, supporting soft gum contour and anti-rotation precision.',
  },
  {
    key: 'fixture',
    label: 'Implant Fixture',
    materialNote: 'Biocompatible threaded root cylinder',
    description:
      'Placed cleanly within the jawbone where microscopic surface texture encourages bone cells to stabilize around the threads.',
  },
];

function createImplantCrownGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.68, 56, 44);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const nx = v.x / 0.68;
    const ny = v.y / 0.68;
    const nz = v.z / 0.68;

    const angle = Math.atan2(nz, nx);
    const contour = 1 + 0.07 * Math.cos(4 * angle + Math.PI);
    let rScale = contour;
    if (ny < 0) {
      const t = THREE.MathUtils.clamp(-ny, 0, 1);
      rScale *= 1 - 0.34 * Math.pow(t, 1.3);
    }

    let y = v.y * 0.92;
    if (ny > 0.15) {
      const blend = THREE.MathUtils.smoothstep(ny, 0.15, 0.85);
      const cuspA = Math.exp(-((nx - 0.42) ** 2 + (nz - 0.38) ** 2) * 3.8);
      const cuspB = Math.exp(-((nx + 0.42) ** 2 + (nz - 0.38) ** 2) * 3.8);
      const cuspC = Math.exp(-((nx - 0.4) ** 2 + (nz + 0.38) ** 2) * 3.8);
      const cuspD = Math.exp(-((nx + 0.4) ** 2 + (nz + 0.38) ** 2) * 3.8);
      const fossa = Math.exp(-(nx ** 2 + nz ** 2) * 5.2);
      const occlusalY = 0.42 + 0.17 * (cuspA + cuspB + cuspC + cuspD) - 0.15 * fossa;
      y = THREE.MathUtils.lerp(y, occlusalY, blend);
    }

    pos.setXYZ(i, v.x * rScale, y, v.z * rScale * 0.94);
  }

  geo.computeVertexNormals();
  return geo;
}

function createSpiralThreadGeometry(): THREE.BufferGeometry {
  const points: THREE.Vector3[] = [];
  const turns = 7.5;
  const steps = 220;
  const startY = 0.25;
  const endY = -1.25;

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    const y = THREE.MathUtils.lerp(startY, endY, t);
    const taper = 1 - 0.36 * Math.pow(t, 1.35);
    const radius = 0.34 * taper;
    points.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
  }

  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.TubeGeometry(curve, 200, 0.036, 8, false);
}

function StaticImplantFallback({ exploded }: { exploded: boolean }) {
  return (
    <div
      className="flex h-full w-full items-center justify-center bg-[#F0E7DB]/70 p-8"
      role="img"
      aria-label="Three-part dental implant diagram showing crown, abutment, and fixture"
    >
      <svg viewBox="0 0 260 360" className="h-72 w-56" fill="none">
        <g transform={`translate(0, ${exploded ? -28 : 0})`}>
          <path
            d="M78 72C78 44 102 34 130 40C158 34 182 44 182 72C182 104 168 124 156 130H104C92 124 78 104 78 72Z"
            fill="#F9F6EF"
            stroke="#183D35"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
        </g>
        <g transform={`translate(0, ${exploded ? 0 : 0})`}>
          <path
            d="M108 136H152L146 184H114L108 136Z"
            fill="#C2A478"
            fillOpacity="0.75"
            stroke="#183D35"
            strokeOpacity="0.5"
            strokeWidth="1.4"
          />
        </g>
        <g transform={`translate(0, ${exploded ? 28 : 0})`}>
          <path
            d="M110 190H150L142 308C141 316 136 322 130 322C124 322 119 316 118 308L110 190Z"
            fill="#A8B9A4"
            fillOpacity="0.65"
            stroke="#183D35"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
        </g>
      </svg>
    </div>
  );
}

export function ImplantVisualizerCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglSupported, setWebglSupported] = useState<boolean>(() => isWebGLAvailable());
  const [isExploded, setIsExploded] = useState<boolean>(false);
  const [activePart, setActivePart] = useState<ImplantPartKey>('all');

  const isExplodedRef = useRef(isExploded);
  const activePartRef = useRef(activePart);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const resetViewRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    isExplodedRef.current = isExploded;
    requestRenderRef.current?.();
  }, [isExploded]);

  useEffect(() => {
    activePartRef.current = activePart;
    requestRenderRef.current?.();
  }, [activePart]);

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount || !webglSupported) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = mount.clientWidth || 540;
    const height = mount.clientHeight || 460;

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
    renderer.toneMappingExposure = 1.1;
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

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    const defaultCamPos = new THREE.Vector3(2.4, 1.35, 5.1);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.78;
    controls.target.set(0, 0.15, 0);
    controls.update();

    const hemiLight = new THREE.HemisphereLight(0xf6f8f5, 0xd8cbb8, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ea, 1.6);
    keyLight.position.set(3.2, 4.4, 3.6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xead3b3, 0.95);
    rimLight.position.set(-2.4, 2.5, -3.5);
    scene.add(rimLight);

    // Three modular implant sub-groups
    const implantRoot = new THREE.Group();
    scene.add(implantRoot);

    const crownMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf9f6ef,
      roughness: 0.14,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      ior: 1.54,
      envMapIntensity: 0.95,
    });

    const abutmentMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xc8aa78,
      roughness: 0.2,
      metalness: 0.92,
      anisotropy: 0.75,
      envMapIntensity: 1.1,
    });

    const titaniumMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xb7c0c4,
      roughness: 0.28,
      metalness: 0.88,
      anisotropy: 0.65,
      envMapIntensity: 1.0,
    });

    // 1. Crown Group
    const crownGroup = new THREE.Group();
    const crownMesh = new THREE.Mesh(createImplantCrownGeometry(), crownMaterial);
    crownMesh.castShadow = !isSoftwareGl;
    crownGroup.add(crownMesh);

    // Subtle porcelain margin ring
    const marginGeo = new THREE.TorusGeometry(0.42, 0.035, 16, 48);
    marginGeo.rotateX(Math.PI / 2);
    const marginMesh = new THREE.Mesh(marginGeo, crownMaterial);
    marginMesh.position.y = -0.52;
    crownGroup.add(marginMesh);
    implantRoot.add(crownGroup);

    // 2. Abutment Group
    const abutmentGroup = new THREE.Group();
    const abutmentPoints = [
      new THREE.Vector2(0.0, -0.34),
      new THREE.Vector2(0.24, -0.34),
      new THREE.Vector2(0.28, -0.14),
      new THREE.Vector2(0.39, 0.05),
      new THREE.Vector2(0.35, 0.22),
      new THREE.Vector2(0.24, 0.44),
      new THREE.Vector2(0.0, 0.44),
    ];
    const abutmentGeo = new THREE.LatheGeometry(abutmentPoints, 40);
    const abutmentMesh = new THREE.Mesh(abutmentGeo, abutmentMaterial);
    abutmentMesh.castShadow = !isSoftwareGl;
    abutmentGroup.add(abutmentMesh);

    // Hex anti-rotation base on abutment
    const hexBaseGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.16, 6);
    const hexBaseMesh = new THREE.Mesh(hexBaseGeo, abutmentMaterial);
    hexBaseMesh.position.y = -0.42;
    abutmentGroup.add(hexBaseMesh);
    implantRoot.add(abutmentGroup);

    // 3. Fixture Group (root-form implant + precision helical thread)
    const fixtureGroup = new THREE.Group();
    const fixtureProfile = [
      new THREE.Vector2(0.0, -1.38),
      new THREE.Vector2(0.16, -1.35),
      new THREE.Vector2(0.24, -1.0),
      new THREE.Vector2(0.31, -0.35),
      new THREE.Vector2(0.34, 0.34),
      new THREE.Vector2(0.36, 0.42),
      new THREE.Vector2(0.26, 0.42),
      new THREE.Vector2(0.22, 0.25),
      new THREE.Vector2(0.0, 0.25),
    ];
    const fixtureCoreGeo = new THREE.LatheGeometry(fixtureProfile, 40);
    const fixtureCoreMesh = new THREE.Mesh(fixtureCoreGeo, titaniumMaterial);
    fixtureCoreMesh.castShadow = !isSoftwareGl;
    fixtureGroup.add(fixtureCoreMesh);

    const threadMesh = new THREE.Mesh(createSpiralThreadGeometry(), titaniumMaterial);
    threadMesh.castShadow = !isSoftwareGl;
    fixtureGroup.add(threadMesh);
    implantRoot.add(fixtureGroup);

    // Subtle ground shadow & ring
    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 2.6),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.65,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.78;
    scene.add(shadowPlane);

    // Base resting Y offsets (assembled)
    const crownAssembledY = 0.92;
    const abutmentAssembledY = 0.24;
    const fixtureAssembledY = -0.36;

    crownGroup.position.y = crownAssembledY;
    abutmentGroup.position.y = abutmentAssembledY;
    fixtureGroup.position.y = fixtureAssembledY;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let renderBusy = false;
    let renderDirty = false;
    let frameId = 0;
    let isDisposed = false;
    let resetActive = false;
    let lastTickTime = performance.now();

    resetViewRef.current = () => {
      resetActive = true;
      requestRender();
    };

    function setMaterialHighlight(part: ImplantPartKey) {
      const dim = (mat: THREE.MeshPhysicalMaterial, active: boolean) => {
        mat.opacity = active ? 1.0 : 0.32;
        mat.transparent = !active;
        mat.depthWrite = active;
      };
      if (part === 'all') {
        dim(crownMaterial, true);
        dim(abutmentMaterial, true);
        dim(titaniumMaterial, true);
      } else {
        dim(crownMaterial, part === 'crown');
        dim(abutmentMaterial, part === 'abutment');
        dim(titaniumMaterial, part === 'fixture');
      }
    }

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

    function requestRender() {
      if (isDisposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (isDisposed) return;
        renderDirty = false;
        const delta = Math.min((now - lastTickTime) / 1000, 0.08);
        lastTickTime = now;

        const exploded = isExplodedRef.current;
        const targetCrownY = exploded ? 1.48 : crownAssembledY;
        const targetAbutmentY = exploded ? 0.32 : abutmentAssembledY;
        const targetFixtureY = exploded ? -0.78 : fixtureAssembledY;

        crownGroup.position.y = THREE.MathUtils.damp(crownGroup.position.y, targetCrownY, 7, delta);
        abutmentGroup.position.y = THREE.MathUtils.damp(
          abutmentGroup.position.y,
          targetAbutmentY,
          7,
          delta
        );
        fixtureGroup.position.y = THREE.MathUtils.damp(
          fixtureGroup.position.y,
          targetFixtureY,
          7,
          delta
        );

        setMaterialHighlight(activePartRef.current);

        if (resetActive) {
          camera.position.lerp(defaultCamPos, 1 - Math.exp(-8 * delta));
          controls.target.lerp(new THREE.Vector3(0, 0.15, 0), 1 - Math.exp(-8 * delta));
          if (camera.position.distanceTo(defaultCamPos) < 0.015) {
            camera.position.copy(defaultCamPos);
            resetActive = false;
          }
        }

        const stillSettling =
          Math.abs(crownGroup.position.y - targetCrownY) > 0.004 ||
          Math.abs(abutmentGroup.position.y - targetAbutmentY) > 0.004 ||
          Math.abs(fixtureGroup.position.y - targetFixtureY) > 0.004 ||
          resetActive ||
          controls.enableDamping;

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || (stillSettling && !isSoftwareGl)) {
            requestRender();
          } else if (
            stillSettling &&
            isSoftwareGl &&
            (Math.abs(crownGroup.position.y - targetCrownY) > 0.01 || resetActive)
          ) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    requestRenderRef.current = requestRender;

    controls.addEventListener('change', () => {
      requestRender();
    });
    controls.addEventListener('start', () => {
      resetActive = false;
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
      requestRender();
    });
    resizeObserver.observe(mount);

    requestRender();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      controls.dispose();
      envTexture.dispose();
      disposeThreeHierarchy(scene);
      renderer.dispose();
    };
  }, [webglSupported]);

  const currentInfo = IMPLANT_PARTS.find((p) => p.key === activePart) ?? IMPLANT_PARTS[0];

  return (
    <div className="border border-[#183D35]/15 bg-[#F0E7DB]/55">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative h-[380px] sm:h-[440px] lg:col-span-7 lg:h-[480px]">
          <div
            ref={containerRef}
            className="h-full w-full cursor-grab active:cursor-grabbing"
            aria-label="Interactive 3D dental implant model showing crown, abutment, and root fixture"
          >
            {!webglSupported && <StaticImplantFallback exploded={isExploded} />}
          </div>

          <div className="pointer-events-none absolute top-4 left-5 flex items-center gap-2 text-xs text-[#183D35]/70">
            <span>3D Implant Anatomy</span>
            <span aria-hidden="true">·</span>
            <span>Drag to rotate</span>
          </div>

          <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setIsExploded((prev) => !prev)}
              className={`inline-flex min-h-[40px] items-center gap-2 border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35] ${
                isExploded
                  ? 'border-[#183D35] bg-[#183D35] text-[#FAF8F3]'
                  : 'border-[#183D35]/25 bg-[#FAF8F3] text-[#183D35] hover:border-[#183D35]'
              }`}
              aria-pressed={isExploded}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="whitespace-nowrap">
                {isExploded ? 'Assemble Components' : 'Exploded View'}
              </span>
            </button>

            {webglSupported && (
              <button
                type="button"
                onClick={() => resetViewRef.current?.()}
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#183D35]/20 bg-[#FAF8F3]/95 px-3.5 py-2 text-xs font-medium text-[#183D35] transition-colors hover:border-[#183D35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="whitespace-nowrap">Reset View</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between border-t border-[#183D35]/12 bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
          <div>
            <p className="text-xs tracking-wide text-[#183D35]/65">
              Component Explorer
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-[#183D35]">
              Three-Part Implant Architecture
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#183D35]/75">
              Select an individual component below or toggle the exploded view to inspect how each piece sits beneath the gumline and above it.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2" role="tablist" aria-label="Implant components">
              {IMPLANT_PARTS.map((part) => {
                const selected = activePart === part.key;
                return (
                  <button
                    key={part.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActivePart(part.key)}
                    className={`min-h-[42px] border px-3 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35] ${
                      selected
                        ? 'border-[#183D35] bg-[#183D35] text-[#FAF8F3]'
                        : 'border-[#183D35]/15 bg-white text-[#183D35] hover:border-[#183D35]/45'
                    }`}
                  >
                    <span className="block truncate">{part.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 border-t border-[#183D35]/12 pt-6">
            <div className="text-xs text-[#C2A478] font-medium">
              {currentInfo.materialNote}
            </div>
            <h4 className="mt-1 font-serif text-xl font-medium text-[#183D35]">
              {currentInfo.label}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#183D35]/80">
              {currentInfo.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
