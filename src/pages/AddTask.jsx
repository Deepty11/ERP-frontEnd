import React, { useEffect, useState } from 'react'
import { FaPen } from 'react-icons/fa'
import { MultiSelect } from 'primereact/multiselect'
import DateComponent from '../components/form_components/DateComponent'
import TextArea from '../components/form_components/TextArea'
import TextField from '../components/form_components/TextField'
import DropdownComponent from '../components/form_components/DropdownComponent'
import FormButtonComponent from '../components/form_components/FormButtonComponent'
import taskService from '../services/TaskService'
import CardHeaderComponent from '../components/card/CardHeaderComponent'
import { useHerobar } from '../components/HerobarProvider.jsx'
import { statuses, priorities, initialTaskState } from '../data/TaskData.js'
import TextFieldWithAddons from '../components/form_components/TextFieldWithAddons.jsx'
import UserService from '../services/UserService.js'
import { toast } from 'react-toastify'
import { useSearchParams } from 'react-router-dom'
import { Card, CardBody, FieldWrapper, PageContainer } from '../components/ui'

const AddTask = () => {
    const [searchParams] = useSearchParams()
    const taskId = searchParams.get('id')

    const { updateHerobar } = useHerobar()
    const [users, setUsers] = useState([])

    useEffect(() => {
        updateHerobar(taskId ? 'Update Task' : 'Create New Task')

        if (taskId) {
            getTaskById(taskId)
        }

        getAllUsers()

        return () => updateHerobar('', '', null)
    }, [])

    const getTaskById = async () => {
        const taskDetails = await taskService.getTaskById(taskId)
        setTask(taskDetails)
    }

    const getAllUsers = async () => {
        const users = await UserService.getUserList()
        setUsers(users)
    }

    const [task, setTask] = useState(initialTaskState)

    const handleChange = (e) => {
        const { name, value } = e.target

        if (name == 'taskAllowance') {
            const doubleValue = parseFloat(value)
            setTask({ ...task, [name]: !isNaN(doubleValue) ? doubleValue : 0 })
        } else {
            setTask({ ...task, [name]: value })
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        console.log('Handle Submission')
        console.log('Task: ', task)

        try {
            if (taskId) {
                // update
            } else {
                await taskService.createTask(task)
            }

            toast.success('Created task successfully')
        } catch (error) {
            toast.error('Error in creating new task')
        }
    }

    return (
        <PageContainer>
            <Card>
                <CardHeaderComponent
                    title="Create a New Task"
                    leftIcon={<FaPen size={14} />}
                />
                <CardBody>
                    <form method="post" onSubmit={handleSubmit} className="space-y-5">
                        <TextField
                            title="Title"
                            value={task.title}
                            name="title"
                            onChange={handleChange}
                        />

                        <TextArea
                            title="Description"
                            name="description"
                            value={task.description}
                            onChange={handleChange}
                        />

                        <hr className="ui-divider" />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <DateComponent
                                title="Start Date"
                                name="startDate"
                                value={task.startDate}
                                onChange={handleChange}
                            />

                            <DateComponent
                                title="Due Date"
                                name="dueDate"
                                value={task.dueDate}
                                onChange={handleChange}
                            />

                            <DropdownComponent
                                title="Reported By"
                                options={users}
                                name="reportedBy"
                                value={task.reportedBy}
                                onChange={handleChange}
                                optionLabel="fullName"
                            />

                            <FieldWrapper label="Assignees">
                                <MultiSelect
                                    options={users}
                                    value={task.assignees}
                                    onChange={handleChange}
                                    optionLabel="fullName"
                                    display="chip"
                                    placeholder="Select assignees"
                                    className="w-full"
                                    name="assignees"
                                />
                            </FieldWrapper>

                            <DropdownComponent
                                title="Priority"
                                options={priorities}
                                value={task.priority}
                                name="priority"
                                onChange={handleChange}
                                optionLabel="label"
                            />

                            <DropdownComponent
                                title="Status"
                                options={statuses}
                                value={task.status}
                                name="status"
                                onChange={handleChange}
                                optionLabel="label"
                            />

                            <TextFieldWithAddons
                                placeholder="Task Allowance"
                                title="Task Allowance"
                                name="taskAllowance"
                                value={task.taskAllowance ?? 0.0}
                                onChange={handleChange}
                            />
                        </div>

                        <hr className="ui-divider" />

                        <FormButtonComponent />
                    </form>
                </CardBody>
            </Card>
        </PageContainer>
    )
}

export default AddTask
