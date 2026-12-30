import React from 'react'
import TextField from '../form_components/TextField'
import DateComponent from '../form_components/DateComponent'
import DropdownComponent from '../form_components/DropdownComponent'
import { genders, religions } from '../../data/UserData'
import { DetailItem } from '../ui'

const GeneralInfo = ({ userDetails, handleChange }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <TextField
                title="First Name"
                value={userDetails?.firstName ?? ''}
                name="firstName"
                onChange={handleChange}
            />
            <TextField
                title="Last Name"
                value={userDetails?.lastName ?? ''}
                name="lastName"
                onChange={handleChange}
            />
            <div className="flex items-center rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5">
                <DetailItem label="Username" value={userDetails?.username ?? 'N/A'} />
            </div>
            <DateComponent
                title="Date of Birth"
                value={userDetails?.birthDate ?? ''}
                name="birthDate"
                onChange={handleChange}
            />
            <DropdownComponent
                title="Gender"
                options={genders}
                name="gender"
                value={userDetails?.gender ?? ''}
                optionLabel="label"
                onChange={handleChange}
            />
            <DropdownComponent
                title="Religion"
                options={religions}
                name="religion"
                value={userDetails?.religion ?? ''}
                optionLabel="label"
                onChange={handleChange}
            />
        </div>
    )
}

export default GeneralInfo
