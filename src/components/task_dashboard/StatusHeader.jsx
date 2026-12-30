import React from 'react'

const STATUS_STYLES = {
    TO_DO: { dot: 'bg-amber-500', badge: 'bg-amber-100 text-amber-800' },
    IN_PROGRESS: { dot: 'bg-sky-500', badge: 'bg-sky-100 text-sky-800' },
    DONE: { dot: 'bg-emerald-500', badge: 'bg-emerald-100 text-emerald-800' },
}

const StatusHeader = ({ status, count }) => {
    const style = STATUS_STYLES[status?.value] ?? {
        dot: 'bg-slate-400',
        badge: 'bg-slate-200 text-slate-700',
    }

    return (
        <div className="flex items-center justify-between px-1 py-1">
            <div className="flex items-center gap-2 min-w-0">
                <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${style.dot}`} aria-hidden="true" />
                <h3 className="text-sm font-semibold text-slate-800 truncate">
                    {status?.label}
                </h3>
            </div>
            <span className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-semibold ${style.badge}`}>
                {count ?? status?.count}
            </span>
        </div>
    )
}

export default StatusHeader
