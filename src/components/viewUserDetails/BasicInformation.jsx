import React from 'react'
import { FaUser } from 'react-icons/fa'
import CardHeaderComponent from '../card/CardHeaderComponent'
import { Card, CardBody, DetailGrid, DetailItem } from '../ui'

const BasicInformation = ({ userId, userDetails }) => {
    return (
        <Card>
            <CardHeaderComponent
                title="Basic Information"
                leftIcon={<FaUser size={14} />}
            />
            <CardBody>
                <DetailGrid>
                    <DetailItem label="Id" value={userId ?? 'N/A'} />
                    <DetailItem label="First Name" value={userDetails?.firstName ?? 'N/A'} />
                    <DetailItem label="Last Name" value={userDetails?.lastName ?? 'N/A'} />
                    <DetailItem label="Username" value={userDetails?.username ?? 'N/A'} />
                    <DetailItem label="Role" value={userDetails?.role ?? 'N/A'} />
                    <DetailItem label="Religion" value={userDetails?.religion ?? 'N/A'} />
                    <DetailItem label="Gender" value={userDetails?.gender ?? 'N/A'} />
                </DetailGrid>
            </CardBody>
        </Card>
    )
}

export default BasicInformation
