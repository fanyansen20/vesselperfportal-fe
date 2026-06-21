import React, { Fragment, useRef, useState } from 'react'
import useVesselDetails from './vessels-score-details.service'
import { useSelector } from 'react-redux'
import { vesselTypeDetailsSelector } from 'repository/slice/details.slice'
import { formatVesselNumber } from 'common/common.service'
import { useEffect } from 'react'
import { dashboardType } from 'common/dropdown/dropdown.static'
import { useTranslation } from 'react-i18next'
import { Spinner } from 'loglines-component'

const VesselsScoreDetails = () => {
    const {
        getTabMenuClass,
        onClickTabMenu,
        vesselScore,
        vesselType: selectedVesselType,
    } = useVesselDetails()
    const { data: vesselTypeDetailsData, status } = useSelector(
        vesselTypeDetailsSelector,
    )
    const isLoading = status === 'loading'
    const [expandedKeys, setExpandedKeys] = useState<string[]>([])

    const toggleExpand = (key: string) => {
        setExpandedKeys((prev) =>
            prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
        )
    }
    const { t } = useTranslation()

    const shouldAutoExpand = useRef(true)
    useEffect(() => {
        shouldAutoExpand.current = true
        setExpandedKeys([])
    }, [selectedVesselType])

    useEffect(() => {
        if (!shouldAutoExpand.current || expandedKeys.length > 0) return

        const currentVesselScore =
            vesselScore[selectedVesselType as keyof typeof vesselScore]

        if (!currentVesselScore) return

        const defaultExpanded: string[] = []
        currentVesselScore.forEach((item, index) => {
            if (item.key === 'parent') {
                defaultExpanded.push(`${item.key}-${index}`)
            }
        })

        setExpandedKeys(defaultExpanded)
        shouldAutoExpand.current = false
    }, [expandedKeys, vesselScore, selectedVesselType])

    const renderRowItem = ({
        itemValue,
        label,
        key,
        isParent = false,
        isExpanded = false,
        onToggle,
        tooltipText,
    }: {
        itemValue: string | number | undefined
        label: string
        key: string
        isParent?: boolean
        isExpanded?: boolean
        onToggle?: () => void
        tooltipText?: string
    }) => {
        if (isParent) {
            return (
                <Fragment key={key}>
                    <div
                        title={tooltipText}
                        className="col-span-2 px-2.5 py-2.5 border-b bg-white dark:bg-[#484848] cursor-pointer text-[#525D73] font-light h-[42px] 3k:h-[52px]"
                        onClick={onToggle}
                    >
                        {label}
                    </div>
                    <div
                        className="col-span-2 px-2.5 py-2.5 border-b bg-white dark:bg-[#484848] cursor-pointer flex justify-between items-center overflow-hidden h-[42px] 3k:h-[52px]"
                        onClick={onToggle}
                    >
                        <span
                            className={`ml-auto text-size-XL transform transition-transform duration-300 ${
                                isExpanded ? 'rotate-180' : 'rotate-0'
                            } ri-arrow-down-s-line`}
                        />
                    </div>
                </Fragment>
            )
        }

        return (
            <Fragment key={key}>
                <div
                    title={tooltipText}
                    className="col-span-2 px-2.5 py-2.5 border-r border-b bg-[#EFF7FF] dark:bg-[#282828] text-[#525D73] font-light  h-[42px] 3k:h-[52px]"
                >
                    {label}
                </div>
                <div className="col-span-2 px-2.5 py-2.5 border-b text-[#525D73] font-light  h-[42px] 3k:h-[52px]">
                    {itemValue ?? 'N/A'}
                </div>
            </Fragment>
        )
    }

    return (
        <>
            <div className="flex flex-row bg-white dark:bg-[#484848]">
                {dashboardType(t)
                    .filter((type) => type.value !== 'Overall')
                    .map((type, index) => (
                        <div
                            key={index}
                            className={
                                getTabMenuClass(type.value.toString()) +
                                ' font-light dark:!border-[--loglines-white]'
                            }
                            onClick={() =>
                                onClickTabMenu(type.value.toString())
                            }
                        >
                            {type.label}
                        </div>
                    ))}
            </div>

            {isLoading ? (
                <div className="col-span-4 w-full h-full flex items-center justify-center border-t bg-white dark:bg-[#282828]">
                    <Spinner />
                </div>
            ) : (
                <div className="grid grid-cols-4 text-size-M 3k:text-size-L border-t bg-[#EFF7FF] dark:bg-[#282828] md:max-h-[calc(100vh-19.1rem)] 3k:max-h-[calc((100vh-505px)/1.5)] md:overflow-y-auto">
                    {(() => {
                        const currentVesselScore =
                            vesselScore[
                                selectedVesselType as keyof typeof vesselScore
                            ]
                        const renderedItems: React.ReactNode[] = []

                        let parentKey: string | null = null

                        currentVesselScore.forEach((item, index) => {
                            const itemKey = `${item.key}-${index}`
                            const itemValue =
                                vesselTypeDetailsData?.[
                                    item.key as keyof typeof vesselTypeDetailsData
                                ]

                            const isParent = item.key === 'parent'

                            if (isParent) {
                                parentKey = itemKey
                                renderedItems.push(
                                    renderRowItem({
                                        itemValue: formatVesselNumber({
                                            key: item.label,
                                            value: String(itemValue),
                                        }),
                                        label: item.label,
                                        key: itemKey,
                                        isParent: true,
                                        isExpanded:
                                            expandedKeys.includes(itemKey),
                                        onToggle: () => toggleExpand(itemKey),
                                        tooltipText: item.tooltipText,
                                    }),
                                )
                                return
                            }

                            // Jika sedang dalam group parent dan belum di-expand, skip
                            if (
                                parentKey &&
                                !expandedKeys.includes(parentKey)
                            ) {
                                return
                            }

                            let valueToShow: string | number | undefined = '-'

                            if (
                                typeof itemValue === 'number' ||
                                typeof itemValue === 'string'
                            ) {
                                valueToShow = formatVesselNumber({
                                    key: item.label,
                                    value: itemValue,
                                })
                            } else if (
                                typeof itemValue === 'object' &&
                                'index' in item &&
                                'keyObjValue' in item
                            ) {
                                valueToShow = formatVesselNumber({
                                    key: item.label,
                                    value:
                                        typeof item.index === 'number' &&
                                        item.keyObjValue !== undefined
                                            ? (itemValue as any)?.[
                                                  item.index
                                              ]?.[item.keyObjValue as string]
                                            : undefined,
                                })
                            } else if (
                                typeof itemValue === 'object' &&
                                'filterObjByValue' in item &&
                                'keyObjValue' in item
                            ) {
                                const getItemValueObj = (
                                    itemValue as any
                                )?.find(
                                    (
                                        itemValueObj: Record<
                                            string,
                                            number | string
                                        >,
                                    ) =>
                                        Object.values(itemValueObj).includes(
                                            item.filterObjByValue?.toString() as any,
                                        ),
                                )

                                const rawValue =
                                    getItemValueObj?.[
                                        item.keyObjValue as string
                                    ]

                                if (
                                    rawValue === null ||
                                    rawValue === undefined
                                ) {
                                    valueToShow = 'N/A'
                                } else {
                                    valueToShow = formatVesselNumber({
                                        key: item.label,
                                        value: rawValue,
                                    })
                                }
                            } else if (itemValue === null) {
                                valueToShow = 'N/A'
                            }

                            renderedItems.push(
                                renderRowItem({
                                    itemValue: valueToShow,
                                    label: item.label,
                                    key: itemKey,
                                    tooltipText: item?.tooltipText,
                                }),
                            )
                        })

                        return renderedItems
                    })()}
                </div>
            )}
        </>
    )
}

export default VesselsScoreDetails
