import React from 'react'
import { Card } from './Card'

const StatCard = ({ label, value, icon, iconBg = 'bg-indigo-50', iconColor = 'text-indigo-600', subtitle }) => {
    return (
        <Card hoverable className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-500 truncate">{label}</p>
                    <p className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                        {value}
                    </p>
                    {subtitle && (
                        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
                    )}
                </div>
                {icon && (
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}>
                        {icon}
                    </span>
                )}
            </div>
        </Card>
    )
}

export default StatCard
