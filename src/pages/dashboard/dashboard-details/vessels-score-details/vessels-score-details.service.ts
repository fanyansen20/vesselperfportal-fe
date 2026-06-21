import { useEffect, useState } from 'react'
import {
    safetyScore,
    vesselTypeTabMenuClasses,
    reliabilityScore,
    qualityScore,
} from './vessels-score-details.static'
import { useParams, useSearchParams } from 'react-router-dom'
import { VesselScore } from './vessels-score-details.interface'
import { useAppDispatch } from 'store'
import { fetchVesselTypeDetails } from 'repository/details.repository'
import { MAX_PAST_YEAR_LIMIT } from 'common/common.static'
import { defaultDashboardType } from 'pages/dashboard/dashboard.static'
import { useTranslation } from 'react-i18next'
import { TFunction } from 'i18next'

export const useVesselDetails = () => {
    const dispatch = useAppDispatch()

    const { id: vesselId } = useParams()
    const [searchParams] = useSearchParams()
    const { t } = useTranslation()
    const year = Number(searchParams.get('year'))
    const pastYearDistance = year - MAX_PAST_YEAR_LIMIT
    const type = searchParams.get('type') as string
    const kpi = searchParams.get('kpi') as string
    let typeParams

    if (kpi === 'OveralSafetyIndex' && type === 'Overall') {
        typeParams = 'Safety'
    } else if (kpi === 'OverallCostIndex' && type === 'Overall') {
        typeParams = 'Cost'
    } else if (kpi === 'OverallReliabilityIndex' && type === 'Overall') {
        typeParams = 'Reliability'
    } else if (kpi === 'OverallQualityIndex' && type === 'Overall') {
        typeParams = 'Quality'
    } else if (kpi === 'OverallAvgVessel' && type === 'Overall') {
        typeParams = 'Safety'
    } else if (!defaultDashboardType.includes(type)) {
        typeParams = 'Safety'
    } else {
        typeParams = type
    }

    const [vesselType, setVesselType] = useState<string>(typeParams)

    useEffect(() => {
        const RangeYear =
            vesselType === 'Cost'
                ? (year - pastYearDistance).toString()
                : undefined
        dispatch(
            fetchVesselTypeDetails({
                VesselId: vesselId!,
                Year: year.toString(),
                vesselType,
                RangeYear,
            }),
        )
    }, [vesselId, year, vesselType, dispatch, pastYearDistance])

    const onClickTabMenu = (tab: string) => {
        // params.set('type', tab)
        // navigate(`${location.pathname}?${params.toString()}`)
        setVesselType(tab)
    }

    const getTabMenuClass = (tab: string) => {
        const tabMenuIsActive = vesselType === tab
        const tabMenuActiveClass =
            tabMenuIsActive && vesselTypeTabMenuClasses.ACTIVE

        return `${vesselTypeTabMenuClasses.DEFAULT} ${tabMenuActiveClass}`
    }

    const getCostScoreObjStructure = (t: TFunction) => {
        const rangeYear = `${year - pastYearDistance}-${year}`
        const opexItems = Array.from(
            { length: pastYearDistance + 1 },
            (_, i) => ({
                label: `${t('cost.opex')} ${year - (pastYearDistance - i)}`,
                key: 'opexYears',
                keyObjValue: 'opex',
                filterObjByValue: year - (pastYearDistance - i),
            }),
        )

        return [
            { label: t('cost.actual_scores'), key: 'parent' },
            ...opexItems,

            {
                label: `${t('cost.avg_opex')} ${rangeYear}`,
                key: 'avgDailyCost',
            },
            {
                label: t('cost.cagr_score'),
                key: 'cagr',
                tooltipText: t('cost.cagr_tooltip'),
            },
            {
                label: t('cost.pct_change'),
                key: 'pctChange',
                tooltipText: t('cost.pct_change_tooltip'),
            },
            { label: t('cost.normalised_scores'), key: 'parent' },
            { label: `${t('cost.norm_opex')} ${year}`, key: 'normOpex' },
            {
                label: `${t('cost.norm_avg_opex')} ${rangeYear}`,
                key: 'normAvgOpex',
            },
            { label: t('cost.norm_cagr_score'), key: 'normCagr' },
            { label: t('cost.norm_pct_change'), key: 'normPctChange' },
            {
                label: t('cost.overall_cost_index'),
                key: 'overallCostIndex',
                tooltipText: t('cost.overall_cost_index_tooltip'),
            },
        ]
    }
    const vesselScore: VesselScore = {
        Safety: safetyScore(t),
        Quality: qualityScore(t),
        Reliability: reliabilityScore(t),
        Cost: getCostScoreObjStructure(t),
    }

    return {
        vesselType,
        vesselScore,
        setVesselType,
        getTabMenuClass,
        onClickTabMenu,
        typeParams,
    }
}

export default useVesselDetails
