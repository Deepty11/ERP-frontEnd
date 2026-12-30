import React, { useEffect, useState } from 'react'
import { FaCamera } from 'react-icons/fa'

const ProfileHeaderComponent = ({ userDetails, handleAction }) => {
    const [profilePicture, setProfilePicture] = useState(null)

    useEffect(() => {
        if (userDetails?.fileEntityDto?.data != null) {
            setProfilePicture(`data:image/jpeg;base64,${userDetails?.fileEntityDto?.data}`)
        } else {
            setProfilePicture(null)
        }
    }, [userDetails])

    const fullName = `${userDetails?.firstName ?? ''} ${userDetails?.lastName ?? ''}`.trim() || 'User'
    const initials = fullName
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()

    return (
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5 text-center sm:text-left">
            <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0">
                {profilePicture ? (
                    <img
                        className="h-full w-full rounded-full object-cover ring-4 ring-indigo-50 border border-slate-200"
                        src={profilePicture}
                        alt={fullName}
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-indigo-100 text-indigo-700 text-2xl sm:text-3xl font-bold ring-4 ring-indigo-50 border border-indigo-200">
                        {initials}
                    </div>
                )}

                <button
                    type="button"
                    onClick={handleAction}
                    className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-white shadow-md ring-2 ring-white hover:bg-indigo-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    aria-label="Change profile picture"
                >
                    <FaCamera size={14} />
                </button>
            </div>

            <div className="min-w-0">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 truncate">
                    {fullName}
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-500 truncate">
                    {userDetails?.jobProfileDto?.designationDto?.title ?? 'Employee'}
                </p>
                {userDetails?.username && (
                    <p className="mt-0.5 text-xs text-slate-400">@{userDetails.username}</p>
                )}
            </div>
        </div>
    )
}

export default ProfileHeaderComponent
