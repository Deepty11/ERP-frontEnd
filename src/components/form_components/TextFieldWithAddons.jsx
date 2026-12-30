import React from 'react'
import FieldWrapper from '../ui/FieldWrapper'
import AddOnField from './AddOnField'

const TextFieldWithAddons = ({
    title,
    placeholder,
    name,
    value,
    onChange,
    readOnly = false,
    addon = 'BDT',
    error,
}) => {
    return (
        <FieldWrapper label={title} error={error}>
            <div className="flex w-full rounded-lg border border-slate-300 bg-white shadow-sm overflow-hidden transition-colors duration-150 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20">
                <AddOnField value={addon} />
                <input
                    className="block w-full min-w-0 bg-transparent px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none read-only:bg-slate-50 read-only:text-slate-600"
                    type="number"
                    placeholder={placeholder}
                    name={name}
                    value={value}
                    onChange={onChange}
                    readOnly={readOnly}
                />
            </div>
        </FieldWrapper>
    )
}

export default TextFieldWithAddons
