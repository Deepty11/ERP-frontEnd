import React from 'react'
import FieldWrapper from '../ui/FieldWrapper'

const TextField = ({
    title = '',
    value = '',
    name = '',
    type = 'text',
    onChange,
    isRequired = false,
    readOnly = false,
    error,
}) => {
    return (
        <FieldWrapper label={title} required={isRequired} error={error}>
            <input
                className="ui-input"
                type={type}
                placeholder={title}
                name={name}
                value={value}
                onChange={onChange}
                readOnly={readOnly}
            />
        </FieldWrapper>
    )
}

export default TextField
