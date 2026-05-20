import { cn } from '@/lib/utils'

type BadgeVariant = 'default' | 'cyan' | 'pink' | 'gold' | 'success' | 'warning' | 'danger' | 'outline'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-[#1E1E3A] text-text-secondary border-border',
  cyan: 'bg-cyan-glow text-cyan border-cyan/25',
  pink: 'bg-pink-glow text-pink border-pink/25',
  gold: 'bg-[rgba(245,166,35,0.1)] text-gold border-gold/25',
  success: 'bg-[rgba(0,229,100,0.1)] text-[#00E564] border-[rgba(0,229,100,0.25)]',
  warning: 'bg-[rgba(245,166,35,0.1)] text-gold border-gold/25',
  danger: 'bg-pink-glow text-pink border-pink/25',
  outline: 'bg-transparent text-text-secondary border-border',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
