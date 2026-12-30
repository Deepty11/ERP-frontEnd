import React from 'react'
import { BsChevronDown } from 'react-icons/bs'

const NavbarDropdownBtn = ({ btnName, onClickFunction, hasUserAvatar, isUserName }) => {
    const initials = (btnName ?? 'U').slice(0, 2).toUpperCase()

    return (
        <button
            type="button"
            className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            onClick={onClickFunction}
        >
            {hasUserAvatar && (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold">
                    {initials}
                </span>
            )}
            <span className={isUserName ? 'max-w-[140px] truncate' : ''}>
                {btnName}
            </span>
            <BsChevronDown className="text-slate-400 text-xs" />
        </button>
    )
}

export default NavbarDropdownBtn
