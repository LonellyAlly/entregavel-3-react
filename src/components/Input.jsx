import { useId } from 'react'
import clsx from 'clsx'

export default function Input({ label, erro, className, ...props }) {
  const id = useId()

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(erro)}
        aria-describedby={erro ? `${id}-erro` : undefined}
        className={clsx(
          'w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2',
          erro ? 'border-red-500 focus:ring-red-300' : 'border-slate-300 focus:ring-blue-300',
          className,
        )}
        {...props}
      />
      {erro && (
        <p id={`${id}-erro`} className="text-sm text-red-600">
          {erro}
        </p>
      )}
    </div>
  )
}
