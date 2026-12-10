import { useId, useState, type InputHTMLAttributes } from 'react'
import { Eye, EyeOff } from 'lucide-react'

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
  hint?: string
}

export default function TextField({ label, error, hint, type = 'text', className = '', ...rest }: Props) {
  const id = useId()
  const [reveal, setReveal] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[13px] font-medium text-ink">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          type={isPassword && reveal ? 'text' : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${id}-msg` : undefined}
          className={`h-12 w-full rounded-[10px] border bg-surface px-3.5 text-[14.5px] text-ink placeholder:text-ink-3 transition-colors read-only:bg-subtle read-only:text-ink-2 focus-visible:border-ink focus-visible:outline-none ${
            error ? 'border-danger' : 'border-line hover:border-ink-3'
          } ${isPassword ? 'pr-11' : ''}`}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            aria-label={reveal ? 'Sembunyikan password' : 'Tampilkan password'}
            className="absolute right-1.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-[8px] text-ink-3 hover:bg-subtle hover:text-ink"
          >
            {reveal ? <EyeOff className="size-4" strokeWidth={1.75} /> : <Eye className="size-4" strokeWidth={1.75} />}
          </button>
        )}
      </div>
      {(error || hint) && (
        <p id={`${id}-msg`} className={`mt-1.5 text-[12.5px] ${error ? 'text-danger' : 'text-ink-3'}`}>
          {error ?? hint}
        </p>
      )}
    </div>
  )
}
