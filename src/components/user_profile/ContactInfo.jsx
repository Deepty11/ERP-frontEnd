import React from 'react'
import ContactTextField from '../form_components/ContactTextField'
import TextArea from '../form_components/TextArea'

const ContactInfo = ({ contactInfoDto, handleChange }) => {
    return (
        <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <ContactTextField
                    title="Mobile"
                    value={contactInfoDto?.mobileNumber}
                    name="mobileNumber"
                    onChange={handleChange}
                />

                <ContactTextField
                    type="email"
                    title="Email"
                    value={contactInfoDto?.email}
                    name="email"
                    onChange={handleChange}
                />
            </div>

            <TextArea
                title="Address"
                name="address"
                value={contactInfoDto?.address}
                onChange={handleChange}
            />
        </div>
    )
}

export default ContactInfo
