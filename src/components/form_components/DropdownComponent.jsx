import React from 'react'
import { Dropdown } from 'primereact/dropdown'
import FieldWrapper from '../ui/FieldWrapper'

const DropdownComponent = ({
    name,
    title,
    value,
    onChange,
    options = [],
    placeholder = 'Please Select',
    optionLabel,
    isRequired = false,
    disabled = false,
    error,
}) => {
    return (
        <FieldWrapper label={title} required={isRequired} error={error}>
            <Dropdown
                name={name}
                options={options}
                value={value}
                onChange={onChange}
                optionLabel={optionLabel}
                placeholder={placeholder}
                disabled={disabled}
                className="w-full"
            />
        </FieldWrapper>
    )
}

export default DropdownComponent
