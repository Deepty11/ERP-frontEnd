import React from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../AuthProvider'
import { useNavigate } from 'react-router'

const NavbarMenu = ({ items, displayNavbarMenu, loggedInUser, callback }) => {
    const { logout } = useAuth()
    const navigate = useNavigate()

    const handleAction = (e) => {
        callback()
        switch (e.currentTarget.name) {
            case 'Logout':
                logout()
                navigate('/login')
                break
            case 'Profile': {
                const userId = loggedInUser?.id
                navigate('/profile?id=' + userId)
                break
            }
            default:
                break
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={displayNavbarMenu ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="lg:hidden absolute top-16 inset-x-0 bg-white border-b border-slate-200 shadow-lg py-2 px-3 z-30"
            id="navbar-menu"
        >
            <div className="space-y-1">
                {items.map((item, index) => (
                    <button
                        key={index}
                        type="button"
                        className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-indigo-600 flex items-center gap-3 transition-colors"
                        name={item.label}
                        onClick={handleAction}
                    >
                        <span className="text-slate-400">{React.cloneElement(item.icon)}</span>
                        <span>{item.label}</span>
                    </button>
                ))}
            </div>
        </motion.div>
    )
}

export default NavbarMenu
