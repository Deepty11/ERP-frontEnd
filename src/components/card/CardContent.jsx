import React from 'react'
import StatCard from '../ui/StatCard'

const CardContent = ({ label, value, icon, iconColor = 'text-indigo-600', iconBg = 'bg-indigo-50', subtitle }) => {
    return (
        <StatCard
            label={label}
            value={value}
            icon={icon ? React.cloneElement(icon, { size: 22 }) : null}
            iconColor={iconColor}
            iconBg={iconBg}
            subtitle={subtitle}
        />
    )
}

export default CardContent
