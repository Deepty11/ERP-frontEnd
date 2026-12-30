import React, { useEffect, useState } from 'react'
import { FaPen } from 'react-icons/fa'
import TextArea from '../components/form_components/TextArea'
import TextFieldWithAddons from '../components/form_components/TextFieldWithAddons'
import TextField from '../components/form_components/TextField'
import CardHeaderComponent from '../components/card/CardHeaderComponent'
import FormButtonComponent from '../components/form_components/FormButtonComponent'
import designationService from '../services/DesignationService'
import { initialDesignation, initialFormErrors, initialSalaryRange } from '../data/DesignationData.js'
import { toast } from 'react-toastify'
import { useHerobar } from '../components/HerobarProvider.jsx'
import { Card, CardBody, PageContainer } from '../components/ui'

const AddDesignation = () => {
    const { updateHerobar } = useHerobar()

    useEffect(() => {
        updateHerobar('Add New Designation')
        return () => updateHerobar('', '', null)
    }, [])

    const [designation, setDesignation] = useState(initialDesignation)
    const [salaryRange, setSalaryRange] = useState(initialSalaryRange)
    const [formErrors, setFormErrors] = useState(initialFormErrors)

    const showSuccessMessage = () => {
        toast.success('Designation added successfully')
    }
    const resetFormErrors = () => {
        setFormErrors(initialFormErrors)
    }
    const validateForm = (data) => {
        const errors = {}

        if (!data.title.trim()) {
            errors.title = 'Title is required'
        }

        return errors
    }

    const updateSalaryRange = () => {
        const tempDesignation = designation
        tempDesignation.salaryRangeDto = salaryRange
        setDesignation(tempDesignation)
    }

    const reset = () => {
        setDesignation(initialDesignation)
        setSalaryRange(initialSalaryRange)
        setFormErrors(initialFormErrors)
    }

    const submitForm = (e) => {
        e.preventDefault()
        resetFormErrors()

        updateSalaryRange()
        const errors = validateForm(designation)
        setFormErrors(errors)

        console.log(designation)

        if (Object.keys(errors).length === 0) {
            designationService.saveDesignation(
                designation,
                () => {
                    reset()
                    showSuccessMessage()
                },
                (error) => {
                    console.log(error)
                }
            )
        }
    }

    const handleSalaryRangeChange = (e) => {
        const { name, value } = e.target
        const doubleValue = parseFloat(value)

        if (!isNaN(doubleValue)) {
            setSalaryRange({ ...salaryRange, [name]: doubleValue })
        } else {
            setSalaryRange({ ...salaryRange, [name]: '' })
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setDesignation({ ...designation, [name]: value })
    }

    return (
        <PageContainer>
            <form method="post" onSubmit={submitForm} className="space-y-6">
                <Card>
                    <CardHeaderComponent
                        title="Designation Details"
                        leftIcon={<FaPen size={14} />}
                    />
                    <CardBody className="space-y-5">
                        <TextField
                            title="Title"
                            value={designation.title}
                            name="title"
                            onChange={handleChange}
                            isRequired={true}
                            error={formErrors.title}
                        />
                        <TextArea
                            title="Description"
                            value={designation.description}
                            name="description"
                            onChange={handleChange}
                        />

                        <hr className="ui-divider" />

                        <h4 className="text-sm font-semibold text-slate-800">Salary Range</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <TextFieldWithAddons
                                title="Min"
                                placeholder="Add minimum salary..."
                                name="min"
                                value={salaryRange.min}
                                onChange={handleSalaryRangeChange}
                            />

                            <TextFieldWithAddons
                                title="Max"
                                placeholder="Add maximum salary..."
                                name="max"
                                value={salaryRange.max}
                                onChange={handleSalaryRangeChange}
                            />
                        </div>
                    </CardBody>
                </Card>

                <FormButtonComponent handleReset={() => reset()} />
            </form>
        </PageContainer>
    )
}

export default AddDesignation
