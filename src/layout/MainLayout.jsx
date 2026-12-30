import React, { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/nav/Navbar'
import Asidebar from '../components/aside/Asidebar'
import Herobar from '../components/common_components/Herobar'

const MainLayout = () => {
    const [expandSidebar, setExpandSidebar] = useState(false)
    const [loggedInUser, setLoggedInUser] = useState(null)
    const location = useLocation()

    useEffect(() => {
        const data = localStorage.getItem('loggedInUser')
        const user = JSON.parse(data)

        if (user) {
            setLoggedInUser(user)
        }
    }, [])

    // Auto-close mobile drawer when navigating to a new route
    useEffect(() => {
        setExpandSidebar(false)
    }, [location.pathname, location.search])

    const toggleSidebar = () => {
        setExpandSidebar((prev) => !prev)
    }

    const closeSidebar = () => {
        setExpandSidebar(false)
    }

    return (
        <div className="min-h-screen bg-slate-50 flex">
            <Asidebar
                expandSidebar={expandSidebar}
                loggedInUser={loggedInUser}
                onClose={closeSidebar}
            />

            {expandSidebar && (
                <div
                    className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-[1px] lg:hidden"
                    onClick={closeSidebar}
                    aria-hidden="true"
                />
            )}

            <div className="flex-1 flex flex-col min-w-0 lg:pl-64 transition-all duration-200">
                <Navbar
                    toggleSidebar={toggleSidebar}
                    isSidebarExpanded={expandSidebar}
                    loggedInUser={loggedInUser}
                />
                <Herobar />
                <main className="flex-1 min-w-0">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default MainLayout
