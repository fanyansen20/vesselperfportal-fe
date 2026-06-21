import { FormDropdown } from 'loglines-component'
import React, { useState } from 'react'
import ChartSettingsOverlay from '../chart-settings-overlay/chart-settings-overlay.component'
import { chartStyleComponents, chartTypeMap } from './chart-section.static'
import useChartSection from './chart-section.service'
import { IChartSection } from './chart-section.interface'
import LoadingChart from 'components/charts/loading-chart/loading-chart.component'
import { getAllVesselKpiDropdown } from 'common/common.service'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { chartLabelsSelector } from 'config/config.slice'

const ChartSection: React.FC<IChartSection> = ({ sectionIdx, isLoading }) => {
    const {
        chartSectionsData,
        dashboard_type,
        vesselKpiType,
        kpiTypeChart,
        onChangeKpiType,
        mode,
        kpiType,
    } = useChartSection(sectionIdx)

    const {
        chart_settings: chartSettings,
        chart,
        value_type,
    } = chartSectionsData[sectionIdx]
    let currentSectionData = chartSectionsData[sectionIdx]

    const isSelectChart = value_type && chartSettings.style
    const { t } = useTranslation()
    const marginChart =
        (chartSettings.style === 'pie' || chartSettings.style === 'doughnut') &&
        !isLoading
            ? ''
            : 'm-4'

    const [barSize, setBarSize] = useState(35)

    const { style, chartValue } = chartSettings
    const chartLabels = useSelector(chartLabelsSelector)

    const kpiTypeOptions =
        mode === 'view' && vesselKpiType[dashboard_type.name]
            ? vesselKpiType[dashboard_type.name]
            : getAllVesselKpiDropdown(vesselKpiType)

    const ChartType = chartTypeMap[style!] === 'Stacked' ? 'Stacked' : 'Single'

    const isInvalidSetting =
        (ChartType === 'Stacked' &&
            !currentSectionData.chart_settings.seriesValue.length) ||
        (chartValue === 'averageScore' &&
            !currentSectionData.chart_settings.selectedData.length &&
            kpiType !== 'OverallKpi')

    return (
        <div className="flex flex-col h-full">
            <div className={`flex gap-[10px] w-full border-b p-5`}>
                <div className="w-full">
                    <FormDropdown
                        placeholder={t('form.select_here')}
                        options={kpiTypeOptions}
                        isSearchable
                        name={`chartSectionsData[${sectionIdx}].value_type`}
                        parentDivClassName="!mb-0"
                        heightInput={window.innerWidth! >= 2880 ? 50 : 40}
                        className="3k:text-[18px] text-[14px] font-light"
                        onClick={(value) => onChangeKpiType(value)}
                    />
                </div>
                <ChartSettingsOverlay
                    sectionIdx={sectionIdx}
                    onChangeSettings={() => {}}
                />
            </div>
            {isLoading && (dashboard_type.id !== 0 || value_type) ? (
                <div
                    className={`flex flex-grow h-full items-center justify-center ${marginChart}`}
                >
                    <LoadingChart />
                </div>
            ) : !isSelectChart ? (
                <div
                    className={`flex flex-grow h-full items-center justify-center`}
                >
                    <div className="w-full h-full bg-[#F2EEEB] dark:bg-[#282828] flex items-center justify-center">
                        <h1 className="text-size-S 3k:text-size-MS text-[#909BAF] font-thin">
                            {t('form.please_select_chart')}
                        </h1>
                    </div>
                </div>
            ) : !chart || chart.length === 0 || isInvalidSetting ? (
                <div
                    className={`flex flex-col flex-grow h-full items-center justify-center ${marginChart}`}
                >
                    <h1 className="text-size-S 3k:text-size-MS text-center">
                        {t('dashboard.no_data_available')}
                    </h1>
                    {isInvalidSetting && (
                        <h1 className="text-size-S 3k:text-size-MS text-center">
                            {t('dashboard.no_series_selected')}
                        </h1>
                    )}
                </div>
            ) : (
                <div className={`flex flex-grow h-full ${marginChart}`}>
                    {chartStyleComponents[chartSettings.style!]?.render({
                        barSize,
                        sectionIdx,
                        isLoading,
                        kpiTypeChart,
                        chartLabels,
                    })}
                </div>
            )}
        </div>
    )
}

export default ChartSection
