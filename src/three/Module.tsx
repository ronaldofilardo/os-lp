'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, type Mesh, type MeshStandardMaterial } from 'three'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { ThreePalette } from './palette'
import { MODULE_COUNT, resolveModule, type ModuleState } from './stranglerState'

interface ModuleProps {
  readonly index: number
  readonly step: number
  readonly positionX: number
  readonly positionZ: number
  readonly isDark: boolean
  readonly palette: ThreePalette
}

function getStateColors(palette: ThreePalette): Record<ModuleState, string> {
  return {
    legacy: palette.outline,
    violation: palette.error,
    converted: palette.primary,
    governed: palette.secondary,
  }
}

function scanGlow(positionX: number, elapsed: number): number {
  const scanX = ((elapsed * 0.7) % 1) * 8 - 4
  return Math.max(0, 1 - Math.abs(positionX - scanX) / 1.2) * 1.1
}

export function Module({ index, step, positionX, positionZ, isDark, palette }: ModuleProps): React.JSX.Element {
  const isReduced = useReducedMotion()
  const meshRef = useRef<Mesh>(null)
  const materialRef = useRef<MeshStandardMaterial>(null)
  const stateColors = getStateColors(palette)
  const first = resolveModule(step, index, MODULE_COUNT)
  const heightRef = useRef(isReduced ? first.height : 0.05)
  const colorRef = useRef(new Color(stateColors[first.state]))
  const goalColorRef = useRef(new Color())

  useFrame((state, delta) => {
    const mesh = meshRef.current
    const material = materialRef.current
    if (!mesh || !material) return
    const target = resolveModule(step, index, MODULE_COUNT)
    const smoothing = 1 - Math.exp(-5 * delta)
    heightRef.current += (target.height - heightRef.current) * smoothing
    mesh.scale.y = heightRef.current
    mesh.position.y = heightRef.current / 2
    colorRef.current.lerp(goalColorRef.current.set(stateColors[target.state]), smoothing)
    material.color.copy(colorRef.current)
    material.emissive.copy(colorRef.current)
    const elapsed = state.clock.elapsedTime
    const pulse = target.state === 'violation' ? (0.5 + 0.5 * Math.sin(elapsed * 4 + index)) * 0.5 : 0
    const scan = step === 0 ? scanGlow(positionX, elapsed) : 0
    const scale = isDark ? 1 : 0.35
    material.emissiveIntensity = (target.glow + pulse + scan) * scale
  })

  return (
    <mesh ref={meshRef} position={[positionX, 0.025, positionZ]} scale={[1, heightRef.current, 1]}>
      <boxGeometry args={[0.72, 1, 0.72]} />
      <meshStandardMaterial ref={materialRef} metalness={isDark ? 0.25 : 0.12} roughness={isDark ? 0.45 : 0.55} />
    </mesh>
  )
}
