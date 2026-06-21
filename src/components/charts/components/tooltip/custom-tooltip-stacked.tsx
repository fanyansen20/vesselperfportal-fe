import { sortValue } from 'common/common.service'

interface TooltipItemPayload {
    name: string
    fill: string
    color: string
    value: number
    dataKey: string
    payload: Record<string, string | number | undefined>
}

interface TooltipProps {
    active?: boolean
    payload?: TooltipItemPayload[]
    type?: string
}

const CustomTooltipStacked = ({ active, payload, type }: TooltipProps) => {
    if (active && payload && payload.length > 0) {
        const kpiScoreRange = payload[0].payload.name
        const sortedPayload = [
            ...sortValue<string>({
                value: payload
                    .filter((item) => item.name !== 'No Group')
                    .filter((item) => item.name !== 'Other')
                    .map((item) => item.name),
                sortOrder: 'asc',
            }).map((item) => payload.find((p) => p.name === item)),
            ...(payload.filter((p) => p.name === 'No Group') || []),
            ...(payload.filter((p) => p.name === 'Other') || []),
        ] as TooltipItemPayload[]

        return (
            <div className="rounded bg-white dark:bg-[#282828] p-2 shadow text-size-S 3k:text-size-MS border w-max whitespace-nowrap">
                <p>
                    <span className="font-semibold">KPI Score Range: </span>
                    {kpiScoreRange}
                </p>

                {sortedPayload.map((item) => {
                    if (item?.value === 0) return null

                    return (
                        <div
                            key={item.name}
                            className="flex items-center gap-2 mt-1"
                        >
                            <div
                                className="h-2 w-2 3k:h-[18px] 3k:w-[18px]"
                                style={{ backgroundColor: item.color }}
                            />
                            <p>
                                <span className="">{item.name}: </span>
                                {item.value != null ? item.value : 'N/A'}
                                {type === 'percent' &&
                                    item.value != null &&
                                    '%'}
                            </p>
                        </div>
                    )
                })}
            </div>
        )
    }

    return null
}

export default CustomTooltipStacked
