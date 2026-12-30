import React, { useEffect, useState } from 'react'
import { FaPen } from 'react-icons/fa'
import TextField from '../components/form_components/TextField'
import DateComponent from '../components/form_components/DateComponent'
import DropdownComponent from '../components/form_components/DropdownComponent'
import FormButtonComponent from '../components/form_components/FormButtonComponent'
import { genders, religions, roles, initialUserData, initialFormErrors, initialContactInfoData } from '../data/UserData'
import userService from '../services/UserService'
import CardHeaderComponent from '../components/card/CardHeaderComponent'
import { toast } from 'react-toastify'
import UserContactComponent from '../components/feature_components/UserContactComponent'
import JobProfileComponent from '../components/feature_components/JobProfileComponent'
import designationService from '../services/DesignationService'
import SpinnerComponent from '../components/common_components/SpinnerComponent'
import { initialJobProfileData } from '../data/JobProfileData'
import { useHerobar } from '../components/HerobarProvider.jsx'
import { Card, CardBody, PageContainer } from '../components/ui'

const AddUser = () => {
    const [user, setUser] = useState(initialUserData)
    const [contactInfoDto, setContactInfoDto] = useState(initialUserData.contactInfoDto)
    const [jobProfileDto, setJobProfileDto] = useState(initialUserData.jobProfileDto)
    const [formErrors, setFormErrors] = useState(initialFormErrors)
    const [designations, setDesignations] = useState([])
    const [loading, setLoading] = useState(true)

    const { updateHerobar } = useHerobar()

    useEffect(() => {
        updateHerobar('Add New User')
        if (designations.length === 0) {
            retreiveDesignations()
        }

        return () => updateHerobar('', '', null)
    }, [designations])

    const retreiveDesignations = () => {
        designationService.getAllDesignations(
            (designations) => {
                setDesignations(designations)
                setLoading(false)
            },
            (error) => {
                console.log('Error: ' + error)
                setLoading(false)
            }
        )
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setUser({ ...user, [name]: value })
    }

    const handleContactInfo = (e) => {
        const { name, value } = e.target
        setContactInfoDto({ ...contactInfoDto, [name]: value })
    }

    const handleJobProfile = (e) => {
        const { name, value } = e.target

        if (name == 'basicSalary' || name == 'compensation') {
            const doubleValue = parseFloat(value)
            if (!isNaN(doubleValue)) {
                setJobProfileDto({ ...jobProfileDto, [name]: doubleValue })
            } else {
                setJobProfileDto({ ...jobProfileDto, [name]: 0 })
            }
        } else {
            setJobProfileDto({ ...jobProfileDto, [name]: value })
        }
    }

    const setJobProfileDtoToUserData = () => {
        const userData = user
        userData.jobProfileDto = jobProfileDto
        setUser(userData)
    }

    const setContactInfoToUserData = () => {
        const userData = user
        userData.contactInfoDto = contactInfoDto
        setUser(userData)
    }

    const validateForm = (data) => {
        const errors = {}
        console.log(data)

        if (!data.firstName.trim()) {
            errors.firstName = 'First name is required'
        }

        if (!data.lastName.trim()) {
            errors.lastName = 'Last name is required'
        }

        if (!data.username.trim()) {
            errors.username = 'Username is required'
        }

        if (!data.password.trim()) {
            errors.password = 'Password is required'
        }

        if (!data.gender.trim()) {
            errors.gender = 'Gender is required'
        }

        if (!data.role.trim()) {
            errors.role = 'Role is required'
        }

        if (!data.jobProfileDto.employeeId.trim()) {
            errors.employeeId = 'Employee Id is required'
        }

        if (data.jobProfileDto.designationDto == null) {
            errors.designationTitle = 'Designation is required'
        }

        if (!data.jobProfileDto.employmentType.trim()) {
            errors.employmentType = 'Required'
        }

        if (!data.jobProfileDto.level.trim()) {
            errors.level = 'Required'
        }

        return errors
    }

    const reset = () => {
        setUser(initialUserData)
        setContactInfoDto(initialContactInfoData)
        setJobProfileDto(initialJobProfileData)
        setFormErrors(initialFormErrors)
    }

    const createUser = async () => {
        try {
            await userService.createUser(user)
            reset()
            toast.success('Added user successfully!')
        } catch (error) {
            console.log(error)
            toast.error("Soemthing's went wrong!")
        }
    }

    const submitForm = (e) => {
        e.preventDefault()

        setContactInfoToUserData()
        setJobProfileDtoToUserData()

        const errors = validateForm(user)
        console.log(errors)
        setFormErrors(errors)

        if (Object.keys(errors).length === 0) {
            createUser()
            console.log('submitted data: ', user)
        }
    }

    if (loading) {
        return <SpinnerComponent />
    }

    return (
        <PageContainer>
            <form method="post" onSubmit={submitForm} className="space-y-6">
                <Card>
                    <CardHeaderComponent
                        title="Basic Information"
                        leftIcon={<FaPen size={14} />}
                    />
                    <CardBody>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <TextField
                                title="First Name"
                                value={user.firstName}
                                name="firstName"
                                onChange={handleChange}
                                isRequired={true}
                                error={formErrors.firstName}
                            />

                            <TextField
                                title="Last Name"
                                value={user.lastName}
                                name="lastName"
                                onChange={handleChange}
                                isRequired={true}
                                error={formErrors.lastName}
                            />

                            <TextField
                                title="Username"
                                value={user.username}
                                name="username"
                                onChange={handleChange}
                                isRequired={true}
                                error={formErrors.username}
                            />

                            <TextField
                                type="password"
                                title="Password"
                                value={user.password}
                                name="password"
                                onChange={handleChange}
                                isRequired={true}
                                error={formErrors.password}
                            />

                            <DropdownComponent
                                title="Role"
                                options={roles}
                                name="role"
                                value={user.role}
                                onChange={handleChange}
                                optionLabel="label"
                                isRequired={true}
                                error={formErrors.role}
                            />

                            <DateComponent
                                title="Date of Birth"
                                name="birthDate"
                                value={user.birthDate}
                                onChange={handleChange}
                            />

                            <DropdownComponent
                                title="Gender"
                                options={genders}
                                name="gender"
                                value={user.gender}
                                onChange={handleChange}
                                optionLabel="label"
                                isRequired={true}
                                error={formErrors.gender}
                            />

                            <DropdownComponent
                                title="Religion"
                                options={religions}
                                name="religion"
                                value={user.religion}
                                onChange={handleChange}
                                optionLabel="label"
                            />
                        </div>
                    </CardBody>
                </Card>

                <JobProfileComponent
                    jobProfileDto={jobProfileDto}
                    designationList={designations}
                    handleChange={handleJobProfile}
                    formErrors={formErrors}
                />

                <UserContactComponent
                    contactInfoDto={contactInfoDto}
                    handleContactInfo={handleContactInfo}
                />

                <FormButtonComponent handleReset={() => reset()} />
            </form>
        </PageContainer>
    )
}

export default AddUser
