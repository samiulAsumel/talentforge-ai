'use client'
import { useEffect, useState } from 'react'
import { scoreColor, scoreLabel } from '@/lib/utils'

interface ScoreRingProps {
  score: number
  size?: number
  strokeWidth?: number
  label?: string
  showLabel?: boolean
}

export function ScoreRing({ score, size = 140, strokeWidth = 10, label, showLabel = true }: ScoreRingProps) {
  const [animated, setAnimated] = useState(0)
  const radius = (size - strokeWidth * 2) / 2
  const circumference = 2 * Math.PI * radius
  const color = scoreColor(score)
  const offset = circumference - (animated / 100) * circumference

  useEffect(() => {
    const timeout = setTimeout(() => setAnimated(score), 100)
    return () => clearTimeout(timeout)
  }, [score])

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="score-ring">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#1E1E3A"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              filter: `drop-shadow(0 0 8px ${color}60)`,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-bold text-text-primary" style={{ fontSize: size * 0.22 }}>
            {score}
          </span>
          <span className="font-mono text-text-muted" style={{ fontSize: size * 0.1 }}>
            /100
          </span>
        </div>
      </div>
      {showLabel && (
        <div className="text-center">
          <span className="text-sm font-semibold" style={{ color }}>{label || scoreLabel(score)}</span>
        </div>
      )}
    </div>
  )
}
