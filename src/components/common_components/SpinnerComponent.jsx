import React from 'react'

const SpinnerComponent = ({ label = 'Loading...' }) => {
    return (
        <div className="flex flex-col items-center justify-center py-20 gap-3" role="status" aria-live="polite">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
            <span className="text-sm font-medium text-slate-500">{label}</span>
        </div>
    )
}

export default SpinnerComponent
