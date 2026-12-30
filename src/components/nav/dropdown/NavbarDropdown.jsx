import React, { useState } from 'react'
import NavbarDropdownBtn from './NavbarDropdownBtn'
import DropdownMenu from './DropdownMenu'

const NavbarDropdown = ({
    items,
    btnName,
    hasLastDivider,
    hasUserAvatar,
    isUserName,
    handleAction,
}) => {
    const [open, setOpen] = useState(false)

    return (
        <div className="relative">
            <NavbarDropdownBtn
                btnName={btnName}
                onClickFunction={() => setOpen((prev) => !prev)}
                hasUserAvatar={hasUserAvatar}
                isUserName={isUserName}
            />

            {open && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setOpen(false)}
                        aria-hidden="true"
                    />
                    <DropdownMenu
                        isOpen={open}
                        menuItems={items}
                        handleAction={(e) => {
                            setOpen(false)
                            handleAction(e)
                        }}
                        hasLastDivider={hasLastDivider}
                    />
                </>
            )}
        </div>
    )
}

export default NavbarDropdown
