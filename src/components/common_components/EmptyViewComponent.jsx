import React from 'react'
import { FaInbox } from 'react-icons/fa'
import { Card } from '../ui/Card'

const EmptyViewComponent = ({ message = 'No data available', description }) => {
    return (
        <Card className="px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <FaInbox size={20} />
            </div>
            <h2 className="mt-4 text-base font-semibold text-slate-800">{message}</h2>
            {description && (
                <p className="mt-1 text-sm text-slate-500">{description}</p>
            )}
        </Card>
    )
}

export default EmptyViewComponent
