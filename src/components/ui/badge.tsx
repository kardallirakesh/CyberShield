import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[13px] font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'border-blue-400/25 bg-blue-500/10 text-blue-200',
        urgent: 'border-red-400/30 bg-red-500/12 text-red-200',
        success: 'border-emerald-400/30 bg-emerald-500/12 text-emerald-200',
        warning: 'border-amber-400/30 bg-amber-500/12 text-amber-200',
        neutral: 'border-white/10 bg-white/5 text-slate-300',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge }
