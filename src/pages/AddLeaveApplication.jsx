import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { FaCalendarPlus } from 'react-icons/fa'
import DropdownComponent from '../components/form_components/DropdownComponent'
import FormButtonComponent from '../components/form_components/FormButtonComponent'
import { initialLeaveApplication, initialLeaveApplicationFormErrors, leaveTypes } from '../data/LeaveApplicationData'
import { useAuth } from '../components/AuthProvider'
import TextArea from '../components/form_components/TextArea'
import DateComponent from '../components/form_components/DateComponent'
import leaveApplicationService from '../services/LeaveApplicationService'
import { useHerobar } from '../components/HerobarProvider.jsx'
import { Card, CardBody, PageContainer } from '../components/ui'
import CardHeaderComponent from '../components/card/CardHeaderComponent'

const AddLeaveApplication = () => {
    const { loggedInUsername } = useAuth()
    const [leaveApplication, setLeaveApplication] = useState(initialLeaveApplication)
    const [formErrors, setFormErrors] = useState(initialLeaveApplicationFormErrors)
    const [userDto, setUserDto] = useState(null)
    const { updateHerobar } = useHerobar()

    useEffect(() => {
        updateHerobar('Create New Leave Application')

        console.log(loggedInUsername)
        if (userDto != null) return

        const user = localStorage.getItem('loggedInUser')
        setUserDto(JSON.parse(user))

        return () => updateHerobar('', '', null)
    }, [])

    const showSuccessMessage = () => {
        toast.success('New Application is saved successfully')
    }

    const reset = () => {
        setLeaveApplication(initialLeaveApplication)
        setFormErrors(initialLeaveApplicationFormErrors)
    }

    const submitForm = async (e) => {
        setUserToLeaveApplication()

        e.preventDefault()
        const errors = validate(leaveApplication)
        setFormErrors(errors)

        if (Object.keys(errors).length === 0) {
            console.log(leaveApplication)
            try {
                await leaveApplicationService.createLeaveApplication(leaveApplication)
                reset()
                showSuccessMessage('Added leave application successfully')
            } catch (error) {
                throw new Error(error)
            }
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setLeaveApplication({ ...leaveApplication, [name]: value })
    }

    const validate = (data) => {
        const errors = {}

        if (!data.leaveType.trim()) {
            errors.leaveType = 'Required'
        }

        if (!data.fromDate.trim()) {
            errors.fromDate = 'Required'
        }

        if (!data.toDate.trim()) {
            errors.toDate = 'Required'
        }

        return errors
    }

    const setUserToLeaveApplication = () => {
        const tempLeaveApplication = leaveApplication
        tempLeaveApplication.userDto = userDto
        setLeaveApplication(tempLeaveApplication)
    }

    return (
        <PageContainer>
            <form method="post" onSubmit={submitForm} className="space-y-6">
                <Card>
                    <CardHeaderComponent
                        title="Leave Application Details"
                        leftIcon={<FaCalendarPlus size={14} />}
                    />
                    <CardBody className="space-y-5">
                        <DropdownComponent
                            title="Leave Type"
                            options={leaveTypes}
                            name="leaveType"
                            value={leaveApplication.leaveType}
                            onChange={handleChange}
                            optionLabel="label"
                            isRequired={true}
                            error={formErrors.leaveType}
                        />

                        <TextArea
                            title="Description"
                            value={leaveApplication.description}
                            name="description"
                            onChange={handleChange}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <DateComponent
                                title="From"
                                name="fromDate"
                                value={leaveApplication.fromDate}
                                onChange={handleChange}
                                isRequired={true}
                                error={formErrors.fromDate}
                            />

                            <DateComponent
                                title="To"
                                name="toDate"
                                value={leaveApplication.toDate}
                                onChange={handleChange}
                                isRequired={true}
                                error={formErrors.toDate}
                            />
                        </div>
                    </CardBody>
                </Card>

                <FormButtonComponent handleReset={() => reset()} />
            </form>
        </PageContainer>
    )
}

export default AddLeaveApplication
