import { Dropdown } from 'loglines-component'
import { PolarGrid, Radar, RadarChart, ResponsiveContainer } from 'recharts'

const colorMap = {
    MaunaLoa: '#5C50A0',
    MaunaKea: '#44ACC6',
    Snowdon: '#8BBF4D',
    Odel: '#F0D26D',
    JebelJais: '#D3764D',
}

const pallete = [
    {
        name: 'yansen Mauna Loa',
        dataKey: 'MaunaLoa',
        color: colorMap.MaunaLoa,
    },
    {
        name: 'yansen Mauna Kea',
        dataKey: 'MaunaKea',
        color: colorMap.MaunaKea,
    },
    { name: 'yansen Snowdon', dataKey: 'Snowdon', color: colorMap.Snowdon },
    { name: 'yansen Odel', dataKey: 'Odel', color: colorMap.Odel },
    {
        name: 'yansen Jebel Jais',
        dataKey: 'JebelJais',
        color: colorMap.JebelJais,
    },
]

const LegendBox = () => {
    return (
        <div
            className="flex flex-col gap-3 h-full p-2 text-size-S"
            style={{
                backgroundColor: '#F7F3EF',
                borderRadius: '4px',
            }}
        >
            {pallete.map((d, i) => (
                <div key={'index-' + i} className="flex gap-[10px]">
                    <div
                        style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '4px',
                            backgroundColor: d.color,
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

const Radar1 = () => {
    const data = [
        {
            subject: 'Speed',
            MaunaLoa: 120,
            MaunaKea: 98,
            Snowdon: 86,
            Odel: 99,
            JebelJais: 85,
            fullMark: 150,
        },
        {
            subject: 'Strength',
            MaunaLoa: 110,
            MaunaKea: 130,
            Snowdon: 100,
            Odel: 90,
            JebelJais: 95,
            fullMark: 150,
        },
        {
            subject: 'Endurance',
            MaunaLoa: 90,
            MaunaKea: 105,
            Snowdon: 80,
            Odel: 130,
            JebelJais: 100,
            fullMark: 150,
        },
        {
            subject: 'Flexibility',
            MaunaLoa: 100,
            MaunaKea: 120,
            Snowdon: 110,
            Odel: 115,
            JebelJais: 105,
            fullMark: 150,
        },
        {
            subject: 'Agility',
            MaunaLoa: 130,
            MaunaKea: 115,
            Snowdon: 95,
            Odel: 100,
            JebelJais: 120,
            fullMark: 150,
        },
    ]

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
                <div className="flex h-full w-full">
                    <div className="h-full flex-grow">
                        <ResponsiveContainer>
                            <RadarChart data={data}>
                                <PolarGrid />
                                {/* <PolarAngleAxis dataKey="subject" /> */}
                                {pallete.map((d) => {
                                    return (
                                        <Radar
                                            name={d.name}
                                            dataKey={d.dataKey}
                                            stroke={d.color}
                                            fill={d.color}
                                            fillOpacity={0.3}
                                        />
                                    )
                                })}
                            </RadarChart>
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

export default Radar1
