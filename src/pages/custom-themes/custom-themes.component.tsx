import { FormikProvider } from 'formik'
import useCustomThemes from './custom-themes.service'
import {
    Button,
    FormDropdown,
    IDropdownItem,
    Spinner,
} from 'loglines-component'
import { chartTypeOptions } from './custom-themes.static'
import { useTranslation } from 'react-i18next'
import InputColor from 'components/input-color/input-color.component'
import { chartStyleComponents } from 'pages/dashboard/component/chart-section/chart-section.static'
import { useNavigate } from 'react-router-dom'
import ActionConfirmation from './components/modal/action-confirmation.component'
import ActionButton from './components/action/action-button.component'
import RenameTheme from './components/modal/rename/rename.component'
import { ITheme } from 'repository/interface/theme.interface'
import { hexToRgba, hexToRgbOnly } from 'common/common.service'

const CustomThemes = () => {
    const { t } = useTranslation()
    const {
        formik,
        settingOptionOverlay,
        optionList,
        actionName,
        modalActionConfirmation,
        modalRenameTemplate,
        setActionName,
        chartThemeData,
        loading,
        chartThemeDetail,
        setChartThemeDetail,
        getThemeDropdown,
    } = useCustomThemes()
    const formikValues = formik.values
    const navigate = useNavigate()

    return (
        <>
            <FormikProvider value={formik}>
                {loading ? (
                    <div className={`grid-cols-1`}>
                        <div className="w-full flex items-center justify-center h-[calc(100vh-70px)]">
                            <Spinner />
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="flex flex-col md:flex-row divide-x h-[calc(100vh-8rem)] 4k:h-[calc(100vh-54.3rem)] 3k:h-[calc(100vh-43rem)] overflow-y-scroll">
                            <div className="md:w-6/12 lg:w-4/12 xl:w-3/12 divide-y [&>*]:p-5">
                                <div className="text-xl">
                                    {t(
                                        'customise_chart_palette.chart_configuration',
                                    )}
                                </div>
                                <div>
                                    <FormDropdown
                                        name="chartType"
                                        label={t('form.chart_type_preview')}
                                        className="3k:text-[18px] text-[14px] font-light"
                                        options={chartTypeOptions(t)}
                                    />
                                    <FormDropdown
                                        disabled={
                                            actionName === 'create' ||
                                            actionName === 'edit'
                                        }
                                        name="chartTheme.name"
                                        label={t('form.chart_theme')}
                                        className="3k:text-[18px] text-[14px] font-light"
                                        options={chartThemeData}
                                        additionalOnClick={(option) => {
                                            const dropdownItem =
                                                option as IDropdownItem<ITheme>
                                            formik.setFieldValue(
                                                'chartTheme.name',
                                                dropdownItem?.value,
                                            )
                                            formik.setFieldValue(
                                                'themeName',
                                                dropdownItem?.additionalData
                                                    ?.themeName,
                                            )
                                            setChartThemeDetail(
                                                dropdownItem.additionalData,
                                            )

                                            if (dropdownItem.value === -1) {
                                                const colors = [
                                                    hexToRgba('#ffffff'),
                                                    hexToRgba('#ffffff'),
                                                    hexToRgba('#ffffff'),
                                                    hexToRgba('#ffffff'),
                                                    hexToRgba('#ffffff'),
                                                ]
                                                const tempColors = [
                                                    hexToRgbOnly('#ffffff'),
                                                    hexToRgbOnly('#ffffff'),
                                                    hexToRgbOnly('#ffffff'),
                                                    hexToRgbOnly('#ffffff'),
                                                    hexToRgbOnly('#ffffff'),
                                                ]
                                                setActionName('create')
                                                formik.setFieldValue(
                                                    'chartTheme.colors',
                                                    colors,
                                                )
                                                formik.setFieldValue(
                                                    'tempColors',
                                                    tempColors,
                                                )
                                            } else {
                                                const colors = [
                                                    hexToRgba(
                                                        dropdownItem
                                                            .additionalData
                                                            ?.color1!,
                                                    ),
                                                    hexToRgba(
                                                        dropdownItem
                                                            .additionalData
                                                            ?.color2!,
                                                    ),
                                                    hexToRgba(
                                                        dropdownItem
                                                            .additionalData
                                                            ?.color3!,
                                                    ),
                                                    hexToRgba(
                                                        dropdownItem
                                                            .additionalData
                                                            ?.color4!,
                                                    ),
                                                    hexToRgba(
                                                        dropdownItem
                                                            .additionalData
                                                            ?.color5!,
                                                    ),
                                                ]

                                                const tempColors = [
                                                    hexToRgbOnly(
                                                        dropdownItem
                                                            .additionalData
                                                            ?.color1!,
                                                    ),
                                                    hexToRgbOnly(
                                                        dropdownItem
                                                            .additionalData
                                                            ?.color2!,
                                                    ),
                                                    hexToRgbOnly(
                                                        dropdownItem
                                                            .additionalData
                                                            ?.color3!,
                                                    ),
                                                    hexToRgbOnly(
                                                        dropdownItem
                                                            .additionalData
                                                            ?.color4!,
                                                    ),
                                                    hexToRgbOnly(
                                                        dropdownItem
                                                            .additionalData
                                                            ?.color5!,
                                                    ),
                                                ]

                                                formik.setFieldValue(
                                                    'chartTheme.colors',
                                                    colors,
                                                )
                                                formik.setFieldValue(
                                                    'tempColors',
                                                    tempColors,
                                                )
                                            }
                                        }}
                                    />
                                    {Array.from({ length: 5 }).map(
                                        (_, index) => (
                                            <InputColor
                                                key={index}
                                                name={`chartTheme.colors.${index}`}
                                                label={t(
                                                    'customise_chart_palette.color',
                                                    {
                                                        index: index + 1,
                                                    },
                                                )}
                                                className="3k:text-[18px] text-[14px] font-light"
                                                chartThemeDetail={
                                                    chartThemeDetail
                                                }
                                                actionName={actionName}
                                                index={index}
                                                form={formik}
                                            />
                                        ),
                                    )}
                                </div>
                            </div>
                            {/* col 2 */}
                            <div className="flex flex-col md:w-6/12 lg:w-4/12 xl:w-3/12 divide-y border border-r sm:min-h-[calc(100vh)]">
                                <div className="text-xl p-5 border-r">
                                    {t('customise_chart_palette.preview')}
                                </div>
                                <div className="flex flex-col h-full border-r">
                                    <div
                                        className={`w-full 
                                 h-full 
                                 [&>div>.h-9]:!left-0 
                                 [&>div>.h-9]:!top-0 
                                 [&>div>.h-9]:!w-full 
                                 [&>div>.recharts-responsive-container]:absolute 
                                 `}
                                    >
                                        {chartStyleComponents[
                                            formikValues.chartType
                                        ].render({
                                            barSize: 20,
                                            sectionIdx: 0,
                                            isLoading: false,
                                            chartLabels: true,
                                            kpiTypeChart: 'kpi',
                                        })}
                                    </div>
                                    <div
                                        className={`w-full 
                                       h-full 
                                 [&>div>.h-9]:!left-0 
                                 [&>div>.h-9]:!top-0 
                                 [&>div>.h-9]:!w-full 
                                 [&>div>.recharts-responsive-container]:absolute 
                                 [&>div>p>.-translate-y-1/2]:!hidden
                                bg-[#282828] 
                                 dark-theme
                                 [&_div]:bg-[#282828]
                                `}
                                    >
                                        {chartStyleComponents[
                                            formikValues.chartType
                                        ].render({
                                            barSize: 20,
                                            sectionIdx: 0,
                                            isLoading: false,
                                            chartLabels: true,
                                            kpiTypeChart: 'kpi',
                                        })}
                                    </div>
                                </div>
                            </div>
                            <div className="hidden lg:w-4/12 p-5 xl:w-6/12"></div>
                        </div>
                        <div className="mt-auto  px-5 border-t">
                            {(actionName === null ||
                                actionName === 'rename' ||
                                actionName === 'delete' ||
                                actionName === 'default') && (
                                <div className="py-3 sm:py-2 flex sm:flex-wrap justify-between gap-2">
                                    <Button
                                        className="w-32 3k:w-[90px] 3k:!text-size-L text-size-M font-light"
                                        variant="yansen-secondary"
                                        label={t('button.back')}
                                        onClick={() => {
                                            navigate('/')
                                        }}
                                    />
                                    <ActionButton
                                        actionName={actionName}
                                        optionList={optionList}
                                        settingOptionOverlay={
                                            settingOptionOverlay
                                        }
                                    />
                                </div>
                            )}
                            {(actionName === 'edit' ||
                                actionName === 'create') && (
                                <div className="-mx-5 p-3 sm:py-2 flex sm:flex-wrap justify-between items-center gap-2">
                                    <span className="text-[#909BAF] text-size-MS 3k:text-[20px] font-light">
                                        {t(
                                            'dashboard.save_palette_confirmation',
                                        )}
                                    </span>
                                    <div className="flex flex-row gap-[10px]">
                                        <Button
                                            className="w-32 3k:w-[90px] 3k:!text-size-L text-size-M font-light"
                                            variant="yansen-secondary"
                                            label={t('button.cancel')}
                                            onClick={() => {
                                                if (actionName === 'create') {
                                                    getThemeDropdown()
                                                }
                                                setActionName(null)
                                            }}
                                        />
                                        <Button
                                            className="w-32 3k:w-[90px] 3k:!text-size-L text-size-M font-light"
                                            variant="yansen-secondary"
                                            label={t('button.save')}
                                            onClick={() => {
                                                modalRenameTemplate.openModalHandling()
                                            }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </>
                )}
                <ActionConfirmation
                    modalService={modalActionConfirmation}
                    actionName={actionName}
                    setActionName={setActionName}
                />
                <RenameTheme
                    modalService={modalRenameTemplate}
                    actionName={actionName}
                />
            </FormikProvider>
        </>
    )
}

export default CustomThemes
