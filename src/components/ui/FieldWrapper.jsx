import React from 'react'

const FieldWrapper = ({ label, required = false, error, hint, className = '', children }) => {
    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label className="ui-label">
                    {label}
                    {required && <span className="ml-0.5 text-rose-500" aria-hidden="true">*</span>}
                </label>
            )}
            {children}
            {hint && !error && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
            {error && <p className="ui-error">{error}</p>}
        </div>
    )
}

export default FieldWrapper
