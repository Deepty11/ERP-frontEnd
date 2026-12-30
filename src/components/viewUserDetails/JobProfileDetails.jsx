import React from 'react'
import { FaBriefcase } from 'react-icons/fa'
import CardHeaderComponent from '../card/CardHeaderComponent'
import { Card, CardBody, DetailGrid, DetailItem } from '../ui'

const JobProfileDetails = ({ userDetails }) => {
    return (
        <Card>
            <CardHeaderComponent
                title="Work"
                leftIcon={<FaBriefcase size={14} />}
            />
            <CardBody>
                <DetailGrid>
                    <DetailItem label="Employee Id" value={userDetails?.jobProfileDto?.employeeId ?? 'N/A'} />
                    <DetailItem label="Employment Type" value={userDetails?.jobProfileDto?.employmentType ?? 'N/A'} />
                    <DetailItem label="Designation" value={userDetails?.jobProfileDto?.designationDto?.title ?? 'N/A'} />
                    <DetailItem label="Designation Level" value={userDetails?.jobProfileDto?.level ?? 'N/A'} />
                    <DetailItem label="Joining Date" value={userDetails?.jobProfileDto?.joiningDate ?? 'N/A'} />
                    <DetailItem
                        label="Basic Salary"
                        value={userDetails?.jobProfileDto?.basicSalary != null ? `BDT ${userDetails?.jobProfileDto?.basicSalary}` : 'N/A'}
                    />
                    <DetailItem
                        label="Compensation"
                        value={userDetails?.jobProfileDto?.compensation != null ? `BDT ${userDetails?.jobProfileDto?.compensation}` : 'N/A'}
                    />
                </DetailGrid>
            </CardBody>
        </Card>
    )
}

export default JobProfileDetails
