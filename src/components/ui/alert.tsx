import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const alertVariants = cva(
  'relative w-full rounded-xl border p-4 text-sm leading-relaxed',
  {
    variants: {
      variant: {
        default: 'border-slate-800 bg-slate-900/70 text-slate-200',
        urgent: 'border-red-500/35 bg-red-950/35 text-red-100',
        warning: 'border-amber-500/35 bg-amber-950/30 text-amber-100',
        info: 'border-blue-500/35 bg-blue-950/35 text-blue-100',
        success: 'border-emerald-500/35 bg-emerald-950/30 text-emerald-100',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

function Alert({ className, variant, ...props }: AlertProps) {
  return <div role="note" className={cn(alertVariants({ variant }), className)} {...props} />
}

export { Alert }
