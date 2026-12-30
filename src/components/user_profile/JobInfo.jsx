import React from 'react'
import { DetailGrid, DetailItem } from '../ui'

const JobInfo = ({ jobProfileDto }) => {
    return (
        <DetailGrid>
            <DetailItem label="Employee Id" value={jobProfileDto?.employeeId ?? 'N/A'} />
            <DetailItem label="Employee Type" value={jobProfileDto?.employmentType ?? 'N/A'} />
            <DetailItem label="Level" value={jobProfileDto?.level ?? 'N/A'} />
            <DetailItem label="Designation" value={jobProfileDto?.designationDto?.title ?? 'N/A'} />
            <DetailItem label="Joining Date" value={jobProfileDto?.joiningDate ?? 'N/A'} />
            <DetailItem
                label="Basic Salary"
                value={jobProfileDto?.basicSalary != null ? `BDT ${jobProfileDto.basicSalary}` : 'N/A'}
            />
            <DetailItem
                label="Compensation"
                value={jobProfileDto?.compensation != null ? `BDT ${jobProfileDto.compensation}` : 'N/A'}
            />
        </DetailGrid>
    )
}

export default JobInfo
