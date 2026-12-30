import React, { useState, useEffect } from 'react'
import designationService from '../services/DesignationService'
import SpinnerComponent from '../components/common_components/SpinnerComponent'
import EmptyViewComponent from '../components/common_components/EmptyViewComponent'
import { useNavigate } from 'react-router'
import { useHerobar } from '../components/HerobarProvider.jsx'
import { Button, Card, CardBody, DataTable, PageContainer } from '../components/ui'
import CardHeaderComponent from '../components/card/CardHeaderComponent'

const DesignationList = () => {
    const [designations, setDesignations] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const navigate = useNavigate()

    const { updateHerobar } = useHerobar()

    useEffect(() => {
        updateHerobar('Designations')
        if (designations.length != 0) {
            return
        }

        getAllDesignations()

        return () => updateHerobar('', '', null)
    }, [designations])

    const getAllDesignations = () => {
        designationService.getAllDesignations(
            (designations) => {
                console.log(designations)
                setDesignations(designations)
                setLoading(false)
            },
            (error) => {
                setError(error)
                setLoading(false)
            }
        )
    }

    const columns = [
        {
            key: 'index',
            header: '#',
            cellClassName: 'w-16 font-medium text-slate-500',
            render: (_, index) => index + 1,
        },
        {
            key: 'title',
            header: 'Title',
            cellClassName: 'font-medium text-slate-900',
        },
        {
            key: 'actions',
            header: 'Action',
            align: 'right',
            cellClassName: 'w-32',
            render: (row) => (
                <div className="flex justify-end">
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => navigate('/designation-details?id=' + row.id)}
                    >
                        View
                    </Button>
                </div>
            ),
        },
    ]

    if (loading) {
        return <SpinnerComponent />
    }

    return (
        <PageContainer>
            {designations.length === 0 ? (
                <EmptyViewComponent message="No Data found" />
            ) : (
                <Card>
                    <CardHeaderComponent
                        title="All Designations"
                        subtitle={`${designations.length} designation${designations.length === 1 ? '' : 's'}`}
                    />
                    <CardBody flush>
                        <DataTable
                            columns={columns}
                            rows={designations}
                            renderMobileCard={(row, index) => (
                                <div className="flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-xs text-slate-400">#{index + 1}</p>
                                        <p className="text-sm font-semibold text-slate-900 truncate">
                                            {row.title}
                                        </p>
                                    </div>
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => navigate('/designation-details?id=' + row.id)}
                                    >
                                        View
                                    </Button>
                                </div>
                            )}
                        />
                    </CardBody>
                </Card>
            )}
        </PageContainer>
    )
}

export default DesignationList
