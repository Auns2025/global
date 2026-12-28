import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import landPoints from '../data/globeLandPoints.json';

const GLOBE_RADIUS = 1;

const DUBAI = {
  name: 'Dubai',
  lat: 25.2048,
  lon: 55.2708,
};

const DESTINATIONS = [
  { name: 'London', lat: 51.5074, lon: -0.1278, color: '#159AC4', speed: 0.22, offset: 0.0 },
  { name: 'New York', lat: 40.7128, lon: -74.006, color: '#FF5000', speed: 0.18, offset: 0.2 },
  { name: 'Singapore', lat: 1.3521, lon: 103.8198, color: '#159AC4', speed: 0.24, offset: 0.4 },
  { name: 'Riyadh', lat: 24.7136, lon: 46.6753, color: '#FF5000', speed: 0.28, offset: 0.55 },
  { name: 'Frankfurt', lat: 50.1109, lon: 8.6821, color: '#159AC4', speed: 0.21, offset: 0.72 },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093, color: '#159AC4', speed: 0.17, offset: 0.86 },
];

export function latLonToVec3(lat, lon, radius = GLOBE_RADIUS) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

function createArcPoints(startLat, startLon, endLat, endLon, segments = 56) {
  const start = latLonToVec3(startLat, startLon, GLOBE_RADIUS).normalize();
  const end = latLonToVec3(endLat, endLon, GLOBE_RADIUS).normalize();
  const angle = start.angleTo(end);
  const maxLift = Math.min(0.36, Math.max(0.08, angle * 0.22));

  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    // Spherical linear interpolation
    const dir = new THREE.Vector3().copy(start).lerp(end, t).normalize();
    const lift = Math.sin(t * Math.PI) * maxLift;
    pts.push(dir.multiplyScalar(GLOBE_RADIUS + lift));
  }
  return pts;
}

