import { FormikProvider, useFormikContext } from 'formik'
import Filter from './component/filter/filter.component'
import { useDashboardService } from './dashboard.service'
import ChartSection from './component/chart-section/chart-section.component'
import {
    IDashboardInitialValues,
    IUseDashboardService,
} from './dashboard.interface'
import ListBar from './component/list-bar/list-bar.component'
import { Button } from 'loglines-component'
import SaveTemplate from './component/modal/save-template.component'
import CancelConfirmation from './component/modal/cancel-confirmation.component'
import { useTranslation } from 'react-i18next'

export default function WIP() {
    return <Dashboard />
}

export function Dashboard() {
    const service = useDashboardService()

    // console.log(service.formik.values)

    return (
        <FormikProvider value={service.formik}>
            <div className="w-full content-full-height pt-0 flex flex-col">
                {/* Filter */}
                <Filter />

                {/* Component Dashboard */}
                <div className="flex-grow">
                    <DashboardChart service={service} />
                </div>
            </div>
        </FormikProvider>
    )
}

const DashboardChart = ({ service }: { service: IUseDashboardService }) => {
    const { values } = useFormikContext<IDashboardInitialValues>()
    const { listSectionsData, chartSectionsData, mode, dashboard_type } = values
    const { t } = useTranslation()

    return (
        <div className={`flex flex-col h-full 3k:h-fit`}>
            <div className="w-full h-full grid grid-cols-4 sm:grid-cols-1 divide-x divide-y">
                <div
                    className={`col-span-3 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 grid-rows-none divide-x divide-y ${mode === 'editor' ? 'h-[calc(100%)] 3k:h-[calc((100vh-340px)/1.5)]' : '3k:h-[calc((100vh-240px)/1.5)]'}`}
                    ref={service.dashboardChartRef}
                >
                    {chartSectionsData.slice(0, 6).map((item, index) => {
                        // add property loading chart in this logic
                        const removeBorderLeftClass =
                            index === 3 || index === 6 || index === 9
                                ? '!border-l-0'
                                : ''

                        return (
                            <div
                                key={index}
                                className={`border-t ${removeBorderLeftClass} h-full`}
                                style={{
                                    height: `${service.heightDashboardChartClass}`,
                                }}
                            >
                                <ChartSection
                                    sectionIdx={index}
                                    isLoading={item.isLoading}
                                />
                            </div>
                        )
                    })}
                </div>

                <div className="col-span-1 h-full overflow-auto">
                    <div className="grid grid-cols-1 gap-4 h-full">
                        <ListBar
                            className="block"
                            listItem={listSectionsData}
                        />
                    </div>
                </div>
            </div>
            {mode === 'editor' && (
                <div className="h-[60px] 3k:h-[70px] flex flex-row justify-between items-center px-[20px] border-t">
                    <span className="text-[#909BAF] text-size-MS 3k:text-[20px] font-light">
                        {t('dashboard.save_template_confirmation')}
                    </span>
                    <div className="flex flex-row gap-[10px]">
                        <Button
                            className="w-[150px] 3k:w-[160px] 3k:!text-size-L text-size-M font-light"
                            variant="yansen-secondary"
                            label={t('button.cancel')}
                            onClick={() => {
                                service.isAnyData
                                    ? service.modalCancelConfirmation.openModalHandling()
                                    : service.formik.setFieldValue(
                                          'mode',
                                          'view',
                                      )
                            }}
                        />
                        <Button
                            className="w-[150px] 3k:w-[160px] 3k:!text-size-L text-size-M font-light"
                            variant="yansen-secondary"
                            label={t('button.save')}
                            onClick={() => {
                                service.formik.values.dashboard_type.id === 0
                                    ? service.modalSaveTemplate.openModalHandling()
                                    : service.submitTemplate()
                            }}
                            isDisabled={service.isDisable}
                        />
                    </div>
                </div>
            )}
            <SaveTemplate
                modalService={service.modalSaveTemplate}
                onConfirm={service.submitTemplate}
                dashboard_type={dashboard_type}
            />
            <CancelConfirmation
                modalService={service.modalCancelConfirmation}
            />
        </div>
    )
}
