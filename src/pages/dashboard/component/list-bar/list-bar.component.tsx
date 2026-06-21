import { Button, FormDropdown } from 'loglines-component'
import useListSection from './list-bar.service'
import LoadingChart from 'components/charts/loading-chart/loading-chart.component'
import { IListSectionsData } from 'pages/dashboard/dashboard.interface'
import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { autoscrollSelector } from 'config/config.slice'
import { useSelector } from 'react-redux'
const MAX_SCORE = 10

const ListBar = ({
    className,
    listItem,
}: {
    className?: string
    listItem: IListSectionsData
}) => {
    const {
        dashboard_type,
        getBackgroundColor,
        getTextColor,
        listSectionsData,
        selectedYear,
        kpiType,
        mode,
        kpiTypeOptions,
        onChangeKpiType,
        t,
    } = useListSection()

    const selectedLabelScoreType = kpiTypeOptions.find(
        (val) => val.value === listSectionsData?.value_type,
    )?.label as string

    const listTitle = selectedLabelScoreType
    const scrollRef = useRef<HTMLDivElement>(null)
    const intervalRef = useRef<NodeJS.Timeout | null>(null)
    const directionRef = useRef<'down' | 'up'>('down')
    const autoscroll = useSelector(autoscrollSelector)

    useEffect(() => {
        startScroll()
        return () => stopScroll()
    }, [listItem])

    const startScroll = () => {
        if (autoscroll) {
            stopScroll()
            const el = scrollRef.current
            if (!el) return

            intervalRef.current = setInterval(() => {
                if (!el) return

                if (directionRef.current === 'down') {
                    el.scrollTop += 1
                    if (
                        Math.ceil(el.scrollTop + el.clientHeight) >=
                        el.scrollHeight
                    ) {
                        directionRef.current = 'up'
                    }
                } else {
                    el.scrollTop -= 1
                    if (el.scrollTop <= 0) {
                        directionRef.current = 'down'
                    }
                }
            }, 30)
        }
    }

    const stopScroll = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
        }
    }

    const isSelectChart = listSectionsData?.value_type

    return (
        <div className={`flex flex-col h-full col-span-1 ${className}`}>
            {/* header */}
            <div className="flex gap-[10px] w-full px-4 py-5 border-b">
                <div className="w-full">
                    <FormDropdown
                        placeholder={t('form.select_here')}
                        options={kpiTypeOptions}
                        isSearchable
                        name={`listSectionsData.value_type`}
                        parentDivClassName="!mb-0"
                        heightInput={window.innerWidth! >= 2880 ? 50 : 40}
                        className="3k:text-[18px] text-[14px] font-light"
                        onClick={(value) => onChangeKpiType(value)}
                    />
                </div>
                <Button
                    onClick={() => {}}
                    icon="ri-table-2 text-size-XL 3k:text-size-3K"
                    variant="yansen-secondary"
                    className="w-[44px] 3k:w-[54px]"
                />
            </div>

            {listItem?.isLoading &&
            (dashboard_type.id !== 0 || isSelectChart) ? (
                <div className="m-4 flex h-full 3k:h-[calc((100vh-425px)/1.5)]">
                    <LoadingChart />
                </div>
            ) : !isSelectChart ? (
                <div
                    className={`flex flex-grow h-full items-center justify-center`}
                >
                    <div className="w-full h-full bg-[#F2EEEB] dark:bg-[#282828] flex items-center justify-center">
                        <h1 className="text-size-S 3k:text-size-MS text-[#909BAF] font-thin">
                            {t('form.please_select')}
                        </h1>
                    </div>
                </div>
            ) : (
                <>
                    {/* Average score */}
                    <div
                        className={`p-5 h-[96px] 3k:h-[106px] flex flex-col justify-center border-b font-light ${getBackgroundColor(
                            listItem?.list?.average ?? 0,
                        )} dark:!bg-transparent`}
                    >
                        <p className="text-size-M 3k:text-size-L capitalize">
                            {`${t('settings.average')} ${listTitle}`}
                        </p>

                        <p
                            className={`text-size-2K 3k:text-size-3K leading-[1] mt-2 font-bold ${getTextColor(listItem?.list?.average ?? 0)}`}
                        >
                            {parseFloat(
                                listItem?.list?.average?.toFixed(2) ?? '0',
                            ).toFixed(2)}
                        </p>
                    </div>

                    {/* List with auto scroll */}
                    <div className="flex-grow flex">
                        <div
                            ref={scrollRef}
                            onMouseEnter={stopScroll}
                            onMouseLeave={startScroll}
                            className={`flex flex-col overflow-auto sm:h-auto sm:overflow-none w-full ${mode === 'editor' ? 'h-[calc(100vh-380px)] 3k:h-[calc((100vh-650px)/1.5)]' : 'h-[calc(100vh-325px)] 3k:h-[calc((100vh-550px)/1.5)]'}`}
                        >
                            {listItem.list?.vessels.length == 0 ? (
                                <div
                                    className={`flex flex-grow h-full items-center justify-center border-r`}
                                >
                                    <h1 className="text-size-S 3k:text-size-MS font-light">
                                        {t('dashboard.no_data_available')}
                                    </h1>
                                </div>
                            ) : (
                                <>
                                    {[...(listItem?.list?.vessels ?? [])]
                                        .sort((a, b) => {
                                            if (
                                                a.value == null &&
                                                b.value == null
                                            )
                                                return 0
                                            if (a.value == null) return 1
                                            if (b.value == null) return -1
                                            if (a.value === 0 && b.value !== 0)
                                                return 1
                                            if (b.value === 0 && a.value !== 0)
                                                return -1
                                            return b.value - a.value
                                        })
                                        .map((mountain, index) => (
                                            <Link
                                                to={
                                                    mode === 'editor'
                                                        ? '#'
                                                        : `/vessels/details/${mountain.vesselId}?year=${selectedYear}&type=${dashboard_type.name}&kpi=${kpiType}`
                                                }
                                                key={index}
                                                className={`flex flex-col p-3 themes-bg-hover-gray-v1 dark:hover:!bg-[--yansen-gray-v4] border-b ${mode === 'editor' && 'pointer-events-none opacity-70 cursor-default'}`}
                                            >
                                                <div className="flex gap-5 items-center">
                                                    <span className="w-[5%] text-size-M 3k:text-size-L font-light">
                                                        {(index + 1)
                                                            .toString()
                                                            .padStart(2, '0')}
                                                    </span>
                                                    <span className="text-size-M w-[40%] 3k:w-[25%] 4k:w-[30%] truncate 3k:text-size-L font-light">
                                                        {mountain.vesselName}
                                                    </span>
                                                    <span className="w-[10%] text-size-M 3k:text-size-L font-light">
                                                        {mountain.value === null
                                                            ? 'N/A'
                                                            : mountain.value?.toFixed(
                                                                  2,
                                                              )}
                                                    </span>
                                                    <div className="flex-grow">
                                                        <div className="border rounded-[4px] overflow-hidden h-[20px] 3k:h-[30px]">
                                                            <div
                                                                className={`h-full ${getBackgroundColor(mountain.value)}`}
                                                                style={{
                                                                    width: `${(mountain.value / MAX_SCORE) * 100}%`,
                                                                }}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                </>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default ListBar
