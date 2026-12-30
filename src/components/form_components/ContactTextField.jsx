import React from 'react'
import { FaEnvelope, FaPhone } from 'react-icons/fa'
import FieldWrapper from '../ui/FieldWrapper'

const ContactTextField = ({
    title = '',
    value = '',
    name = '',
    type = 'tel',
    onChange,
    isRequired = false,
    error,
}) => {
    return (
        <FieldWrapper label={title} required={isRequired} error={error}>
            <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                    {type === 'tel' ? <FaPhone /> : <FaEnvelope />}
                </span>
                <input
                    className="ui-input pl-9"
                    type={type}
                    placeholder={title}
                    name={name}
                    value={value}
                    onChange={onChange}
                />
            </div>
        </FieldWrapper>
    )
}

export default ContactTextField
