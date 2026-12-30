import React from 'react'
import FieldWrapper from '../ui/FieldWrapper'

const DateComponent = ({
    title = '',
    value = '',
    name = '',
    readOnly = false,
    onChange,
    isRequired = false,
    error,
}) => {
    return (
        <FieldWrapper label={title} required={isRequired} error={error}>
            <input
                className="ui-input"
                type="date"
                placeholder={title}
                name={name}
                value={value}
                readOnly={readOnly}
                onChange={onChange}
            />
        </FieldWrapper>
    )
}

export default DateComponent
