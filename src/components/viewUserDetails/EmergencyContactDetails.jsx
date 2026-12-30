import React from 'react'
import { MdContactEmergency } from 'react-icons/md'
import CardHeaderComponent from '../card/CardHeaderComponent'
import { Card, CardBody, DetailGrid, DetailItem } from '../ui'

const EmergencyContactDetails = ({ userDetails }) => {
    return (
        <Card>
            <CardHeaderComponent
                title="Emergency Contact"
                leftIcon={<MdContactEmergency size={16} />}
            />
            <CardBody>
                <DetailGrid>
                    <DetailItem label="Name" value={userDetails?.emergencyContactInfoDto?.name ?? 'N/A'} />
                    <DetailItem label="Relationship" value={userDetails?.emergencyContactInfoDto?.relation ?? 'N/A'} />
                    <DetailItem label="Mobile" value={userDetails?.emergencyContactInfoDto?.mobileNumber ?? 'N/A'} />
                </DetailGrid>
            </CardBody>
        </Card>
    )
}

export default EmergencyContactDetails
