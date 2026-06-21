import { useNavigate } from 'react-router-dom'
import useDashboardDetails from './dashboard-details.service'
import InfoBox from 'components/info-box.component'
import { Button, formatDate, Spinner } from 'loglines-component'
import InfoBox2 from 'components/info-box-2.component'
import VesselsScoreDetails from './vessels-score-details/vessels-score-details.component'
import { useTranslation } from 'react-i18next'

const DashboardDetails = () => {
    const nav = useNavigate()
    const { t } = useTranslation()
    const { isLoading, detailData, year } = useDashboardDetails()

    return (
        <div className="container-global flex flex-col">
            <div className="flex flex-grow border-b">
                <div className="w-full">
                    {isLoading ? (
                        <div className="w-full h-[100vh] 3k:h-[calc((100vh-0px)/1.5)] flex items-center justify-center border-r">
                            <Spinner />
                        </div>
                    ) : (
                        <div className="flex flex-col">
                            {/* ======= TOP SECTION ======= */}
                            <div className="w-full p-5 border-b overflow-x-auto">
                                <div className="flex flex-row gap-5 whitespace-nowrap min-w-fit">
                                    <div className="flex flex-col">
                                        <span className="text-[#909BAF] text-size-S 3k:text-size-MS">
                                            {t('dashboard.record_displayed')}
                                        </span>
                                        <div className="flex flex-row gap-2 items-center">
                                            <span className="themes-text-black font-light text-size-M 3k:text-size-L">
                                                {year}
                                            </span>
                                        </div>
                                    </div>
                                    <InfoBox2
                                        label={t(
                                            'dashboard.overall_safety_index',
                                        )}
                                        previouseYear={detailData?.overallSafetyIndex?.previouseYear?.toString()}
                                        selectedYear={detailData?.overallSafetyIndex?.selectedYear?.toString()}
                                        tooltipText={t(
                                            'dashboard.tooltip_safety',
                                        )}
                                    />
                                    <InfoBox2
                                        label={t(
                                            'dashboard.overall_cost_index',
                                        )}
                                        previouseYear={detailData?.overallCostIndex?.previouseYear?.toString()}
                                        selectedYear={detailData?.overallCostIndex?.selectedYear?.toString()}
                                        tooltipText={t(
                                            'dashboard.tooltip_cost',
                                        )}
                                    />
                                    <InfoBox2
                                        label={t(
                                            'dashboard.overall_reliability_index',
                                        )}
                                        previouseYear={detailData?.overallReliabilityIndex?.previouseYear?.toString()}
                                        selectedYear={detailData?.overallReliabilityIndex?.selectedYear?.toString()}
                                        tooltipText={t(
                                            'dashboard.tooltip_reliability',
                                        )}
                                    />
                                    <InfoBox2
                                        label={t(
                                            'dashboard.overall_quality_index',
                                        )}
                                        previouseYear={detailData?.overallQualityIndex?.previouseYear?.toString()}
                                        selectedYear={detailData?.overallQualityIndex?.selectedYear?.toString()}
                                        tooltipText={t(
                                            'dashboard.tooltip_quality',
                                        )}
                                    />
                                    <InfoBox2
                                        label={t(
                                            'dashboard.average_overall_vessel_scoring',
                                        )}
                                        previouseYear={detailData?.averageOverallVesselScoring?.previouseYear?.toString()}
                                        selectedYear={detailData?.averageOverallVesselScoring?.selectedYear?.toString()}
                                        tooltipText={t(
                                            'dashboard.tooltip_vessel_scoring',
                                        )}
                                    />
                                </div>
                            </div>

                            {/* ======= BODY ======= */}
                            <div className="overflow-auto flex flex-col">
                                <div className="grid md:grid-cols-2 xl:grid-cols-5 max-h-[calc(100vh-13rem)] md:h-[calc(100vh-13rem)] 3k:h-[calc((100vh-360px)/1.5)] h-auto overflow-y-auto sm:grid-cols-1 p-5 gap-5">
                                    <div className="lg:col-span-1 sm:mb-3">
                                        <div className="text-[16px] 3k:text-[20px] font-light mb-4 text-[#525D73]">
                                            {t('dashboard.vessel_information')}
                                        </div>
                                        <div className="gap-2 flex flex-col md:max-h-[calc(100vh-18rem)] 3k:h-[calc((100vh-490px)/1.5)] overflow-y-auto">
                                            <InfoBox
                                                label={t(
                                                    'dashboard.vessel_name',
                                                )}
                                                value={
                                                    detailData?.vesselName ||
                                                    '-'
                                                }
                                            />
                                            <InfoBox
                                                label={t(
                                                    'dashboard.vessel_type',
                                                )}
                                                value={
                                                    detailData?.vesselType ||
                                                    '-'
                                                }
                                            />
                                            <InfoBox
                                                label={t(
                                                    'dashboard.deadweight_tonnage',
                                                )}
                                                value={
                                                    detailData?.deadweightTonnage?.toString() ||
                                                    '-'
                                                }
                                            />
                                            <InfoBox
                                                label={t(
                                                    'dashboard.date_built',
                                                )}
                                                value={
                                                    formatDate(
                                                        detailData?.dateBuilt,
                                                        'DD MMM YYYY',
                                                    ) || '-'
                                                }
                                            />
                                            <InfoBox
                                                label={t(
                                                    'dashboard.date_received',
                                                )}
                                                value={
                                                    formatDate(
                                                        detailData?.dateReceived,
                                                        'DD MMM YYYY',
                                                    ) || '-'
                                                }
                                            />
                                            <InfoBox
                                                label={t(
                                                    'dashboard.sister_group',
                                                )}
                                                value={
                                                    detailData?.sisterVessel ||
                                                    '-'
                                                }
                                            />
                                            <InfoBox
                                                label={t(
                                                    'dashboard.vessel_manager',
                                                )}
                                                value={
                                                    detailData?.manager?.toString() ||
                                                    '-'
                                                }
                                            />
                                            <InfoBox
                                                label={t(
                                                    'dashboard.superintendent',
                                                )}
                                                value={
                                                    detailData?.superIntendent?.toString() ||
                                                    '-'
                                                }
                                            />
                                            <InfoBox
                                                label={t(
                                                    'dashboard.fleet_group',
                                                )}
                                                value={
                                                    detailData?.fleetGroup?.toString() ||
                                                    '-'
                                                }
                                            />
                                            <InfoBox
                                                label={t('dashboard.shipyard')}
                                                value={
                                                    detailData?.shipyard?.toString() ||
                                                    '-'
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="xl:col-span-4 sm:mb-3 border rounded overflow-hidden themes-bg-chalkwhite-v3 dark:!bg-[#282828] vessel-score-details">
                                        <VesselsScoreDetails />
                                    </div>
                                </div>

                                {/* ======= FOOTER ======= */}
                                <div className="mt-auto border-t px-5">
                                    <div className="-mx-5 p-3 sm:py-2 flex sm:flex-wrap justify-between gap-2 ">
                                        <div className="flex gap-2 w-full sm:w-auto">
                                            <Button
                                                className="w-20 3k:w-[90px]  3k:!text-size-L text-size-M font-light"
                                                variant="yansen-secondary"
                                                label={t('button.back')}
                                                onClick={() => nav('/')}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default DashboardDetails
