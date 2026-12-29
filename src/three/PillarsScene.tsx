'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { useIsDarkTheme } from '@/hooks/useIsDarkTheme'
import { CanvasHost } from './CanvasHost'
import { Pillar } from './Pillar'
import { getThreePalette, type ThreePalette } from './palette'

interface PillarsSceneProps {
  readonly activeIndex: number
  readonly onSelect: (_index: number) => void
}

const PILLARS = [
  { positionX: -1.8, targetHeight: 1.4 },
  { positionX: -0.6, targetHeight: 2.0 },
  { positionX: 0.6, targetHeight: 2.6 },
  { positionX: 1.8, targetHeight: 3.2 },
] as const

interface PillarsStageProps extends PillarsSceneProps {
  readonly isDark: boolean
  readonly palette: ThreePalette
}

function PillarsStage({ activeIndex, onSelect, isDark, palette }: PillarsStageProps): React.JSX.Element {
  const stageRef = useRef<Group>(null)

  useFrame((state) => {
    const stage = stageRef.current
    if (!stage) return
    const sway = Math.sin(state.clock.elapsedTime * 0.35) * 0.18
    stage.rotation.y += (-0.45 + sway + state.pointer.x * 0.25 - stage.rotation.y) * 0.05
  })

  return (
    <group ref={stageRef} position={[0.4, -1.5, 0]}>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[5.4, 0.2, 1.8]} />
        <meshStandardMaterial color={palette.surfaceLow} metalness={0.2} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.2, 1.6]} />
        <meshStandardMaterial color={palette.surfaceHigh} metalness={0.1} roughness={0.8} />
      </mesh>
      {PILLARS.map((pillar, index) => (
        <Pillar
          key={pillar.positionX}
          index={index}
          positionX={pillar.positionX}
          targetHeight={pillar.targetHeight}
          isActive={index === activeIndex}
          isDark={isDark}
          palette={palette}
          onSelect={onSelect}
        />
      ))}
    </group>
  )
}

export function PillarsScene({ activeIndex, onSelect }: PillarsSceneProps): React.JSX.Element {
  const isDark = useIsDarkTheme()
  const palette = getThreePalette(isDark)

  return (
    <CanvasHost cameraX={0} cameraY={2.6} cameraZ={9.2} designAspect={1.05}>
      <ambientLight intensity={isDark ? 0.6 : 1.15} />
      <pointLight position={[3, 5, 5]} intensity={isDark ? 80 : 42} color={palette.primarySoft} />
      <pointLight position={[-4, 2, 3]} intensity={isDark ? 25 : 18} color={palette.secondary} />
      <PillarsStage activeIndex={activeIndex} onSelect={onSelect} isDark={isDark} palette={palette} />
    </CanvasHost>
  )
}
