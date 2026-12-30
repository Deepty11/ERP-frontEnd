import React from 'react'

const VARIANTS = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-500 border-transparent shadow-sm',
    secondary: 'bg-white text-slate-700 hover:bg-slate-50 focus-visible:ring-slate-400 border-slate-300 shadow-sm',
    success: 'bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:ring-emerald-500 border-transparent shadow-sm',
    warning: 'bg-amber-50 text-amber-800 hover:bg-amber-100 focus-visible:ring-amber-400 border-amber-200',
    danger: 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500 border-transparent shadow-sm',
    'danger-soft': 'bg-rose-50 text-rose-700 hover:bg-rose-100 focus-visible:ring-rose-400 border-rose-200',
    'success-soft': 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 focus-visible:ring-emerald-400 border-emerald-200',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-slate-400 border-transparent',
}

const SIZES = {
    sm: 'px-3 py-1.5 text-xs gap-1.5 rounded-lg',
    md: 'px-4 py-2 text-sm gap-2 rounded-lg',
    lg: 'px-5 py-2.5 text-sm gap-2 rounded-lg',
}

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    type = 'button',
    icon = null,
    fullWidth = false,
    disabled = false,
    className = '',
    ...props
}) => {
    const variantClasses = VARIANTS[variant] ?? VARIANTS.primary
    const sizeClasses = SIZES[size] ?? SIZES.md

    return (
        <button
            type={type}
            disabled={disabled}
            className={`inline-flex items-center justify-center font-medium border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${variantClasses} ${sizeClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
            {...props}
        >
            {icon && <span className="shrink-0 flex items-center">{icon}</span>}
            {children}
        </button>
    )
}

export default Button
