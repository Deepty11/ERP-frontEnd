import React, { useEffect, useState } from 'react'
import { priorities } from '../../data/TaskData'
import Badge from '../ui/Badge'

const TaskCard = ({ task, handler }) => {
    const [priorityColor, setPriorityColor] = useState(priorities[0].color)

    useEffect(() => {
        switch (task.priority) {
            case priorities[0].value:
                setPriorityColor(priorities[0].color)
                break
            case priorities[1].value:
                setPriorityColor(priorities[1].color)
                break
            case priorities[2].value:
                setPriorityColor(priorities[2].color)
                break
            default:
                break
        }
    }, [])

    return (
        <button
            type="button"
            onClick={handler}
            style={{ borderLeftColor: priorityColor }}
            className="w-full text-left rounded-xl bg-white border border-slate-200/80 border-l-4 p-4 shadow-sm hover:shadow-card-hover hover:border-indigo-200 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
            <p className="text-sm font-medium text-slate-800 line-clamp-2">
                {task?.title}
            </p>
            {(task?.priority || task?.dueDate) && (
                <div className="mt-3 flex items-center justify-between gap-2 flex-wrap">
                    {task?.priority && <Badge>{task.priority}</Badge>}
                    {task?.dueDate && (
                        <span className="text-[11px] font-medium text-slate-400">
                            Due {task.dueDate}
                        </span>
                    )}
                </div>
            )}
        </button>
    )
}

export default TaskCard
