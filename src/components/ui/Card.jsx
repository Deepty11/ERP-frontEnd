import React from 'react'

export const Card = ({ children, className = '', hoverable = false, ...props }) => {
    return (
        <div
            className={`bg-white border border-slate-200/80 rounded-xl shadow-card overflow-hidden ${hoverable ? 'transition-shadow duration-150 hover:shadow-card-hover' : ''} ${className}`}
            {...props}
        >
            {children}
        </div>
    )
}

export const CardHeader = ({ title, subtitle, icon, action, className = '' }) => {
    return (
        <div className={`flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-100 ${className}`}>
            <div className="flex items-center gap-2.5 min-w-0">
                {icon && (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                        {icon}
                    </span>
                )}
                <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 truncate">
                        {title}
                    </h3>
                    {subtitle && (
                        <p className="text-xs text-slate-500 mt-0.5 truncate">{subtitle}</p>
                    )}
                </div>
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    )
}

export const CardBody = ({ children, className = '', flush = false }) => {
    return (
        <div className={`${flush ? 'p-0' : 'p-5 sm:p-6'} ${className}`}>
            {children}
        </div>
    )
}

export const CardFooter = ({ children, className = '' }) => {
    return (
        <div className={`px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 ${className}`}>
            {children}
        </div>
    )
}

export default Card
