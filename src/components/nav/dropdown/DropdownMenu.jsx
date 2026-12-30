import React from 'react'
import { motion } from 'framer-motion'

const DropdownMenu = ({ menuItems, isOpen, handleAction, hasLastDivider = false }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-48 rounded-xl bg-white border border-slate-200 shadow-lg py-1.5 z-20"
        >
            {menuItems.map((item, index) => (
                <React.Fragment key={index}>
                    <button
                        type="button"
                        name={item.label}
                        onClick={handleAction}
                        className="w-full px-3.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 hover:text-indigo-600 flex items-center gap-2.5 transition-colors"
                    >
                        <span className="text-slate-400 pointer-events-none">
                            {React.cloneElement(item.icon)}
                        </span>
                        <span className="pointer-events-none">{item.label}</span>
                    </button>

                    {hasLastDivider === true && index === menuItems.length - 2 && (
                        <hr className="my-1 border-slate-100" />
                    )}
                </React.Fragment>
            ))}
        </motion.div>
    )
}

export default DropdownMenu
