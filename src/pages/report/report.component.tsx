import useReport from './report.service'
import { Button, FormDropdown } from 'loglines-component'
import { FormikProvider } from 'formik'
import { fileType, year } from 'common/dropdown/dropdown.static'
import { useTranslation } from 'react-i18next'

const Report = () => {
    const { dashboardTypeOptions, errors, formik, isSubmitting, touched } =
        useReport()
    const { t } = useTranslation()
    return (
        <FormikProvider value={formik}>
            <div className="container-global flex flex-col h-[calc(100vh-8rem)] 3k:max-h-[calc(100vh-43rem)] 4k:max-h-[calc(100vh-54.5rem)]">
                <div className="flex flex-col border-b p-[20px]">
                    <div className="flex flex-row pb-2.5 justify-between items-center">
                        <p className="text-size-M 3k:text-size-L font-light">
                            {t('report.report_filters')}
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-[10px]">
                        <div>
                            <FormDropdown
                                showErrorMessage={false}
                                placeholder={t('form.select_here')}
                                label={t('form.dashboard_type')}
                                parentDivClassName="!p-0 !m-0"
                                className="3k:text-[18px] text-[14px] font-light"
                                name="dashboard_type"
                                heightInput={
                                    window.innerWidth! >= 2880 ? 50 : 40
                                }
                                options={dashboardTypeOptions}
                            />
                            {errors.dashboard_type &&
                                touched.dashboard_type && (
                                    <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                        {errors.dashboard_type}
                                    </p>
                                )}
                        </div>
                        <div>
                            <FormDropdown
                                showErrorMessage={false}
                                placeholder={t('form.select_here')}
                                label={t('form.year')}
                                parentDivClassName="!p-0 !m-0"
                                className="3k:text-[18px] text-[14px] font-light"
                                name="year"
                                heightInput={
                                    window.innerWidth! >= 2880 ? 50 : 40
                                }
                                options={year}
                            />
                            {errors.year && touched.year && (
                                <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                    {errors.year}
                                </p>
                            )}
                        </div>
                        <div>
                            <FormDropdown
                                showErrorMessage={false}
                                placeholder={t('form.select_here')}
                                label={t('form.file_type')}
                                parentDivClassName="!p-0 !m-0"
                                className="3k:text-[18px] text-[14px] font-light"
                                name="file_type"
                                heightInput={
                                    window.innerWidth! >= 2880 ? 50 : 40
                                }
                                options={fileType(t)}
                            />
                            {errors.file_type && touched.file_type && (
                                <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 !mt-0">
                                    {errors.file_type}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-auto  px-5 border-t">
                <div className="-mx-5 p-3 sm:py-2 flex sm:flex-wrap justify-between gap-2 ">
                    <div className="flex gap-2 w-full sm:w-auto">
                        <Button
                            className="w-20 3k:w-[90px]  3k:!text-size-L text-size-M font-light ml-auto"
                            variant="yansen-primary"
                            label={t('button.export')}
                            onClick={() => {
                                formik.submitForm()
                            }}
                            isDisabled={isSubmitting}
                        />
                    </div>
                </div>
            </div>
        </FormikProvider>
    )
}

export default Report
