import * as React from 'react'
import { Check } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface CheckboxProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

export function Checkbox({ checked, onCheckedChange, className, ...props }: CheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        'flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors cursor-pointer',
        checked
          ? 'border-emerald-500 bg-emerald-600 text-white'
          : 'border-slate-500 bg-[#0b101b] text-transparent hover:border-blue-400',
        className,
      )}
      {...props}
    >
      <Check className="h-4 w-4 stroke-[2.75]" aria-hidden="true" />
    </button>
  )
}
