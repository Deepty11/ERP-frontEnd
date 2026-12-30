import React from 'react'

const PageContainer = ({ children, className = '' }) => {
    return (
        <section className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-6 ${className}`}>
            {children}
        </section>
    )
}

export default PageContainer
