import React, { useEffect } from 'react'
import { FaChartLine, FaUsers } from 'react-icons/fa'
import { FaCartShopping, FaArrowTrendUp } from 'react-icons/fa6'
import { MdOutlineRefresh } from 'react-icons/md'
import CardContent from '../components/card/CardContent'
import CustomLineChart from '../components/chart/CustomLineChart'
import CardHeaderComponent from '../components/card/CardHeaderComponent'
import { useHerobar } from '../components/HerobarProvider.jsx'
import { Card, CardBody, PageContainer } from '../components/ui'

const Dashboard = () => {
    const cardItems = [
        {
            icon: <FaUsers />,
            label: 'Clients',
            value: '512',
            iconColor: 'text-emerald-600',
            iconBg: 'bg-emerald-50',
        },
        {
            icon: <FaCartShopping />,
            label: 'Sales',
            value: '$770',
            iconColor: 'text-indigo-600',
            iconBg: 'bg-indigo-50',
        },
        {
            icon: <FaArrowTrendUp />,
            label: 'Performance',
            value: '256%',
            iconColor: 'text-amber-600',
            iconBg: 'bg-amber-50',
        },
    ]

    const { updateHerobar } = useHerobar()

    useEffect(() => {
        updateHerobar('Dashboard')

        return () => updateHerobar('', '', null)
    }, [])

    return (
        <PageContainer>
            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {cardItems.map((item, index) => (
                    <CardContent
                        key={index}
                        label={item.label}
                        value={item.value}
                        icon={item.icon}
                        iconColor={item.iconColor}
                        iconBg={item.iconBg}
                    />
                ))}
            </div>

            <Card>
                <CardHeaderComponent
                    title="Performance"
                    subtitle="Monthly sales & profits overview"
                    leftIcon={<FaChartLine size={15} />}
                    rightIcon={<MdOutlineRefresh size={18} />}
                />
                <CardBody>
                    <div className="w-full h-[320px]">
                        <CustomLineChart />
                    </div>
                </CardBody>
            </Card>
        </PageContainer>
    )
}

export default Dashboard
