"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import * as THREE from "three"
import { sceneMotion } from "@/lib/scene-motion"
import { SculptureStandIn } from "@/components/sculpture-stand-in"

const NODE_POSITIONS: [number, number, number][] = [
  [0.02, 1.55, 0.12],
  [1.18, 0.72, 0.38],
  [1.12, -0.52, -0.22],
  [0.22, -1.38, 0.32],
  [-1.02, -0.82, 0.08],
  [-1.22, 0.38, -0.28],
  [-0.38, 1.15, -0.42],
]

const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 0],
  [0, 3],
  [1, 5],
  [2, 6],
]

const RING_ROTATIONS: [number, number, number][] = [
  [1.15, 0.2, 0.35],
  [0.45, 1.05, 0.7],
  [1.4, 0.75, 0.15],
]

function tubeBetween(a: THREE.Vector3, b: THREE.Vector3) {
  const mid = a.clone().add(b).multiplyScalar(0.5)
  mid.add(mid.clone().normalize().multiplyScalar(0.48))
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b)
  return new THREE.TubeGeometry(curve, 20, 0.014, 5, false)
}

function makeEnvironment(renderer: THREE.WebGLRenderer) {
  const canvas = document.createElement("canvas")
  canvas.width = 64
  canvas.height = 64
  const context = canvas.getContext("2d")
  if (!context) return null
  const gradient = context.createLinearGradient(0, 0, 0, 64)
  gradient.addColorStop(0, "#f4f0e6")
  gradient.addColorStop(0.45, "#8d887f")
  gradient.addColorStop(1, "#141412")
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)
  context.fillStyle = "#d6ff3a"
  context.fillRect(42, 8, 14, 18)
  const texture = new THREE.CanvasTexture(canvas)
  texture.mapping = THREE.EquirectangularReflectionMapping
  texture.colorSpace = THREE.SRGBColorSpace
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromEquirectangular(texture).texture
  pmrem.dispose()
  texture.dispose()
  return env
}

function Model({ quality }: { quality: "low" | "high" }) {
  const group = useRef<THREE.Group>(null)

  const built = useMemo(() => {
    const count = quality === "low" ? 5 : NODE_POSITIONS.length
    const positions = NODE_POSITIONS.slice(0, count)
    const tubes = LINKS.filter(([a, b]) => a < count && b < count).map(([a, b]) =>
      tubeBetween(new THREE.Vector3(...positions[a]), new THREE.Vector3(...positions[b])),
    )
    const solid = new THREE.IcosahedronGeometry(0.58, 0)
    const wire = new THREE.IcosahedronGeometry(0.86, 1)
    const rings = [1.22, 1.58, 1.95]
      .slice(0, quality === "low" ? 1 : 3)
      .map((radius) => new THREE.TorusGeometry(radius, 0.009, 8, 80))

    const pointCount = quality === "low" ? 0 : 32
    let points: THREE.BufferGeometry | null = null
    if (pointCount) {
      const array = new Float32Array(pointCount * 3)
      for (let index = 0; index < pointCount; index += 1) {
        const phi = Math.acos(1 - (2 * (index + 0.5)) / pointCount)
        const theta = Math.PI * (1 + Math.sqrt(5)) * index
        const radius = 2.2
        array[index * 3] = radius * Math.sin(phi) * Math.cos(theta)
        array[index * 3 + 1] = radius * Math.cos(phi)
        array[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
      }
      points = new THREE.BufferGeometry()
      points.setAttribute("position", new THREE.BufferAttribute(array, 3))
    }

    return { positions, tubes, solid, wire, rings, points }
  }, [quality])

  useEffect(() => {
    const { tubes, solid, wire, rings, points } = built
    return () => {
      tubes.forEach((geometry) => geometry.dispose())
      solid.dispose()
      wire.dispose()
      rings.forEach((geometry) => geometry.dispose())
      points?.dispose()
    }
  }, [built])

  const metal = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#d5d0c6",
        metalness: 0.92,
        roughness: 0.22,
      }),
    [],
  )
  const wireMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#e7e1d6",
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      }),
    [],
  )
  const acid = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#d6ff3a",
        emissive: "#d6ff3a",
        emissiveIntensity: 0.4,
        metalness: 0.2,
        roughness: 0.4,
      }),
    [],
  )
  const pointMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: "#e7e1d6",
        size: 0.022,
        transparent: true,
        opacity: 0.4,
        sizeAttenuation: true,
      }),
    [],
  )

  useEffect(() => {
    return () => {
      metal.dispose()
      wireMat.dispose()
      acid.dispose()
      pointMat.dispose()
    }
  }, [metal, wireMat, acid, pointMat])

  const spin = useRef(0.35)

  useFrame((_, delta) => {
    const rig = group.current
    if (!rig) return
    if (!sceneMotion.reduced) spin.current += delta * 0.11
    const targetY = spin.current + sceneMotion.nx * 0.38 + sceneMotion.scroll * 0.00042
    const targetX = 0.16 + sceneMotion.ny * 0.24
    rig.rotation.y = THREE.MathUtils.damp(rig.rotation.y, targetY, 2.6, delta)
    rig.rotation.x = THREE.MathUtils.damp(rig.rotation.x, targetX, 2.6, delta)
    rig.position.x = THREE.MathUtils.damp(rig.position.x, sceneMotion.nx * 0.14, 2, delta)
    rig.position.y = THREE.MathUtils.damp(rig.position.y, sceneMotion.ny * -0.08, 2, delta)
  })

  const segments = quality === "low" ? 10 : 18

  return (
    <group ref={group}>
      <mesh geometry={built.solid} material={metal} />
      {quality === "high" ? <mesh geometry={built.wire} material={wireMat} /> : null}
      {built.rings.map((geometry, index) => (
        <mesh key={geometry.uuid} geometry={geometry} material={metal} rotation={RING_ROTATIONS[index]} />
      ))}
      {built.positions.map((position, index) => (
        <mesh key={position.join("-")} position={position} material={index === 0 ? acid : metal}>
          <sphereGeometry args={[index === 0 ? 0.08 : 0.048, segments, segments]} />
        </mesh>
      ))}
      {built.tubes.map((geometry) => (
        <mesh key={geometry.uuid} geometry={geometry} material={metal} />
      ))}
      {built.points ? <points geometry={built.points} material={pointMat} /> : null}
    </group>
  )
}

class WebGLBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

export default function Sculpture() {
  const wrap = useRef<HTMLDivElement>(null)
  const env = useRef<THREE.Texture | null>(null)
  const [visible, setVisible] = useState(true)
  const [quality] = useState<"low" | "high">(() =>
    window.matchMedia("(max-width: 767px), (pointer: coarse)").matches ? "low" : "high",
  )
  const [supported] = useState(() => {
    try {
      const canvas = document.createElement("canvas")
      return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"))
    } catch {
      return false
    }
  })
  const [reduced] = useState(() => {
    const value = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    sceneMotion.reduced = value
    return value
  })

  useEffect(() => {
    const node = wrap.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    return () => {
      env.current?.dispose()
    }
  }, [])

  if (!supported) return <SculptureStandIn />

  return (
    <div ref={wrap} className="relative h-full min-h-[34svh] w-full" aria-hidden>
      <WebGLBoundary fallback={<SculptureStandIn />}>
        <Canvas
          className="h-full w-full"
          dpr={quality === "low" ? [1, 1.15] : [1, 1.5]}
          camera={{ position: [0, 0.05, 6.6], fov: 32 }}
          gl={{ antialias: quality === "high", alpha: true, powerPreference: "high-performance" }}
          frameloop={!visible || reduced ? "demand" : "always"}
          onCreated={({ gl, scene }) => {
            gl.setClearColor(0x000000, 0)
            const texture = makeEnvironment(gl)
            if (!texture) return
            env.current = texture
            scene.environment = texture
            scene.environmentIntensity = 0.9
          }}
        >
          <ambientLight intensity={0.28} />
          <directionalLight position={[4.5, 5, 3.5]} intensity={2.5} color="#f6f1e6" />
          <directionalLight position={[-4, -1.5, -2]} intensity={0.55} color="#b7b1a6" />
          <pointLight position={[1.8, 0.4, 2.2]} intensity={5} distance={8} color="#d6ff3a" />
          <Model quality={quality} />
        </Canvas>
      </WebGLBoundary>
    </div>
  )
}
