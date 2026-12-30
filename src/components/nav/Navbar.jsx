import React, { useState } from 'react'
import { FaBars, FaCog, FaEnvelope, FaSearch, FaSignOutAlt, FaUser } from 'react-icons/fa'
import { BiDotsVerticalRounded } from 'react-icons/bi'
import { FaTimes } from 'react-icons/fa'
import { useNavigate } from 'react-router'
import { useAuth } from '../AuthProvider'
import NavbarDropdown from './dropdown/NavbarDropdown'
import NavbarMenu from './NavbarMenu'
import NavbarElement from './NavbarElement'

function Navbar({ toggleSidebar, isSidebarExpanded, loggedInUser }) {
    const [displayNavbarMenu, setDisplayNavbarMenu] = useState(false)
    const { logout } = useAuth()
    const navigate = useNavigate()

    const userMenuItems = [
        { icon: <FaUser size={13} />, label: 'Profile' },
        { icon: <FaCog size={13} />, label: 'Settings' },
        { icon: <FaEnvelope size={13} />, label: 'Messages' },
    ]

    const navbarMenuItems = [
        ...userMenuItems,
        { icon: <FaSignOutAlt size={13} />, label: 'Logout' },
    ]

    const handleAction = (e) => {
        switch (e.target.name) {
            case 'Profile': {
                const userId = loggedInUser?.id
                navigate('/profile?id=' + userId)
                break
            }
            default:
                break
        }
    }

    const onClickNavBarMenuBtn = () => {
        setDisplayNavbarMenu((prev) => !prev)
    }

    return (
        <header
            id="navbar-main"
            className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-slate-200/80"
        >
            <div className="h-full w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                    <button
                        type="button"
                        onClick={toggleSidebar}
                        className="inline-flex lg:hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                        aria-label={isSidebarExpanded ? 'Close menu' : 'Open menu'}
                    >
                        <FaBars size={16} />
                    </button>

                    <div className="relative hidden sm:block w-full max-w-xs">
                        <FaSearch
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"
                            aria-hidden="true"
                        />
                        <input
                            placeholder="Search everywhere..."
                            className="block w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
                        />
                    </div>
                </div>

                <div className="hidden lg:flex items-center gap-2 shrink-0">
                    <div className="relative pr-2 border-r border-slate-200">
                        <NavbarDropdown
                            items={userMenuItems}
                            btnName={loggedInUser?.username}
                            hasUserAvatar={true}
                            isUserName={true}
                            hasLastDivider={true}
                            handleAction={handleAction}
                        />
                    </div>

                    <NavbarElement
                        icon={<FaSignOutAlt size={14} />}
                        elementName="Logout"
                        handler={() => {
                            logout()
                            navigate('/login')
                        }}
                    />
                </div>

                <button
                    type="button"
                    onClick={onClickNavBarMenuBtn}
                    className="inline-flex lg:hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                    aria-label="Account menu"
                >
                    {displayNavbarMenu ? <FaTimes size={16} /> : <BiDotsVerticalRounded size={20} />}
                </button>
            </div>

            {displayNavbarMenu && (
                <NavbarMenu
                    displayNavbarMenu={displayNavbarMenu}
                    items={navbarMenuItems}
                    loggedInUser={loggedInUser}
                    callback={() => setDisplayNavbarMenu(false)}
                />
            )}
        </header>
    )
}

export default Navbar
