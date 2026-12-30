import React, { useState } from 'react'

const HorizontalButtonGroup = ({ items, onClickHandler }) => {
    const [selectedId, setSelectedId] = useState(0)

    return (
        <div className="mt-6 border-b border-slate-200 overflow-x-auto">
            <nav className="flex gap-1 min-w-max -mb-px" aria-label="Tabs">
                {items.map((item) => (
                    <InfoButton
                        key={item.id}
                        selectedId={selectedId}
                        item={item}
                        handler={(e) => {
                            setSelectedId(item.id)
                            onClickHandler(e)
                        }}
                    />
                ))}
            </nav>
        </div>
    )
}

const InfoButton = ({ item, handler, selectedId }) => {
    const isActive = selectedId == item.id

    return (
        <button
            type="button"
            title={item.label}
            onClick={handler}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors duration-150 whitespace-nowrap focus:outline-none focus-visible:text-indigo-700 ${
                isActive
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
            }`}
        >
            {item.label}
        </button>
    )
}

export default HorizontalButtonGroup
