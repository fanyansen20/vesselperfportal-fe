import { useTranslation } from 'react-i18next'

interface IPayload {
    name?: string
    value?: number
    percentage?: number
    detail?: string
    colors?: string
}

interface TooltipProps {
    active?: boolean
    payload?: { payload: IPayload }[]
    kpiTypeChart: string
}

const CustomTooltip = ({ active, payload }: TooltipProps) => {
    const { t } = useTranslation()
    if (active && payload && payload.length > 0) {
        const data = payload[0].payload
        return (
            <div className="rounded bg-white dark:bg-[#282828] p-2 shadow text-size-S 3k:text-size-MS border w-max whitespace-nowrap">
                <p>
                    <span className="font-semibold">
                        {t('tooltip.kpi_score_range')}
                    </span>
                    {data.name}
                </p>
                <p>
                    <span className="font-semibold">
                        {t('tooltip.number_of_vessels')}
                    </span>
                    {data?.value != null ? data.value : 'N/A'}
                </p>
                <p>
                    <span className="font-semibold">
                        {t('tooltip.percentage')}
                    </span>
                    {data?.percentage != null ? `${data.percentage}%` : 'N/A'}
                </p>
            </div>
        )
    }

    return null
}

export default CustomTooltip