const DOT_VERTEX_SHADER = `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vDepthAlpha;

  void main() {
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    // Front hemisphere vs back hemisphere soft attenuation
    vec3 viewDir = normalize(-mvPosition.xyz);
    vec3 viewNormal = normalize(normalMatrix * normalize(position));
    float facing = dot(viewNormal, viewDir);
    vDepthAlpha = smoothstep(-0.25, 0.35, facing) * 0.84 + 0.16;

    gl_PointSize = aSize * (220.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const DOT_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vDepthAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float alpha = smoothstep(0.5, 0.32, dist) * vDepthAlpha;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

function DottedContinentPoints() {
  const { geometry, material } = useMemo(() => {
    const positions = [];
    const colors = [];
    const sizes = [];

    const bluePrimary = new THREE.Color('#159AC4');
    const blueSoft = new THREE.Color('#48B4D6');
    const graySoft = new THREE.Color('#C4CFD6');
    const orangeAccent = new THREE.Color('#FF5000');

    for (let i = 0; i < landPoints.length; i++) {
      const [lat, lon] = landPoints[i];
      const pos = latLonToVec3(lat, lon, GLOBE_RADIUS);
      positions.push(pos.x, pos.y, pos.z);

      // Subtle regional & visual variation matching Optimizers Global palette
      const distDubai = Math.hypot(lat - DUBAI.lat, lon - DUBAI.lon);
      let c;
      if (distDubai < 4.5) {
        c = orangeAccent;
      } else if ((i * 17) % 11 < 4) {
        c = bluePrimary;
      } else if ((i * 7) % 5 < 3) {
        c = blueSoft;
      } else {
        c = graySoft;
      }
      colors.push(c.r, c.g, c.b);
      sizes.push(distDubai < 4.5 ? 0.044 : 0.034);
    }

    // Sparse subtle ocean grid dots for spherical curvature (like reference asset)
    const oceanCount = 1200;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const oceanColor = new THREE.Color('#DCE3E8');
    for (let i = 0; i < oceanCount; i++) {
      const y = 1 - (i / (oceanCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r * (GLOBE_RADIUS * 0.996);
      const z = Math.sin(theta) * r * (GLOBE_RADIUS * 0.996);
      positions.push(x, y * (GLOBE_RADIUS * 0.996), z);
      colors.push(oceanColor.r, oceanColor.g, oceanColor.b);
      sizes.push(0.015);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: DOT_VERTEX_SHADER,
      fragmentShader: DOT_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });

    return { geometry: geo, material: mat };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return <points geometry={geometry} material={material} />;
}

function UaePrimaryMarker({ prefersReducedMotion, labelRef }) {
  const pulse1Ref = useRef(null);
  const pulse2Ref = useRef(null);
  const markerGroupRef = useRef(null);
  const { camera, size } = useThree();

  const { position, quaternion, normal } = useMemo(() => {
    const pos = latLonToVec3(DUBAI.lat, DUBAI.lon, GLOBE_RADIUS * 1.008);
    const norm = pos.clone().normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), norm);
    return { position: pos, quaternion: quat, normal: norm };
  }, []);

  const worldPosVec = useMemo(() => new THREE.Vector3(), []);
  const worldNormalVec = useMemo(() => new THREE.Vector3(), []);
  const worldQuat = useMemo(() => new THREE.Quaternion(), []);
  const toCamVec = useMemo(() => new THREE.Vector3(), []);
  const projectedVec = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (!prefersReducedMotion) {
      if (pulse1Ref.current) {
        const p1 = (t * 0.55) % 1;
        const s1 = 1 + p1 * 2.4;
        pulse1Ref.current.scale.set(s1, s1, 1);
        pulse1Ref.current.material.opacity = (1 - p1) * 0.55;
      }
      if (pulse2Ref.current) {
        const p2 = (t * 0.55 + 0.5) % 1;
        const s2 = 1 + p2 * 2.4;
        pulse2Ref.current.scale.set(s2, s2, 1);
        pulse2Ref.current.material.opacity = (1 - p2) * 0.42;
      }
    }

    // Project Dubai's 3D world position to 2D canvas coordinates & fade when behind globe
    if (markerGroupRef.current && labelRef?.current) {
      markerGroupRef.current.getWorldPosition(worldPosVec);
      if (markerGroupRef.current.parent) {
        markerGroupRef.current.parent.getWorldQuaternion(worldQuat);
        worldNormalVec.copy(normal).applyQuaternion(worldQuat);
      } else {
        worldNormalVec.copy(normal);
      }
      toCamVec.copy(camera.position).sub(worldPosVec).normalize();
      const facing = worldNormalVec.dot(toCamVec);
      const visibleOpacity = THREE.MathUtils.clamp((facing - 0.08) / 0.22, 0, 1);

      projectedVec.copy(worldPosVec).project(camera);
      const px = (projectedVec.x * 0.5 + 0.5) * size.width;
      const py = (-projectedVec.y * 0.5 + 0.5) * size.height;

      labelRef.current.style.transform = `translate3d(${px + 12}px, ${py - 22}px, 0)`;
      labelRef.current.style.opacity = visibleOpacity.toFixed(2);
    }
  });

  return (
    <group ref={markerGroupRef} position={position}>
      {/* Surface-aligned center dot & two animated pulse rings */}
      <group quaternion={quaternion}>
        <mesh>
          <circleGeometry args={[0.028, 24]} />
          <meshBasicMaterial color="#FF5000" side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={pulse1Ref}>
          <ringGeometry args={[0.032, 0.041, 32]} />
          <meshBasicMaterial color="#FF5000" transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={pulse2Ref}>
          <ringGeometry args={[0.032, 0.039, 32]} />
          <meshBasicMaterial color="#FF5000" transparent opacity={0.35} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

function ConnectionArc({ dest, prefersReducedMotion }) {
  const particleRef = useRef(null);

  const { curve, lineObj, endPos } = useMemo(() => {
    const pts = createArcPoints(DUBAI.lat, DUBAI.lon, dest.lat, dest.lon, 56);
    const crv = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: dest.color,
      transparent: true,
      opacity: 0.45,
    });
    const line = new THREE.Line(geo, mat);
    return {
      curve: crv,
      lineObj: line,
      endPos: latLonToVec3(dest.lat, dest.lon, GLOBE_RADIUS * 1.007),
    };
  }, [dest]);

  useEffect(() => {
    return () => {
      lineObj.geometry.dispose();
      lineObj.material.dispose();
    };
  }, [lineObj]);

  useFrame(({ clock }) => {
    if (prefersReducedMotion || !particleRef.current) return;
    const t = (clock.getElapsedTime() * dest.speed + dest.offset) % 1;
    const pos = curve.getPointAt(t);
    particleRef.current.position.copy(pos);
  });

  return (
    <group>
      <primitive object={lineObj} />
      {/* Destination surface dot */}
      <mesh position={endPos}>
        <sphereGeometry args={[0.015, 12, 12]} />
        <meshBasicMaterial color={dest.color} />
      </mesh>
      {/* Traveling light point along arc */}
      {!prefersReducedMotion && (
        <mesh ref={particleRef}>
          <sphereGeometry args={[0.014, 12, 12]} />
          <meshBasicMaterial color={dest.color} />
        </mesh>
      )}
    </group>
  );
}

function GlobeScene({ prefersReducedMotion, isInView, labelRef }) {
  const [isInteracting, setIsInteracting] = useState(false);
  const globeGroupRef = useRef(null);
  const controlsRef = useRef(null);

  // Subtle entrance scale
  useFrame((_, delta) => {
    if (globeGroupRef.current && globeGroupRef.current.scale.x < 1) {
      const next = Math.min(1, globeGroupRef.current.scale.x + delta * 1.8);
      globeGroupRef.current.scale.setScalar(next);
    }
  });

  return (
    <>
      <ambientLight intensity={1} />
      <group ref={globeGroupRef} scale={prefersReducedMotion ? 1 : 0.92}>
        {/* Translucent white inner sphere for clean light-theme depth */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS * 0.985, 48, 48]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.86} />
        </mesh>

        {/* Subtle equator & prime meridian rings */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[GLOBE_RADIUS * 0.999, GLOBE_RADIUS * 1.002, 96]} />
          <meshBasicMaterial color="#E5E2DC" transparent opacity={0.45} side={THREE.DoubleSide} />
        </mesh>

        <DottedContinentPoints />
        <UaePrimaryMarker prefersReducedMotion={prefersReducedMotion} labelRef={labelRef} />

        {DESTINATIONS.map((dest) => (
          <ConnectionArc
            key={dest.name}
            dest={dest}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
      </group>

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.55}
        autoRotate={!isInteracting && !prefersReducedMotion && isInView}
        autoRotateSpeed={0.45}
        onStart={() => setIsInteracting(true)}
        onEnd={() => setIsInteracting(false)}
      />
    </>
  );
}

function GlobeFallback() {
  return (
    <svg
      viewBox="0 0 560 320"
      className="w-full h-auto"
      fill="none"
      role="img"
      aria-label="Global perspective illustration highlighting UAE as the primary business hub"
    >
      <circle cx="280" cy="160" r="128" stroke="#E5E2DC" strokeWidth="1.2" />
      <ellipse cx="280" cy="160" rx="84" ry="128" stroke="#E5E2DC" strokeWidth="1" />
      <ellipse cx="280" cy="160" rx="42" ry="128" stroke="#EFECE6" strokeWidth="1" />
      <line x1="152" y1="160" x2="408" y2="160" stroke="#E5E2DC" strokeWidth="1" />
      <path d="M 308 148 Q 250 96 196 122" stroke="#FF5000" strokeWidth="1.6" strokeDasharray="4 4" />
      <path d="M 308 148 Q 355 112 384 140" stroke="#159AC4" strokeWidth="1.6" strokeDasharray="4 4" />
      <circle cx="308" cy="148" r="12" fill="#FF5000" fillOpacity="0.16" />
      <circle cx="308" cy="148" r="5" fill="#FF5000" />
      <text x="326" y="144" fill="#111111" fontSize="12" fontWeight="700" fontFamily="Montserrat, sans-serif">
        UAE — Primary Hub
      </text>
      <text x="326" y="160" fill="#626262" fontSize="10" fontFamily="Montserrat, sans-serif">
        International Strategy &amp; Delivery
      </text>
    </svg>
  );
}

class GlobeErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return <GlobeFallback />;
    return this.props.children;
  }
}

export default function GlobalDottedGlobe() {
  const containerRef = useRef(null);
  const labelRef = useRef(null);
  const [isInView, setIsInView] = useState(true);
  const [webglSupported, setWebglSupported] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Initial camera aimed directly toward Dubai (25.2°N, 55.3°E) & surrounding regions
  const initialCameraPos = useMemo(() => {
    const v = latLonToVec3(22, 48, 2.75);
    return [v.x, v.y, v.z];
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onMqChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onMqChange);

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    return () => {
      mq.removeEventListener?.('change', onMqChange);
    };
  }, []);

  useEffect(() => {
    if (!containerRef.current || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: '120px' }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[290px] sm:h-[340px] lg:h-[380px] flex items-center justify-center select-none overflow-hidden"
      style={{ touchAction: 'pan-y' }}
      aria-label="Interactive 3D dotted globe highlighting UAE Primary Hub and international connections"
    >
      {!webglSupported ? (
        <GlobeFallback />
      ) : (
        <GlobeErrorBoundary>
          <Canvas
            dpr={[1, 2]}
            frameloop={isInView ? 'always' : 'never'}
            camera={{ position: initialCameraPos, fov: 42, near: 0.1, far: 20 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            <GlobeScene
              prefersReducedMotion={prefersReducedMotion}
              isInView={isInView}
              labelRef={labelRef}
            />
          </Canvas>

          {/* Geographically projected UAE Primary Hub label */}
          <div
            ref={labelRef}
            className="pointer-events-none absolute top-0 left-0 z-10 transition-opacity duration-150 bg-[#FFFFFF]/95 border border-[#E5E2DC] shadow-[0_6px_18px_rgba(17,17,17,0.08)] rounded-lg px-2.5 py-1.5 whitespace-nowrap"
            style={{ opacity: 0 }}
          >
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5000] shrink-0" />
              <span className="text-[11px] font-bold text-[#111111] leading-tight">
                UAE — Primary Hub
              </span>
            </div>
            <div className="text-[9.5px] font-medium text-[#626262] pl-3 leading-tight mt-0.5">
              International Strategy &amp; Delivery
            </div>
          </div>
        </GlobeErrorBoundary>
      )}
    </div>
  );
}
