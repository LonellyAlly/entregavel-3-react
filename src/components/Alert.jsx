import clsx from 'clsx'

const variantes = {
  success: 'border-green-300 bg-green-100 text-green-800',
  error: 'border-red-300 bg-red-100 text-red-800',
  warning: 'border-yellow-300 bg-yellow-100 text-yellow-800',
}

export default function Alert({ variant = 'success', children }) {
  return (
    <div role={variant === 'success' ? 'status' : 'alert'} className={clsx('rounded-lg border p-4', variantes[variant])}>
      {children}
    </div>
  )
}
