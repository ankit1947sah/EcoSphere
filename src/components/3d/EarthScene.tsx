import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import { TextureLoader } from 'three'
import * as THREE from 'three'

const REGION_MARKERS = [
  { name: 'North America', lat: 40, lon: -100, color: '#86efac' },
  { name: 'Europe', lat: 52, lon: 10, color: '#22c55e' },
  { name: 'Asia', lat: 35, lon: 100, color: '#4ade80' },
  { name: 'Africa', lat: 0, lon: 20, color: '#a7f3d0' },
  { name: 'South America', lat: -15, lon: -60, color: '#bef264' },
  { name: 'Australia', lat: -25, lon: 135, color: '#34d399' },
]

function latLonToCartesian(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  return [
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  ] as [number, number, number]
}

function RegionMarkers() {
  return (
    <group>
      {REGION_MARKERS.map((region) => (
        <group key={region.name} position={latLonToCartesian(region.lat, region.lon, 1.87)}>
          <mesh>
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshStandardMaterial color={region.color} emissive={region.color} emissiveIntensity={1} roughness={0.2} metalness={0.6} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.06, 0.09, 24]} />
            <meshBasicMaterial color={region.color} transparent opacity={0.35} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function NightLights() {
  const points = useMemo(() => {
    const positions = new Float32Array(300 * 3)
    for (let i = 0; i < 300; i += 1) {
      const lat = THREE.MathUtils.randFloatSpread(160)
      const lon = THREE.MathUtils.randFloatSpread(360)
      const [x, y, z] = latLonToCartesian(lat, lon, 1.515)
      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z
    }
    return positions
  }, [])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#f9d76b" size={0.02} sizeAttenuation transparent opacity={0.8} depthWrite={false} />
    </points>
  )
}

function CarbonParticles({ active }: { active: boolean }) {
  const positions = useMemo(() => {
    const array = new Float32Array(80 * 3)
    for (let i = 0; i < 80; i += 1) {
      const radius = THREE.MathUtils.randFloat(2.2, 2.8)
      const theta = THREE.MathUtils.randFloat(0, Math.PI * 2)
      const phi = THREE.MathUtils.randFloat(0, Math.PI)
      array[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      array[i * 3 + 1] = radius * Math.cos(phi)
      array[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
    }
    return array
  }, [])

  const ref = useRef<THREE.Points>(null)
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.05
      ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.3) * 0.02
    }
  })

  return (
    <points ref={ref} position={[0, 0.1, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={active ? '#7dd3fc' : '#22d3ee'} size={0.03} sizeAttenuation transparent opacity={active ? 0.9 : 0.65} depthWrite={false} />
    </points>
  )
}

function CameraRig({ scrollY, hoverFactor }: { scrollY: number; hoverFactor: number }) {
  const { camera } = useThree()
  const target = useMemo(() => new THREE.Vector3(0, 0, 0), [])

  useFrame(() => {
    const desiredZ = 5 - Math.min(1.5, scrollY / 600)
    const desiredY = 1.1 + hoverFactor * 0.1
    camera.position.lerp(new THREE.Vector3(0, desiredY, desiredZ), 0.05)
    camera.lookAt(target)
  })

  return null
}

function Earth() {
  const earthRef = useRef<THREE.Mesh>(null)
  const cloudRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const hoverValue = useRef(0)
  const colorMap = useLoader(TextureLoader, '/textures/land_ocean_ice_cloud_2048.jpg') as THREE.Texture
  const mappedColor = useMemo(() => {
    if (colorMap) {
      ;(colorMap as any).colorSpace = THREE.SRGBColorSpace
      colorMap.needsUpdate = true
    }
    return colorMap
  }, [colorMap])

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime()
    if (earthRef.current) earthRef.current.rotation.y = elapsed * 0.08
    if (cloudRef.current) cloudRef.current.rotation.y = elapsed * 0.12
    if (glowRef.current) glowRef.current.rotation.y = elapsed * 0.05
    const target = hovered ? 1 : 0
    hoverValue.current += (target - hoverValue.current) * 0.08
    if (cloudRef.current) {
      const material = cloudRef.current.material as THREE.MeshStandardMaterial
      material.opacity = 0.18 + hoverValue.current * 0.12
    }
    if (glowRef.current) {
      const material = glowRef.current.material as THREE.MeshBasicMaterial
      material.opacity = 0.04 + hoverValue.current * 0.08
    }
  })

  return (
    <group onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      <mesh ref={earthRef}>
        <sphereGeometry args={[2.0, 140, 140]} />
        <meshStandardMaterial
          color="#ffffff"
          map={mappedColor}
          roughness={0.45}
          metalness={0.08}
          emissive="#0d4234"
          emissiveIntensity={0.08}
        />
      </mesh>

      <mesh scale={[2.05, 2.05, 2.05]} ref={cloudRef}>
        <sphereGeometry args={[2.02, 140, 140]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={1}
          metalness={0}
          transparent
          opacity={0.18 + hoverValue.current * 0.12}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh scale={[2.25, 2.25, 2.25]} ref={glowRef}>
        <sphereGeometry args={[2.05, 140, 140]} />
        <meshBasicMaterial
          color="#4ade80"
          blending={THREE.AdditiveBlending}
          transparent
          opacity={0.04 + hoverValue.current * 0.08}
          side={THREE.BackSide}
        />
      </mesh>

      <NightLights />
      <RegionMarkers />
      <CarbonParticles active={hovered} />
    </group>
  )
}

function Scene({ scrollY }: { scrollY: number }) {
  return (
    <>
      <hemisphereLight color="#bde0ff" groundColor="#0f3424" intensity={0.65} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 5, 3]} intensity={1.4} color="#f8fafc" />
      <pointLight position={[0, 4, 4]} intensity={1.4} color="#7dd3fc" />
      <pointLight position={[-3, -2, -3]} intensity={0.5} color="#14b8a6" />
      <Earth />
      <Stars radius={80} depth={60} count={1200} factor={4} saturation={0} fade speed={0.2} />
      <OrbitControls
        enableZoom
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.6}
        minDistance={3.2}
        maxDistance={8}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.8}
        autoRotate
        autoRotateSpeed={0.12}
      />
      <CameraRig scrollY={scrollY} hoverFactor={0} />
    </>
  )
}

export function EarthScene({ className = '' }: { className?: string }) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const updateScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', updateScroll, { passive: true })
    updateScroll()
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  return (
    <div className={`w-full h-full ${className}`} aria-hidden="true">
      <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-emerald">Loading 3D...</div>}>
        <Canvas camera={{ position: [0, 1.2, 4.2], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: false }} style={{ background: '#071614' }}>
          <Scene scrollY={scrollY} />
        </Canvas>
      </Suspense>
    </div>
  )
}

export function EcoParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-emerald/20 animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        />
      ))}
    </div>
  )
}
