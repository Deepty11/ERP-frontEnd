import React from 'react'
import { useHerobar } from '../HerobarProvider'
import Button from '../ui/Button'

const Herobar = () => {
    const { title, buttonTitle, buttonAction } = useHerobar()

    if (!title) return null

    return (
        <header className="bg-white border-b border-slate-200/80">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 truncate">
                    {title}
                </h1>
                {buttonTitle && (
                    <Button
                        variant="primary"
                        size="md"
                        onClick={buttonAction}
                        className="self-start sm:self-auto"
                    >
                        {buttonTitle}
                    </Button>
                )}
            </div>
        </header>
    )
}

export default Herobar
