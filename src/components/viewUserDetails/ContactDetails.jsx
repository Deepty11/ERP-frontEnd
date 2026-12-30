import React from 'react'
import { FaHome } from 'react-icons/fa'
import CardHeaderComponent from '../card/CardHeaderComponent'
import { Card, CardBody, DetailGrid, DetailItem } from '../ui'

const ContactDetails = ({ userDetails }) => {
    return (
        <Card>
            <CardHeaderComponent
                title="Contact"
                leftIcon={<FaHome size={14} />}
            />
            <CardBody>
                <DetailGrid>
                    <DetailItem label="Mobile" value={userDetails?.contactInfoDto?.mobileNumber ?? 'N/A'} />
                    <DetailItem label="Email" value={userDetails?.contactInfoDto?.email ?? 'N/A'} />
                    <DetailItem
                        label="Address"
                        value={userDetails?.contactInfoDto?.address ?? 'N/A'}
                        className="sm:col-span-2"
                    />
                </DetailGrid>
            </CardBody>
        </Card>
    )
}

export default ContactDetails
