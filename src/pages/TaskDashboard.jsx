import React, { useEffect, useState } from 'react'
import StatusHeader from '../components/task_dashboard/StatusHeader'
import TaskCard from '../components/task_dashboard/TaskCard'
import taskService from '../services/TaskService'
import { useHerobar } from '../components/HerobarProvider'
import { useNavigate } from 'react-router'
import { statuses } from '../data/TaskData'
import { PageContainer } from '../components/ui'

const TaskDashboard = () => {
    const [tasks, setTasks] = useState([])
    const { updateHerobar } = useHerobar()
    const navigate = useNavigate()

    useEffect(() => {
        updateHerobar('Task Board')
        if (tasks.length === 0) {
            retrieveTasks()
        }
    }, [])

    const retrieveTasks = async () => {
        try {
            const list = await taskService.getAllTasks()
            setTasks(list)
        } catch (error) {
            console.log(error)
        }
    }

    const handleClickOnTaskCard = (taskId) => {
        navigate('/edit-task?id=' + taskId)
    }

    return (
        <PageContainer>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
                {statuses.map((status) => {
                    const columnTasks = tasks.filter((task) => task.status === status.value)
                    return (
                        <div
                            key={status.id}
                            className="rounded-xl bg-slate-100/80 border border-slate-200/70 p-3.5 min-h-[220px]"
                        >
                            <StatusHeader status={status} count={columnTasks.length} />
                            <div className="space-y-3 mt-3">
                                {columnTasks.map((task) => (
                                    <TaskCard
                                        key={task.id}
                                        task={task}
                                        handler={() => {
                                            console.log(task.id)
                                            handleClickOnTaskCard(task.id)
                                        }}
                                    />
                                ))}
                                {columnTasks.length === 0 && (
                                    <p className="py-8 text-center text-xs text-slate-400">
                                        No tasks in this column
                                    </p>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>
        </PageContainer>
    )
}

export default TaskDashboard
