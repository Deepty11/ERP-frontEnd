import React from 'react'
import { CardHeader } from '../ui/Card'

const CardHeaderComponent = ({ title, subtitle, leftIcon, rightIcon, onClickRightIcon }) => {
    const rightAction = rightIcon ? (
        <button
            type="button"
            onClick={onClickRightIcon}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            aria-label="Action"
        >
            {rightIcon}
        </button>
    ) : null

    return (
        <CardHeader
            title={title}
            subtitle={subtitle}
            icon={leftIcon}
            action={rightAction}
        />
    )
}

export default CardHeaderComponent
