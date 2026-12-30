import {
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'

const CustomLineChart = () => {
    const data = [
        { name: 'January', sales: 33, profits: 24 },
        { name: 'February', sales: 53, profits: 40 },
        { name: 'March', sales: 85, profits: 33 },
        { name: 'April', sales: 41, profits: 66 },
        { name: 'May', sales: 44, profits: 20 },
        { name: 'June', sales: 65, profits: 100 },
        { name: 'July', sales: 44, profits: 120 },
        { name: 'August', sales: 65, profits: 43 },
        { name: 'September', sales: 23, profits: 100 },
        { name: 'October', sales: 10, profits: 55 },
        { name: 'November', sales: 3, profits: 77 },
        { name: 'December', sales: 199, profits: 45 },
    ]

    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                    dataKey="name"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#e2e8f0' }}
                    tickLine={false}
                    tickFormatter={(v) => v.slice(0, 3)}
                />
                <YAxis
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                />
                <Tooltip
                    contentStyle={{
                        backgroundColor: '#ffffff',
                        borderColor: '#e2e8f0',
                        borderRadius: '0.75rem',
                        boxShadow: '0 10px 25px -5px rgb(15 23 42 / 0.1)',
                        fontSize: '12px',
                    }}
                />
                <Legend
                    wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }}
                    iconType="circle"
                />
                <Line
                    type="monotone"
                    dataKey="sales"
                    name="Sales"
                    stroke="#4f46e5"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: '#4f46e5' }}
                    activeDot={{ r: 5 }}
                />
                <Line
                    type="monotone"
                    dataKey="profits"
                    name="Profits"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: '#10b981' }}
                    activeDot={{ r: 5 }}
                />
            </LineChart>
        </ResponsiveContainer>
    )
}

export default CustomLineChart
