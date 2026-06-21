import logo from 'assets/img/icons/yansen-full-logo.svg'
import { useResponsiveFontSize } from 'components/charts/useResponsiveFontSize'
import { Button } from 'loglines-component'
import { DatePicker } from 'loglines-component'
import { Dropdown } from 'loglines-component'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Cell,
} from 'recharts'

export default function WIP() {
    return <Dashboard />
}

export function Dashboard() {
    return (
        <div className="w-full content-full-height pt-0 bg-white flex flex-col">
            {/* Filter */}
            <Filter />

            {/* Component Dashboard */}
            <div className="flex-grow">
                <DashboardChart />
            </div>
        </div>
    )
}

const Filter = () => {
    return (
        <div
            className="w-full
    grid lg:grid-cols-[auto_1fr_1fr_1fr_1fr_1fr] md:grid-cols-[auto_1fr_1fr] sm:grid-cols-[auto_1fr_1fr]  
    gap-5 border-b "
            border-b
        >
            <div>
                <Button
                    className="w-full"
                    onClick={() => {}}
                    variant="yansen-secondary"
                    label="Show Filter"
                    icon="ri-filter-2-line text-size-XL 3k:text-size-3K"
                />
            </div>
            <div>
                <DatePicker
                    isRange={false}
                    disableDays="future"
                    onClear={() => {}}
                    label="Start Month"
                />
            </div>
            <div>
                <DatePicker
                    isRange={false}
                    disableDays="future"
                    onClear={() => {}}
                    label="End Month"
                />
            </div>
        </div>
    )
}

const DashboardChart = () => {
    const fontSize = useResponsiveFontSize({
        breakpoints: [1280, 1920, 2880],
        sizes: [12, 12, 12, 16],
    })
    const data = [
        { name: 'PTD', value: 500, fill: '#00264d' },
        { name: 'LTI', value: 420, fill: '#003366' },
        { name: 'RWC', value: 360, fill: '#2a65ad' },
        { name: 'MTC', value: 230, fill: '#72aadd' },
        { name: 'FAC', value: 400, fill: '#b5daff' },
    ]

    return (
        <div className="w-full h-full divide-x flex sm:flex-wrap">
            <div className="flex-grow sm:w-[100vw] flex flex-col divide-y">
                <div className="flex-1  flex sm:flex-wrap divide-x  ">
                    <div className="flex-1 sm:w-[100vw] flex flex-col gap-5  ">
                        <div className="flex gap-[10px] w-full px-5 pt-5">
                            <Dropdown
                                parentDivClassname="flex-grow"
                                placeholder="Safety Reasons Amount"
                                className="3k:text-[18px] text-[14px] font-light"
                                heightInput={
                                    window.innerWidth! >= 2880 ? 50 : 40
                                }
                            />
                            <Button
                                onClick={() => {}}
                                icon="ri-bar-chart-box-line text-size-XL 3k:text-size-3K"
                                className="w-[44px]"
                                variant="yansen-secondary"
                            />
                        </div>

                        <ResponsiveContainer className="px-5 pl-0">
                            <BarChart
                                data={data}
                                margin={{ top: 0, bottom: 0 }}
                            >
                                <XAxis
                                    dataKey="name"
                                    tick={{ fill: '#1c2c45', fontSize }}
                                />
                                <YAxis tick={{ fill: '#9aaac0', fontSize }} />
                                <Tooltip />
                                <Bar
                                    dataKey="value"
                                    barSize={40}
                                    radius={[4, 4, 0, 0]}
                                    isAnimationActive={false}
                                >
                                    {data.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={entry?.fill}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex-1">b</div>
                    <div className="flex-1">c</div>
                </div>
                <div className="flex-1 divide-x flex sm:flex-wrap">
                    <div className="flex-1">a</div>
                    <div className="flex-1">b</div>
                    <div className="flex-1">c</div>
                </div>
            </div>

            <div className="w-[300px] sm:w-auto flex-1">y</div>
        </div>
    )
}

export function DashboardOLD() {
    return (
        <div className="w-full h-[90vh] bg-white flex justify-center items-center">
            <img
                src={logo}
                alt="Description"
                className="h-auto w-[400px] sm:w-[70%]"
            />
        </div>
    )
}
