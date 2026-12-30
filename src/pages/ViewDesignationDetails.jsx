import React, { useEffect, useState } from 'react'
import { FaIdBadge } from 'react-icons/fa'
import { initialDesignation } from '../data/DesignationData'
import { useNavigate, useSearchParams } from 'react-router-dom'
import DesignationService from '../services/DesignationService'
import { useHerobar } from '../components/HerobarProvider.jsx'
import { Card, CardBody, DetailGrid, DetailItem, PageContainer } from '../components/ui'
import CardHeaderComponent from '../components/card/CardHeaderComponent'
import SpinnerComponent from '../components/common_components/SpinnerComponent'

const ViewDesignationDetails = () => {
    const [searchParams] = useSearchParams()
    const designationId = searchParams.get('id')
    const [designationDetails, setDesignationDetails] = useState(initialDesignation)
    const [loading, setLoading] = useState(true)

    const { updateHerobar } = useHerobar()
    const navigate = useNavigate()

    useEffect(() => {
        updateHerobar('Designation Details', 'Edit', () => navigate('/edit-designation?id=' + designationId))
        getDesignationDetails()

        return () => updateHerobar('', '', null)
    }, [])

    const getDesignationDetails = async () => {
        try {
            const designationDetails = await DesignationService.getDesignationDetailsById(designationId)
            setDesignationDetails(designationDetails)
            setLoading(false)
        } catch (error) {
            console.log(error)
            setLoading(false)
        }
    }

    if (loading) {
        return <SpinnerComponent />
    }

    return (
        <PageContainer>
            <Card>
                <CardHeaderComponent
                    title="Designation Overview"
                    leftIcon={<FaIdBadge size={14} />}
                />
                <CardBody className="space-y-6">
                    <DetailGrid>
                        <DetailItem label="Id" value={designationId ?? 'N/A'} />
                        <DetailItem label="Title" value={designationDetails?.title ?? 'N/A'} />
                        <DetailItem
                            label="Description"
                            value={designationDetails?.description ?? 'N/A'}
                            className="sm:col-span-2"
                        />
                    </DetailGrid>

                    <hr className="ui-divider" />

                    <div>
                        <h4 className="text-sm font-semibold text-slate-800 mb-4">Salary Range</h4>
                        <DetailGrid>
                            <DetailItem
                                label="Min Salary"
                                value={`BDT ${designationDetails?.salaryRangeDto?.min ?? 0}`}
                            />
                            <DetailItem
                                label="Max Salary"
                                value={`BDT ${designationDetails?.salaryRangeDto?.max ?? 0}`}
                            />
                        </DetailGrid>
                    </div>
                </CardBody>
            </Card>
        </PageContainer>
    )
}

export default ViewDesignationDetails
