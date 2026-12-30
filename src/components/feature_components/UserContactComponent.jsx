import React from 'react'
import { FaHome } from 'react-icons/fa'
import CardHeaderComponent from '../card/CardHeaderComponent'
import ContactTextField from '../form_components/ContactTextField'
import TextArea from '../form_components/TextArea'
import { Card, CardBody } from '../ui'

const UserContactComponent = ({ contactInfoDto, handleContactInfo }) => {
    return (
        <Card>
            <CardHeaderComponent
                title="Contact Information"
                leftIcon={<FaHome size={14} />}
            />
            <CardBody className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <ContactTextField
                        title="Mobile"
                        value={contactInfoDto.mobileNumber}
                        name="mobileNumber"
                        onChange={handleContactInfo}
                    />

                    <ContactTextField
                        type="email"
                        title="Email"
                        value={contactInfoDto.email}
                        name="email"
                        onChange={handleContactInfo}
                    />
                </div>

                <TextArea
                    title="Address"
                    name="address"
                    value={contactInfoDto.address}
                    onChange={handleContactInfo}
                />
            </CardBody>
        </Card>
    )
}

export default UserContactComponent
