import React from 'react'

const AddOnField = ({ value }) => {
    return (
        <span className="inline-flex shrink-0 items-center border-r border-slate-200 bg-slate-50 px-3 text-xs font-semibold uppercase tracking-wide text-slate-600 select-none">
            {value}
        </span>
    )
}

export default AddOnField
