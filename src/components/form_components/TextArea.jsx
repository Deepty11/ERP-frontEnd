import React from 'react'
import FieldWrapper from '../ui/FieldWrapper'

const TextArea = ({
    title = '',
    value = '',
    name = '',
    onChange,
    rows = 3,
    isRequired = false,
    error,
}) => {
    return (
        <FieldWrapper label={title} required={isRequired} error={error}>
            <textarea
                className="ui-input resize-y min-h-[88px]"
                rows={rows}
                placeholder={title}
                name={name}
                value={value}
                onChange={onChange}
            />
        </FieldWrapper>
    )
}

export default TextArea
