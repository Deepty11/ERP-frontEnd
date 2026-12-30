import React, { useEffect, useState } from 'react'
import { initialLeaveData } from '../data/LeaveApplicationData'
import { useHerobar } from '../components/HerobarProvider.jsx'
import { Card, CardBody, DataTable, PageContainer } from '../components/ui'
import CardHeaderComponent from '../components/card/CardHeaderComponent'

const MyLeaveInformation = () => {
    const [leaveInformation] = useState(initialLeaveData)
    const { updateHerobar } = useHerobar()

    useEffect(() => {
        updateHerobar('My Leave Information')

        return () => updateHerobar('', '', null)
    }, [])

    const columns = [
        { key: 'type', header: 'Leave Type', cellClassName: 'font-medium text-slate-900' },
        { key: 'total', header: 'Total Allowed Leave', align: 'right' },
        { key: 'taken', header: 'Taken', align: 'right' },
        { key: 'remaining', header: 'Due', align: 'right', cellClassName: 'font-semibold text-indigo-600' },
    ]

    return (
        <PageContainer>
            <Card>
                <CardHeaderComponent title="Leave Summary" />
                <CardBody flush>
                    <DataTable columns={columns} rows={leaveInformation} />
                </CardBody>
            </Card>
        </PageContainer>
    )
}

export default MyLeaveInformation
