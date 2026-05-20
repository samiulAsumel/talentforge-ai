'use client'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { scoreColor } from '@/lib/utils'

interface ProgressBarProps {
  value: number
  label?: string
  showValue?: boolean
  color?: string
  height?: number
  className?: string
  animate?: boolean
}

export function ProgressBar({ value, label, showValue = true, color, height = 6, className, animate = true }: ProgressBarProps) {
  const [animated, setAnimated] = useState(animate ? 0 : value)
  const barColor = color || scoreColor(value)

  useEffect(() => {
    if (!animate) return
    const timeout = setTimeout(() => setAnimated(value), 150)
    return () => clearTimeout(timeout)
  }, [value, animate])

  return (
    <div className={cn('w-full', className)}>
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-xs text-text-secondary font-medium">{label}</span>}
          {showValue && (
            <span className="text-xs font-mono font-medium" style={{ color: barColor }}>
              {value}
            </span>
          )}
        </div>
      )}
      <div
        className="w-full rounded-full overflow-hidden"
        style={{ height, backgroundColor: '#1E1E3A' }}
      >
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${animated}%`,
            backgroundColor: barColor,
            boxShadow: `0 0 8px ${barColor}60`,
          }}
        />
      </div>
    </div>
  )
}
