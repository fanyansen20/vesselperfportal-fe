import React from 'react'
import {
    Button,
    FormDropdown,
    FormInput,
    ToggleSwitch,
} from 'loglines-component'
import useChartSettingsOverlay from './chart-settings-overlay.service'
import {
    chartMeasureMenu,
    chartStyleImages,
    chartTypeIcon,
    chartDimensionAmountMenu,
    chartDimensionOverallMenu,
} from './chart-settings-overlay.static'
import RightModal from 'components/right-modal/right-modal.component'
// import './chart-settings-overlay.style.css'
import { IChartSettingsOverlayProps } from './chart-settings-overlay.interface'
import { IChartStyleOptions } from 'pages/dashboard/dashboard.interface'
import { IDropdownItem } from 'loglines-component'
import { FormikProvider } from 'formik'
import { FilterType } from 'common/dropdown/dropdown.static'

const ChartSettingsOverlay: React.FC<IChartSettingsOverlayProps> = (props) => {
    const {
        isModalOpen,
        handleToggleModal,
        values,
        setFieldValue,
        filterTypeItems,
        handleCloseModal,
        handleApplySettings,
        handleChangeChartType,
        seriesData,
        errors,
        setErrors,
        handleResetSettings,
        isInitialState,
        chartStyleMenu,
        kpiTypeChart,
        isVerticalChart,
        handleChartStyleChange,
        stackedOrGroupCharts,
        formik,
        touched,
        t,
        i18n,
        isPieChart,
        chartThemesMenu,
        chartColorThemes,
        chartColorThemesBgClassNames,
    } = useChartSettingsOverlay(props)

    const {
        type: chartType,
        style: chartStyle,
        seriesValue,
        theme: chartTheme,
        chartValue,
        selectedData,
        xAxisLabelSwitch,
        yAxisLabelSwitch,
    } = values

    const {
        style: chartStyleError,
        theme: chartThemeError,
        seriesType: seriesTypeError,
        seriesValue: seriesValueError,
        chartValue: chartValueError,
        selectedData: chartSelectedDataError,
        xAxisLabel: chartXAxisLabelError,
        xAxisType: chartXAxisTypeError,
        yAxisLabel: chartYAxisLabelError,
        yAxisType: chartYAxisTypeError,
    } = errors

    const {
        style: chartStyleTouched,
        theme: chartThemeTouched,
        seriesType: seriesTypeTouched,
        seriesValue: seriesValueTouched,
        chartValue: chartValueTouched,
        selectedData: chartSelectedDataTouched,
        xAxisLabel: chartXAxisLabelTouched,
        xAxisType: chartXAxisTypeTouched,
        yAxisLabel: chartYAxisLabelTouched,
        yAxisType: chartYAxisTypeTouched,
    } = touched

    const lineChartStyles = ['line', 'line_area']
    const lineChartBgColor = {
        light: 'bg-[#1f4b99]',
        dark: 'bg-[#3881C9]',
    }

    const currentChartTheme =
        chartColorThemesBgClassNames?.[
            chartTheme as keyof typeof chartColorThemes
        ] || []

    const extractHex = (str: string) => {
        if (!str) return ''

        // cari HEX → #xxxxxx
        const hexMatch = str.match(/#([0-9A-Fa-f]{6})/)
        if (hexMatch) return `#${hexMatch[1]}`

        // cari CSS variable → --xxxx
        const varMatch = str.match(/--[\w-]+/)
        if (varMatch) return `var(${varMatch[0]})`

        return ''
    }

    const mainColorTheme =
        extractHex(currentChartTheme[0]) ||
        (lineChartStyles.includes(chartStyle!)
            ? '#1f4b99'
            : 'var(--yansen-leafgreen-v3)')

    const seriesIsDisabled = !['stacked', 'group'].some((style) =>
        chartStyle?.includes(style),
    )

    const selectedTheme = chartThemesMenu[
        chartType as keyof IChartStyleOptions
    ]?.find((option) => option.value === chartTheme)

    const seriesMax = Number(
        (selectedTheme?.label as string)?.replace(/[^0-9]/g, ''),
    )

    // measurement filter
    let filteredMeasureMenu
    filteredMeasureMenu = chartMeasureMenu(t).filter(
        (item) => item.value === chartValue,
    )

    const filterTypeTranslate = [
        ...filterTypeItems.map((item) => {
            const match = FilterType(t).find((f) => f.value === item.value)
            return {
                ...item,
                label: match ? match.label : item.label,
            }
        }),
        ...(chartValue === 'averageScore'
            ? [
                  {
                      label: t('form.year'),
                      value: 'year',
                  },
              ]
            : []),
    ]

    const dimensionOptions =
        kpiTypeChart === 'overall'
            ? chartDimensionOverallMenu(t)
            : chartValue === 'averageScore'
              ? filterTypeTranslate
              : chartDimensionAmountMenu(t)

    const yAxisOptions = !isVerticalChart
        ? filteredMeasureMenu
        : dimensionOptions

    const xAxisOptions = isVerticalChart
        ? filteredMeasureMenu
        : dimensionOptions

    return (
        <>
            <Button
                onClick={() => handleToggleModal()}
                icon="ri-pie-chart-box-line text-size-XL 3k:text-size-3K"
                className={`!min-w-[44px] 3k:!min-w-[54px] btn-overlay-anchor ${
                    isModalOpen
                        ? 'bg-[--yansen-blue-v6] border-[--yansen-blue-v3] text-[--yansen-blue-v3]'
                        : ''
                }`}
                variant="yansen-secondary"
            />
            <FormikProvider value={formik}>
                <RightModal
                    isSlideModal
                    isModalOpen={isModalOpen}
                    className="flex flex-col h-full justify-between divide-y dark:bg-[#282828]"
                    closeModalHandling={() => handleCloseModal()}
                >
                    <div className="grid grid-cols-1 w-full divide-y">
                        <div className="flex flex-row p-2.5 justify-between items-center">
                            <p className="text-size-M 3k:text-size-L font-normal">
                                {t('dashboard.chart_settings')}
                            </p>
                            <i
                                className="ri-close-fill text-[16px] 3k:text-[26px] font-extrabold cursor-pointer"
                                onClick={() => handleCloseModal()}
                            />
                        </div>
                        <div className="h-[calc(100vh-120px)] 3k:h-[calc(100vh-670px)] 4k:h-[calc(100vh-860px)] overflow-auto">
                            <div className="p-2.5 space-y-2.5">
                                <p className="text-size-M 3k:text-size-L font-light">
                                    {t('dashboard.chart_type')}
                                </p>
                                <div className="flex flex-row gap-1">
                                    {chartTypeIcon.map((item, index) => {
                                        const selectedBtnStyle =
                                            item.type === chartType &&
                                            'bg-[--yansen-blue-v6] !border-[--yansen-blue-v3] !text-[--yansen-blue-v3] dark:!bg-[--yansen-blue-v1] dark:!border-none'
                                        const disableBtnStyle =
                                            item.disabled &&
                                            'border-[--yansen-gray-v2] !text-[--yansen-gray-v2] dark:!border-[--yansen-gray-v3] dark:!text-[--yansen-gray-v3] dark:!bg-[#3e3e3e] pointer-events-none'

                                        return (
                                            <Button
                                                key={index}
                                                icon={`${item.icon} text-size-XL 3k:text-size-3K`}
                                                onClick={() =>
                                                    item.type !== chartType &&
                                                    handleChangeChartType(
                                                        item.type,
                                                    )
                                                }
                                                className={`w-[44px] h-[40px] 3k:w-[54px] btn-overlay-anchor ${selectedBtnStyle} ${disableBtnStyle} `}
                                                variant="yansen-secondary"
                                                disabled={item.disabled}
                                            />
                                        )
                                    })}
                                </div>
                            </div>
                            <div className="p-2.5 pb-0 space-y-2.5">
                                <p className="text-size-M 3k:text-size-L font-light">
                                    {t('dashboard.chart_style')}
                                </p>
                                <div className="px-5 py-2.5 bg-[--yansen-chalkwhite-v3] border border-[--yansen-gray-v2] rounded w-fit select-none">
                                    <img
                                        width={60}
                                        src={chartStyleImages[chartStyle!]}
                                        alt="Chart Bar Icon"
                                    />
                                </div>
                                <FormDropdown
                                    placeholder={t('form.select_here')}
                                    showErrorMessage={false}
                                    name="chartValue"
                                    label={t('form.chart_value')}
                                    parentDivClassname="flex-grow"
                                    className="3k:text-[18px] text-[14px] font-light"
                                    heightInput={
                                        window.innerWidth! >= 2880 ? 50 : 40
                                    }
                                    options={
                                        kpiTypeChart === 'overall'
                                            ? [
                                                  {
                                                      label: 'Average Score',
                                                      value: 'averageScore',
                                                  },
                                              ]
                                            : chartMeasureMenu(t)
                                    }
                                    onClick={(option) => {
                                        const dropdownItem =
                                            option as IDropdownItem
                                        setFieldValue(
                                            'chartValue',
                                            dropdownItem.value,
                                        )

                                        const style = handleChartStyleChange(
                                            chartStyle!,
                                        )
                                        setFieldValue('chartStyle', style)
                                        setFieldValue('style', style)

                                        if (
                                            dropdownItem.value ===
                                            'averageScore'
                                        ) {
                                            setFieldValue('seriesType', '')
                                            setFieldValue('seriesValue', [])
                                        } else if (
                                            dropdownItem.value ===
                                            'amountOfVessel'
                                        ) {
                                            setFieldValue('selectedData', [])
                                        }
                                        if (kpiTypeChart === 'overall') {
                                            if (!isVerticalChart) {
                                                setFieldValue(
                                                    'yAxisType',
                                                    'averageScore',
                                                )
                                                setFieldValue(
                                                    'yAxisLabel',
                                                    'Average Score',
                                                )
                                                setFieldValue(
                                                    'xAxisType',
                                                    'vesselKpis',
                                                )
                                                setFieldValue(
                                                    'xAxisLabel',
                                                    'Vessel KPIs',
                                                )
                                                setFieldValue(
                                                    'chartValue',
                                                    'averageScore',
                                                )
                                            } else if (isVerticalChart) {
                                                setFieldValue(
                                                    'yAxisLabel',
                                                    'Vessel KPIs',
                                                )
                                                setFieldValue(
                                                    'yAxisType',
                                                    'vesselKpis',
                                                )
                                                setFieldValue(
                                                    'xAxisType',
                                                    'averageScore',
                                                )
                                                setFieldValue(
                                                    'xAxisLabel',
                                                    'Average Score',
                                                )
                                                setFieldValue(
                                                    'chartValue',
                                                    'averageScore',
                                                )
                                            }
                                        } else if (kpiTypeChart === 'kpi') {
                                            if (
                                                dropdownItem.value ===
                                                'amountOfVessel'
                                            ) {
                                                if (isVerticalChart) {
                                                    setFieldValue(
                                                        'xAxisType',
                                                        'amountOfVessel',
                                                    )
                                                    setFieldValue(
                                                        'xAxisLabel',
                                                        'Amount of Vessel',
                                                    )
                                                    setFieldValue(
                                                        'yAxisType',
                                                        'scoreRange',
                                                    )
                                                    setFieldValue(
                                                        'yAxisLabel',
                                                        'Score Range',
                                                    )
                                                } else {
                                                    setFieldValue(
                                                        'yAxisType',
                                                        'amountOfVessel',
                                                    )
                                                    setFieldValue(
                                                        'yAxisLabel',
                                                        'Amount of Vessel',
                                                    )
                                                    setFieldValue(
                                                        'xAxisType',
                                                        'scoreRange',
                                                    )
                                                    setFieldValue(
                                                        'xAxisLabel',
                                                        'Score Range',
                                                    )
                                                }
                                            } else if (
                                                dropdownItem.value ===
                                                'averageScore'
                                            ) {
                                                if (isVerticalChart) {
                                                    setFieldValue(
                                                        'yAxisType',
                                                        '',
                                                    )
                                                    setFieldValue(
                                                        'yAxisLabel',
                                                        '',
                                                    )
                                                    setFieldValue(
                                                        'xAxisType',
                                                        'averageScore',
                                                    )
                                                    setFieldValue(
                                                        'xAxisLabel',
                                                        'Average Score',
                                                    )
                                                    setFieldValue(
                                                        'selectedData',
                                                        [],
                                                    )
                                                } else {
                                                    setFieldValue(
                                                        'xAxisType',
                                                        '',
                                                    )
                                                    setFieldValue(
                                                        'xAxisLabel',
                                                        '',
                                                    )
                                                    setFieldValue(
                                                        'yAxisType',
                                                        'averageScore',
                                                    )
                                                    setFieldValue(
                                                        'yAxisLabel',
                                                        'Average Score',
                                                    )
                                                    setFieldValue(
                                                        'selectedData',
                                                        [],
                                                    )
                                                }
                                            }
                                        }
                                        setErrors({})
                                    }}
                                    value={chartMeasureMenu(t)?.find(
                                        (item) =>
                                            item.value === values.chartValue,
                                    )}
                                />
                                {chartValueError && chartValueTouched && (
                                    <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                        {chartValueError}
                                    </p>
                                )}

                                <FormDropdown
                                    placeholder={t('form.select_here')}
                                    showErrorMessage={false}
                                    name="style"
                                    label={t('form.chart_style')}
                                    parentDivClassname="flex-grow"
                                    value={chartStyleMenu(t)[
                                        chartType as keyof IChartStyleOptions
                                    ]?.find(
                                        (option) => option.value === chartStyle,
                                    )}
                                    options={
                                        chartStyleMenu(t)[
                                            chartType as keyof IChartStyleOptions
                                        ]
                                    }
                                    onClick={(option) => {
                                        const dropdownItem =
                                            option as IDropdownItem
                                        setFieldValue(
                                            'style',
                                            dropdownItem.value,
                                        )
                                        if (
                                            !stackedOrGroupCharts.includes(
                                                dropdownItem.value.toString(),
                                            )
                                        ) {
                                            setFieldValue('seriesType', '')
                                            setFieldValue('seriesValue', [])
                                        }

                                        setErrors({})
                                    }}
                                    className="3k:text-[18px] text-[14px] font-light"
                                    heightInput={
                                        window.innerWidth! >= 2880 ? 50 : 40
                                    }
                                />
                                {chartStyleError && chartStyleTouched && (
                                    <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                        {chartStyleError}
                                    </p>
                                )}

                                <div className="flex flex-row gap-2.5 w-full">
                                    <div
                                        className="!min-w-[40px] 3k:!min-w-[50px] h-[40px] 3k:!h-[50px] rounded"
                                        style={{
                                            backgroundColor: mainColorTheme,
                                        }}
                                    ></div>
                                    <div className="w-full">
                                        <FormDropdown
                                            showErrorMessage={false}
                                            name="theme"
                                            label={t('form.chart_theme')}
                                            parentDivClassname="flex-grow"
                                            value={selectedTheme}
                                            options={
                                                chartThemesMenu[
                                                    chartType as keyof IChartStyleOptions
                                                ]
                                            }
                                            onClick={(option) => {
                                                const dropdownItem =
                                                    option as IDropdownItem
                                                setFieldValue(
                                                    'theme',
                                                    dropdownItem?.value,
                                                )
                                            }}
                                            placeholder={t(
                                                'chart_theme.default',
                                            )}
                                            className="3k:text-[18px] text-[14px] font-light"
                                            heightInput={
                                                window.innerWidth! >= 2880
                                                    ? 50
                                                    : 40
                                            }
                                        />
                                    </div>
                                </div>
                                {chartThemeError && chartThemeTouched && (
                                    <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                        {chartThemeError}
                                    </p>
                                )}
                                {chartValue === 'amountOfVessel' && (
                                    <>
                                        <FormDropdown
                                            placeholder={t('form.select_here')}
                                            showErrorMessage={false}
                                            name="seriesType"
                                            label={t('form.series_type')}
                                            disabled={seriesIsDisabled}
                                            options={filterTypeTranslate}
                                            onClick={(option) => {
                                                const dropdownItem =
                                                    option as IDropdownItem
                                                setFieldValue(
                                                    'seriesType',
                                                    dropdownItem.value,
                                                )
                                                setFieldValue('seriesValue', [])
                                            }}
                                            parentDivClassname="flex-grow"
                                            className="3k:text-[18px] text-[14px] font-light"
                                            heightInput={
                                                window.innerWidth! >= 2880
                                                    ? 50
                                                    : 40
                                            }
                                            borderColorClassName="themes-border-red-v3-important"
                                        />
                                        {seriesTypeError &&
                                            seriesTypeTouched && (
                                                <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                                    {seriesTypeError}
                                                </p>
                                            )}
                                        <FormDropdown
                                            selectedLabel={
                                                i18n.language === 'en'
                                                    ? undefined
                                                    : t('form.selected_item')
                                            }
                                            placeholder={t('form.select_here')}
                                            showErrorMessage={false}
                                            name="seriesValue"
                                            isMultiSelect
                                            label={t(
                                                'form.series_type_with_max',
                                                {
                                                    max:
                                                        seriesMax
                                                            ?.toString()
                                                            ?.slice(1) || 5,
                                                },
                                            )}
                                            disabled={seriesIsDisabled}
                                            value={seriesData?.filter(
                                                (option) =>
                                                    seriesValue.includes(
                                                        option?.value?.toString(),
                                                    ),
                                            )}
                                            options={
                                                // filterItemSelected[
                                                //     seriesType as keyof typeof filterItemSelected
                                                // ]
                                                seriesData
                                            }
                                            onClick={(item: unknown) => {
                                                const dropdownItem =
                                                    item as IDropdownItem[]

                                                if (
                                                    dropdownItem.length <=
                                                    (Number(
                                                        seriesMax
                                                            ?.toString()
                                                            ?.slice(1),
                                                    ) || 5)
                                                ) {
                                                    setFieldValue(
                                                        'seriesValue',
                                                        dropdownItem.map(
                                                            (item) =>
                                                                item.value,
                                                        ),
                                                        true,
                                                    )
                                                }
                                            }}
                                            parentDivClassname="flex-grow"
                                            className="3k:text-[18px] text-[14px] font-light"
                                            heightInput={
                                                window.innerWidth! >= 2880
                                                    ? 50
                                                    : 40
                                            }
                                            borderColorClassName="themes-border-red-v3-important"
                                        />
                                        {seriesValueError &&
                                            seriesValueTouched && (
                                                <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                                    {seriesValueError}
                                                </p>
                                            )}
                                    </>
                                )}
                            </div>
                            <div className="p-2.5 space-y-2.5">
                                <p className="text-size-M 3k:text-size-L font-light">
                                    {t('dashboard.data_type')}
                                </p>
                                <FormDropdown
                                    placeholder={t('form.select_here')}
                                    showErrorMessage={false}
                                    name="yAxisType"
                                    disabled={
                                        chartValue === 'averageScore' &&
                                        yAxisOptions.length === 0 &&
                                        kpiTypeChart === 'kpi'
                                    }
                                    label={
                                        isPieChart
                                            ? t('form.data_value')
                                            : t('form.y_axis_data_type')
                                    }
                                    parentDivClassname="flex-grow"
                                    className="3k:text-[18px] text-[14px] font-light"
                                    heightInput={
                                        window.innerWidth! >= 2880 ? 50 : 40
                                    }
                                    options={yAxisOptions}
                                    onClick={(option) => {
                                        const dropdownItem =
                                            option as IDropdownItem
                                        setFieldValue(
                                            'yAxisType',
                                            dropdownItem.value,
                                        )
                                        if (
                                            chartValue === 'averageScore' &&
                                            isVerticalChart
                                        ) {
                                            setFieldValue(
                                                'yAxisLabel',
                                                dropdownItem.label,
                                            )
                                        }
                                    }}
                                    value={yAxisOptions?.find(
                                        (item) =>
                                            item.value === values.yAxisType,
                                    )}
                                />
                                {chartYAxisTypeError &&
                                    chartYAxisTypeTouched && (
                                        <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                            {chartYAxisTypeError}
                                        </p>
                                    )}
                                {chartValue === 'averageScore' &&
                                    isVerticalChart &&
                                    kpiTypeChart === 'kpi' && (
                                        <>
                                            <FormDropdown
                                                selectedLabel={
                                                    i18n.language === 'en'
                                                        ? undefined
                                                        : t(
                                                              'form.selected_item',
                                                          )
                                                }
                                                placeholder={t(
                                                    'form.select_here',
                                                )}
                                                showErrorMessage={false}
                                                name="selectedData"
                                                isSearchable
                                                isMultiSelect
                                                label={t(
                                                    'form.selected_y_axis',
                                                    {
                                                        max:
                                                            seriesMax
                                                                ?.toString()
                                                                ?.slice(1) || 5,
                                                    },
                                                )}
                                                parentDivClassname="flex-grow"
                                                className="3k:text-[18px] text-[14px] font-light"
                                                heightInput={
                                                    window.innerWidth! >= 2880
                                                        ? 50
                                                        : 40
                                                }
                                                disabled={
                                                    filterTypeTranslate.length <
                                                    1
                                                }
                                                options={seriesData}
                                                onClick={(item: unknown) => {
                                                    const dropdownItem =
                                                        item as IDropdownItem[]

                                                    if (
                                                        dropdownItem.length <=
                                                        (Number(
                                                            seriesMax
                                                                ?.toString()
                                                                ?.slice(1),
                                                        ) || 5)
                                                    ) {
                                                        setFieldValue(
                                                            'selectedData',
                                                            dropdownItem.map(
                                                                (item) =>
                                                                    item.value,
                                                            ),
                                                            true,
                                                        )
                                                        setFieldValue(
                                                            'selectedDataLabel',
                                                            dropdownItem.map(
                                                                (item) =>
                                                                    item.label,
                                                            ),
                                                            true,
                                                        )
                                                    }
                                                }}
                                                value={seriesData?.filter(
                                                    (option) =>
                                                        selectedData.includes(
                                                            option?.value?.toString(),
                                                        ),
                                                )}
                                            />
                                            {chartSelectedDataError &&
                                                chartSelectedDataTouched && (
                                                    <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                                        {chartSelectedDataError}
                                                    </p>
                                                )}
                                        </>
                                    )}
                                {!isPieChart && (
                                    <div className="flex flex-row gap-2 items-center">
                                        <div>
                                            <ToggleSwitch
                                                initialOn={yAxisLabelSwitch}
                                                onClick={() =>
                                                    setFieldValue(
                                                        'yAxisLabelSwitch',
                                                        !yAxisLabelSwitch,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="w-full">
                                            <FormInput
                                                name="yAxisLabel"
                                                disabled={!yAxisLabelSwitch}
                                                label={t(
                                                    'form.y_axis_data_label',
                                                )}
                                                value={values.yAxisLabel}
                                                onChange={(e) =>
                                                    setFieldValue(
                                                        'yAxisLabel',
                                                        e.target.value,
                                                    )
                                                }
                                                className="h-80"
                                                height={80}
                                            />

                                            {chartYAxisLabelError &&
                                                chartYAxisLabelTouched && (
                                                    <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                                        {chartYAxisLabelError}
                                                    </p>
                                                )}
                                        </div>
                                    </div>
                                )}
                                <FormDropdown
                                    placeholder={t('form.select_here')}
                                    showErrorMessage={false}
                                    name="xAxisType"
                                    disabled={
                                        chartValue === 'averageScore' &&
                                        xAxisOptions.length === 0 &&
                                        kpiTypeChart === 'kpi'
                                    }
                                    label={
                                        isPieChart
                                            ? t('form.data_label')
                                            : t('form.x_axis_data_type')
                                    }
                                    parentDivClassname="flex-grow"
                                    className="3k:text-[18px] text-[14px] font-light"
                                    heightInput={
                                        window.innerWidth! >= 2880 ? 50 : 40
                                    }
                                    options={xAxisOptions}
                                    onClick={(option) => {
                                        const dropdownItem =
                                            option as IDropdownItem
                                        setFieldValue(
                                            'xAxisType',
                                            dropdownItem.value,
                                        )
                                        if (
                                            chartValue === 'averageScore' &&
                                            !isVerticalChart
                                        ) {
                                            setFieldValue(
                                                'xAxisLabel',
                                                dropdownItem.label,
                                            )
                                        }
                                    }}
                                />
                                {chartXAxisTypeError &&
                                    chartXAxisTypeTouched && (
                                        <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                            {chartXAxisTypeError}
                                        </p>
                                    )}
                                {chartValue === 'averageScore' &&
                                    !isVerticalChart &&
                                    kpiTypeChart === 'kpi' && (
                                        <>
                                            <FormDropdown
                                                selectedLabel={
                                                    i18n.language === 'en'
                                                        ? undefined
                                                        : t(
                                                              'form.selected_item',
                                                          )
                                                }
                                                placeholder={t(
                                                    'form.select_here',
                                                )}
                                                showErrorMessage={false}
                                                name="selectedData"
                                                isSearchable
                                                isMultiSelect
                                                label={
                                                    isPieChart
                                                        ? t(
                                                              'form.selected_label',
                                                          )
                                                        : t(
                                                              'form.selected_x_axis',
                                                              {
                                                                  max:
                                                                      seriesMax
                                                                          ?.toString()
                                                                          ?.slice(
                                                                              1,
                                                                          ) ||
                                                                      5,
                                                              },
                                                          )
                                                }
                                                parentDivClassname="flex-grow"
                                                className="3k:text-[18px] text-[14px] font-light"
                                                heightInput={
                                                    window.innerWidth! >= 2880
                                                        ? 50
                                                        : 40
                                                }
                                                disabled={
                                                    filterTypeTranslate.length <
                                                    1
                                                }
                                                options={seriesData}
                                                onClick={(item: unknown) => {
                                                    const dropdownItem =
                                                        item as IDropdownItem[]

                                                    if (
                                                        dropdownItem.length <=
                                                        (Number(
                                                            seriesMax
                                                                ?.toString()
                                                                ?.slice(1),
                                                        ) || 5)
                                                    ) {
                                                        setFieldValue(
                                                            'selectedData',
                                                            dropdownItem.map(
                                                                (item) =>
                                                                    item.value,
                                                            ),
                                                            true,
                                                        )
                                                        setFieldValue(
                                                            'selectedDataLabel',
                                                            dropdownItem.map(
                                                                (item) =>
                                                                    item.label,
                                                            ),
                                                            true,
                                                        )
                                                    }
                                                }}
                                                value={seriesData?.filter(
                                                    (option) =>
                                                        selectedData.includes(
                                                            option?.value?.toString(),
                                                        ),
                                                )}
                                            />
                                            {chartSelectedDataError &&
                                                chartSelectedDataTouched && (
                                                    <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                                        {chartSelectedDataError}
                                                    </p>
                                                )}
                                        </>
                                    )}
                                {!isPieChart && (
                                    <div className="flex flex-row gap-2 items-center">
                                        <div>
                                            <ToggleSwitch
                                                initialOn={xAxisLabelSwitch}
                                                onClick={() =>
                                                    setFieldValue(
                                                        'xAxisLabelSwitch',
                                                        !xAxisLabelSwitch,
                                                    )
                                                }
                                            />
                                        </div>
                                        <div className="w-full">
                                            <FormInput
                                                name="xAxisLabel"
                                                disabled={!xAxisLabelSwitch}
                                                label={t(
                                                    'form.x_axis_data_label',
                                                )}
                                                value={values.xAxisLabel}
                                                onChange={(e) =>
                                                    setFieldValue(
                                                        'xAxisLabel',
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                            {chartXAxisLabelError &&
                                                chartXAxisLabelTouched && (
                                                    <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                                        {chartXAxisLabelError}
                                                    </p>
                                                )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-row p-2.5 justify-between">
                        <div className="flex flex-row gap-1">
                            <Button
                                className="w-20 3k:w-[90px] 3k:!text-size-L text-size-M font-light"
                                variant="yansen-secondary"
                                label={t('button.reset')}
                                onClick={() => handleResetSettings()}
                                isDisabled={isInitialState}
                            />
                            <Button
                                className="w-20 3k:w-[90px] 3k:!text-size-L text-size-M font-light"
                                variant="yansen-secondary"
                                label={t('button.cancel')}
                                onClick={() => handleCloseModal()}
                            />
                        </div>
                        <Button
                            className="3k:!text-size-L text-size-M font-light !w-36 3k:!w-40"
                            label={t('button.apply_changes')}
                            onClick={() => handleApplySettings()}
                            variant="yansen-primary"
                        />
                    </div>
                </RightModal>
            </FormikProvider>
        </>
    )
}

export default ChartSettingsOverlay
