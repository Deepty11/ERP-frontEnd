import React from 'react'
import { FaBriefcase } from 'react-icons/fa6'
import CardHeaderComponent from '../card/CardHeaderComponent'
import DropdownComponent from '../form_components/DropdownComponent'
import DateComponent from '../form_components/DateComponent'
import TextFieldWithAddons from '../form_components/TextFieldWithAddons'
import TextField from '../form_components/TextField'
import { employmentTypes, levels } from '../../data/JobProfileData'
import { Card, CardBody } from '../ui'

const JobProfileComponent = ({
    jobProfileDto,
    designationList,
    handleChange,
    formErrors = null,
}) => {
    return (
        <Card>
            <CardHeaderComponent
                title="Work Details"
                leftIcon={<FaBriefcase size={14} />}
            />
            <CardBody>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <TextField
                        title="Employee Id"
                        value={jobProfileDto?.employeeId ?? 'N/A'}
                        name="employeeId"
                        onChange={handleChange}
                        isRequired={true}
                        error={formErrors?.employeeId}
                    />

                    <DropdownComponent
                        title="Employee Type"
                        options={employmentTypes}
                        name="employmentType"
                        value={jobProfileDto?.employmentType ?? 'N/A'}
                        onChange={handleChange}
                        optionLabel="name"
                        isRequired={true}
                        error={formErrors?.employmentType}
                    />

                    <DropdownComponent
                        title="Level"
                        options={levels}
                        name="level"
                        value={jobProfileDto?.level ?? 'N/A'}
                        onChange={handleChange}
                        optionLabel="name"
                        isRequired={true}
                        error={formErrors?.level}
                    />

                    <DropdownComponent
                        title="Designation"
                        options={designationList}
                        name="designationDto"
                        value={jobProfileDto?.designationDto}
                        onChange={handleChange}
                        optionLabel="title"
                        isRequired={true}
                        error={formErrors?.designationTitle}
                    />

                    <DateComponent
                        title="Joining Date"
                        name="joiningDate"
                        value={jobProfileDto?.joiningDate ?? ''}
                        onChange={handleChange}
                    />

                    <TextFieldWithAddons
                        title="Basic Salary"
                        placeholder="Add basic salary"
                        name="basicSalary"
                        value={jobProfileDto?.basicSalary ?? 0.0}
                        onChange={handleChange}
                    />

                    <TextFieldWithAddons
                        title="Compensation"
                        placeholder="Add compensation"
                        name="compensation"
                        value={jobProfileDto?.compensation ?? 0.0}
                        onChange={handleChange}
                    />
                </div>
            </CardBody>
        </Card>
    )
}

export default JobProfileComponent
