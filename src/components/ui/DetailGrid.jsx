import React from 'react'

export const DetailGrid = ({ children, cols = 2, className = '' }) => {
    const colClasses = cols === 3
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        : cols === 1
            ? 'grid-cols-1'
            : 'grid-cols-1 sm:grid-cols-2'

    return (
        <dl className={`grid ${colClasses} gap-x-6 gap-y-5 ${className}`}>
            {children}
        </dl>
    )
}

export const DetailItem = ({ label, value, className = '' }) => {
    return (
        <div className={`min-w-0 ${className}`}>
            <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {label}
            </dt>
            <dd className="mt-1 text-sm font-medium text-slate-900 break-words">
                {value ?? 'N/A'}
            </dd>
        </div>
    )
}

export default DetailGrid
