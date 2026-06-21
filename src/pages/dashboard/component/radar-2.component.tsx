import { Dropdown } from 'loglines-component'
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'

const data = [
    { name: 'Fire Safety', value: 400, colors: '#4B4A95' },
    { name: 'Other', value: 300, colors: '#496E95' },
    { name: 'Working', value: 300, colors: '#4A8495' },
    { name: 'Life Saving', value: 200, colors: '#51B6D3' },
    { name: 'Structural', value: 278, colors: '#5AC6AE' },
    { name: 'ISM', value: 189, colors: '#53C25A' },
]

const LegendBox = () => {
    return (
        <div
            className="flex flex-col gap-3 h-full p-2 text-size-S overflow-auto"
            style={{
                backgroundColor: '#F7F3EF',
                borderRadius: '4px',
            }}
        >
            {data.map((d, i) => (
                <div key={'index-' + i} className="flex gap-[10px]">
                    <div
                        style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '4px',
                            backgroundColor: d.colors,
                            boxShadow: '0 0 2px rgba(0,0,0,0.1)',
                            overflow: 'auto',
                        }}
                        className=""
                    ></div>
                    <span>{d.name}</span>
                </div>
            ))}
        </div>
    )
}

const Radar2 = () => {
    return (
        <div className="flex flex-col h-full gap-1">
            <div className="flex gap-[10px] w-full px-5 py-5 border-b">
                <Dropdown
                    parentDivClassname="flex-grow"
                    placeholder="Average Vessel Score"
                    className="3k:text-[16px] text-[12px]"
                    heightInput={window.innerWidth! >= 2880 ? 50 : 40}
                />
            </div>

            <div className="flex-grow flex h-full mr-4">
                <div className="flex gap-[10px] h-full w-full">
                    <div className="h-full flex-1">
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={data}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={2}
                                    dataKey="value"
                                >
                                    {data.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={entry.colors}
                                        />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="py-3">
                        <LegendBox />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Radar2
