import React from 'react'
import { FaSearch } from 'react-icons/fa'

const Searchbar = ({ searchQuery, handleChange, placeholder = 'Search...' }) => {
    return (
        <div className="relative w-full sm:w-80">
            <FaSearch
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"
                aria-hidden="true"
            />
            <input
                type="text"
                placeholder={placeholder}
                value={searchQuery}
                onChange={handleChange}
                className="ui-input pl-9"
            />
        </div>
    )
}

export default Searchbar
