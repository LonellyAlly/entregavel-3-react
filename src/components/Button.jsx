import clsx from 'clsx'

const variantes = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-slate-200 text-slate-900 hover:bg-slate-300',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

export default function Button({ variant = 'primary', type = 'button', className, children, ...props }) {
  return (
    <button
      type={type}
      className={clsx(
        'rounded-lg px-4 py-2 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50',
        variantes[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
