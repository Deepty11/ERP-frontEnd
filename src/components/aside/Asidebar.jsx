import React from 'react'
import {
    FaCalendarAlt,
    FaCalendarPlus,
    FaIdBadge,
    FaLayerGroup,
    FaPlusSquare,
    FaTimes,
    FaUserPlus,
    FaUsers,
} from 'react-icons/fa'
import { MdDashboard, MdOutlineSpaceDashboard } from 'react-icons/md'
import ListOption from './ListOption'

const SidebarGroup = ({ label, children }) => (
    <div className="mb-5">
        <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {label}
        </p>
        <ul className="space-y-1">{children}</ul>
    </div>
)

const Asidebar = ({ expandSidebar, loggedInUser, onClose }) => {
    const isAdmin = loggedInUser?.role == 'ADMIN'

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white flex flex-col transform transition-transform duration-200 ease-in-out lg:translate-x-0 ${
                expandSidebar ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
            }`}
            aria-label="Sidebar navigation"
        >
            <div className="flex h-16 shrink-0 items-center justify-between px-4 border-b border-slate-800">
                <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
                        <FaLayerGroup size={16} />
                    </span>
                    <div className="leading-tight min-w-0">
                        <span className="block text-sm font-bold tracking-tight text-white truncate">
                            ERP <span className="text-indigo-400">Portal</span>
                        </span>
                        <span className="block text-[11px] text-slate-400 truncate">
                            Workspace
                        </span>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                    aria-label="Close sidebar"
                >
                    <FaTimes size={16} />
                </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4">
                <SidebarGroup label="Overview">
                    <ListOption
                        url="/dashboard"
                        icon={<MdOutlineSpaceDashboard size={18} />}
                        title="Dashboard"
                    />
                </SidebarGroup>

                <SidebarGroup label="Work">
                    <ListOption
                        url="/task-dashboard"
                        icon={<MdDashboard size={17} />}
                        title="Task Board"
                    />
                    <ListOption
                        url="/add-task"
                        icon={<FaPlusSquare size={15} />}
                        title="Add Task"
                    />
                </SidebarGroup>

                <SidebarGroup label="Leave">
                    <ListOption
                        url="/leave/create-application"
                        icon={<FaCalendarPlus size={15} />}
                        title="Apply for Leave"
                    />
                    {isAdmin && (
                        <ListOption
                            url="/leave/applications"
                            icon={<FaCalendarAlt size={15} />}
                            title="Leave Applications"
                        />
                    )}
                    <ListOption
                        url={`/leave/applications?userId=${loggedInUser?.id}`}
                        icon={<FaCalendarAlt size={15} />}
                        title="My Leave Info"
                    />
                </SidebarGroup>

                <SidebarGroup label="Organization">
                    {isAdmin && (
                        <ListOption
                            url="/users"
                            icon={<FaUsers size={15} />}
                            title="Users"
                        />
                    )}
                    {isAdmin && (
                        <ListOption
                            url="/add-user"
                            icon={<FaUserPlus size={15} />}
                            title="Add User"
                        />
                    )}
                    <ListOption
                        url="/designations"
                        icon={<FaIdBadge size={15} />}
                        title="Designations"
                    />
                    {isAdmin && (
                        <ListOption
                            url="/add-designation"
                            icon={<FaPlusSquare size={15} />}
                            title="Add Designation"
                        />
                    )}
                </SidebarGroup>
            </nav>

            {loggedInUser && (
                <div className="shrink-0 border-t border-slate-800 p-4">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase">
                            {(loggedInUser?.username ?? 'U').slice(0, 2)}
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-semibold text-white truncate">
                                {loggedInUser?.username}
                            </p>
                            <p className="text-[11px] text-slate-400 truncate">
                                {loggedInUser?.role ?? 'Member'}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </aside>
    )
}

export default Asidebar
