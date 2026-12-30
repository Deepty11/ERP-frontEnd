import React from 'react'
import dateUtils from '../../utils/DateUtils'
import { Badge, DataTable } from '../ui'

const Leave = ({ userDetails }) => {
    const columns = [
        { key: 'index', header: 'No.', cellClassName: 'w-14 text-slate-500', render: (_, i) => i + 1 },
        { key: 'created', header: 'Created On' },
        { key: 'leaveType', header: 'Leave Type', render: (row) => <Badge tone="brand">{row.leaveType}</Badge> },
        {
            key: 'date',
            header: 'Date',
            align: 'right',
            render: (row) => (
                <span className="whitespace-nowrap">
                    {row.fromDate} - {row.toDate}
                </span>
            ),
        },
        {
            key: 'days',
            header: 'Days',
            align: 'right',
            render: (row) => dateUtils.getDifference(row.fromDate, row.toDate),
        },
        {
            key: 'status',
            header: 'Status',
            align: 'right',
            render: (row) => <Badge dot>{row.status}</Badge>,
        },
    ]

    return (
        <DataTable
            columns={columns}
            rows={userDetails?.leaveApplicationDtos ?? []}
        />
    )
}

export default Leave
