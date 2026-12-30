import React, { useEffect, useState } from 'react'
import leaveApplicationService from '../services/LeaveApplicationService'
import SpinnerComponent from '../components/common_components/SpinnerComponent'
import dateUtils from '../utils/DateUtils'
import EmptyViewComponent from '../components/common_components/EmptyViewComponent'
import { ApproveButton, DeclineButton, DeleteButton } from '../components/button_components/ButtonComponents'
import { initialLeaveOverview } from '../data/LeaveApplicationData'
import CardHeaderComponent from '../components/card/CardHeaderComponent'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useHerobar } from '../components/HerobarProvider.jsx'
import { Badge, Card, CardBody, DataTable, PageContainer } from '../components/ui'

const LeaveApplications = () => {
    const [searchParams] = useSearchParams()
    const userId = searchParams.get('userId')

    const [applications, setApplications] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [leaveInformation, setLeaveInformation] = useState(initialLeaveOverview)

    const { updateHerobar } = useHerobar()

    useEffect(() => {
        updateHerobar('Leave Applications')

        if (userId) {
            fetchIndividualLeaveInfo(userId)
        } else {
            fetchLeaveApplications()
        }

        return () => updateHerobar('', '', null)
    }, [])

    const fetchLeaveApplications = async () => {
        const leaves = await leaveApplicationService.getAllApplications()
        setApplications(leaves)
        setIsLoading(false)
    }

    const fetchIndividualLeaveInfo = async (userId) => {
        try {
            const overView = await leaveApplicationService.getLeaveOverview(userId)
            setLeaveInformation(overView)
            console.log(overView)

            const leaves = await leaveApplicationService.getAllApplicationsByUserId(userId)
            setApplications(leaves)
            setIsLoading(false)
        } catch (error) {
            throw new Error(error)
        }
    }

    const handleAction = async (e) => {
        const actionName = e.target.name

        const res = await leaveApplicationService.leaveApplicationAction(e.target.value, actionName)
        console.log(res)

        toast.success(`Status is updated for application Id ${e.target.value}`)
        fetchLeaveApplications()
    }

    if (isLoading) {
        return <SpinnerComponent />
    }

    const overviewRows = [
        {
            id: 'casual',
            type: 'Annual Casual Leave',
            total: leaveInformation.totalCasualLeave,
            taken: leaveInformation.numberOfCasualLeavesTaken,
            due: leaveInformation.remainingCasualLeaves,
        },
        {
            id: 'sick',
            type: 'Sick Leave',
            total: leaveInformation.totalSickLeave,
            taken: leaveInformation.numberOfSickLeavesTaken,
            due: leaveInformation.remainingSickLeaves,
        },
    ]

    const overviewColumns = [
        { key: 'type', header: 'Leave Type', cellClassName: 'font-medium text-slate-900' },
        { key: 'total', header: 'Total Allowed', align: 'right' },
        { key: 'taken', header: 'Taken', align: 'right' },
        { key: 'due', header: 'Due', align: 'right', cellClassName: 'font-semibold text-indigo-600' },
    ]

    const actionButtons = (row) => {
        if (row.status == 'Pending') {
            return (
                <div className="flex items-center gap-2 flex-wrap">
                    <ApproveButton title="Approve" value={row.id} action={handleAction} />
                    <DeclineButton title="Decline" value={row.id} action={handleAction} />
                </div>
            )
        } else if (row.status != 'Deleted') {
            return (
                <div className="flex items-center gap-2 flex-wrap">
                    <DeleteButton title="Delete" value={row.id} action={handleAction} />
                </div>
            )
        }
        return null
    }

    const applicationColumns = [
        { key: 'id', header: 'ID', cellClassName: 'w-16 font-medium text-slate-500' },
        {
            key: 'employee',
            header: 'Employee Name',
            cellClassName: 'font-medium text-slate-900',
            render: (row) => `${row.userDto.firstName} ${row.userDto.lastName}`,
        },
        {
            key: 'leaveType',
            header: 'Leave Type',
            render: (row) => <Badge tone="brand">{row.leaveType}</Badge>,
        },
        {
            key: 'date',
            header: 'Date Range',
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
        ...(userId == null
            ? [
                  {
                      key: 'action',
                      header: 'Action',
                      align: 'right',
                      render: (row) => (
                          <div className="flex justify-end">{actionButtons(row)}</div>
                      ),
                  },
              ]
            : []),
    ]

    return (
        <PageContainer>
            {userId && (
                <Card>
                    <CardHeaderComponent title="Leave Balance Overview" />
                    <CardBody flush>
                        <DataTable columns={overviewColumns} rows={overviewRows} />
                    </CardBody>
                </Card>
            )}

            {applications.length === 0 ? (
                <EmptyViewComponent message="No application available" />
            ) : (
                <Card>
                    <CardHeaderComponent
                        title="Leave Applications"
                        subtitle={`${applications.length} record${applications.length === 1 ? '' : 's'}`}
                    />
                    <CardBody flush>
                        <DataTable
                            columns={applicationColumns}
                            rows={applications}
                            renderMobileCard={(row) => (
                                <div className="space-y-3">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-slate-900 truncate">
                                                {row.userDto.firstName} {row.userDto.lastName}
                                            </p>
                                            <p className="text-xs text-slate-500 mt-0.5">
                                                {row.leaveType} · {dateUtils.getDifference(row.fromDate, row.toDate)} day(s)
                                            </p>
                                        </div>
                                        <Badge dot>{row.status}</Badge>
                                    </div>
                                    <p className="text-xs text-slate-500">
                                        {row.fromDate} - {row.toDate}
                                    </p>
                                    {userId == null && (
                                        <div className="pt-2 border-t border-slate-100">
                                            {actionButtons(row)}
                                        </div>
                                    )}
                                </div>
                            )}
                        />
                    </CardBody>
                </Card>
            )}
        </PageContainer>
    )
}

export default LeaveApplications
