import React from 'react'

const TONES = {
    neutral: 'bg-slate-100 text-slate-700 ring-slate-200',
    brand: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
    success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    warning: 'bg-amber-50 text-amber-800 ring-amber-200',
    danger: 'bg-rose-50 text-rose-700 ring-rose-200',
    info: 'bg-sky-50 text-sky-700 ring-sky-200',
}

const STATUS_TONE_MAP = {
    approved: 'success',
    done: 'success',
    low: 'success',
    pending: 'warning',
    medium: 'warning',
    in_progress: 'info',
    'in progress': 'info',
    declined: 'danger',
    rejected: 'danger',
    deleted: 'danger',
    high: 'danger',
    admin: 'brand',
    user: 'neutral',
    to_do: 'neutral',
    'to do': 'neutral',
}

export const getToneForValue = (value) => {
    if (!value) return 'neutral'
    return STATUS_TONE_MAP[String(value).trim().toLowerCase()] ?? 'neutral'
}

const Badge = ({ children, tone, dot = false, className = '' }) => {
    const resolvedTone = tone ?? getToneForValue(children)
    const toneClasses = TONES[resolvedTone] ?? TONES.neutral

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset whitespace-nowrap ${toneClasses} ${className}`}
        >
            {dot && (
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" aria-hidden="true" />
            )}
            {children}
        </span>
    )
}

export default Badge
