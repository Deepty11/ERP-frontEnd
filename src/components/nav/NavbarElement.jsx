import React from 'react'

const NavbarElement = ({ icon, elementName, handler }) => {
    return (
        <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
            onClick={handler}
        >
            <span>{elementName}</span>
            <span className="flex items-center">{React.cloneElement(icon)}</span>
        </button>
    )
}

export default NavbarElement
