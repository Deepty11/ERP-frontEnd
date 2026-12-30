import React from 'react'
import { NavLink } from 'react-router-dom'

const ListOption = ({ url, icon, title, onClick }) => {
    return (
        <li>
            <NavLink
                to={url}
                onClick={onClick}
                className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                        isActive
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`
                }
            >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center text-current opacity-85 group-hover:opacity-100">
                    {icon}
                </span>
                <span className="truncate">{title}</span>
            </NavLink>
        </li>
    )
}

export default ListOption
