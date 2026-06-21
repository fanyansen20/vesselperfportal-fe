import useDashboardFilter from './chart-filter.service'
import { Button, IDropdownItem } from 'loglines-component'
import { FormikProvider } from 'formik'
import { FormDropdown } from 'loglines-component'
import { IFetchParams } from 'common/common.interface'
import { IUseOverlay } from 'loglines-component'
import { Toast } from 'components/toasts/toast/toast.component'
const DashboardFilter = ({
    onFilterSubmit,
    isLoading,
    filterOverlayService,
}: {
    isGenerateReport: boolean
    onFilterSubmit: (data: IFetchParams) => void
    isLoading?: boolean
    filterOverlayService: IUseOverlay
}) => {
    const {
        formik,
        initialDashboardFilter,
        selectedSeriesTypes,
        filterType,
        t,
        i18n,
    } = useDashboardFilter(onFilterSubmit, filterOverlayService)

    const getLabel = (type: string) => {
        return filterType.find((item) => item.value === type)?.label || type
    }
    return (
        <div className={`flex flex-col p-[10px] overflow-auto`}>
            <FormikProvider value={formik}>
                <div className=" w-full">
                    <FormDropdown
                        selectedLabel={
                            i18n.language === 'en'
                                ? undefined
                                : t('form.selected_item')
                        }
                        name="filter_type"
                        options={filterType}
                        label={t('form.filter_type')}
                        placeholder={t('form.select_here')}
                        isMultiSelect
                        isClearable={true}
                        isSearchable={true}
                        onClick={(dropdownItem) => {
                            const selectedItem = dropdownItem as IDropdownItem[]
                            const selectedFilterType = formik.values
                                .filter_type as string[]

                            const clickedFilterTypeValue =
                                selectedFilterType.find(
                                    (filterType) =>
                                        !selectedItem
                                            .map((item) => item.value)
                                            .includes(filterType),
                                )

                            // Check if series type is still selected on chart settings
                            if (
                                clickedFilterTypeValue &&
                                selectedSeriesTypes.some(
                                    (type) => type === clickedFilterTypeValue,
                                )
                            ) {
                                Toast({
                                    type: 'error-2',
                                    header: t('validation.filter_removed'),
                                    message: t(
                                        'validation.filter_removed_desc',
                                    ),
                                })
                            } else {
                                formik.setFieldValue(
                                    'filter_type',
                                    selectedItem.map((item) => item.value),
                                )
                            }
                            formik.setFieldValue(
                                'selectedFilterTypeItems',
                                selectedItem,
                            )
                        }}
                        heightInput={window.innerWidth! >= 2880 ? 50 : 40}
                        className="3k:text-[18px] text-[14px] font-light"
                        menuPosition={
                            window.innerWidth >= 2880 ? 'absolute' : 'fixed'
                        }
                        // menuPortalTarget={document.body}
                    />

                    {formik.values.filter_type &&
                    formik.values.filter_type.length > 0 ? (
                        <div className="w-full p-2 themes-bg-chalkwhite-v3 border-[1px] rounded flex flex-row flex-wrap gap-1 mb-[10px] dark:!bg-[#353535]">
                            {formik.values.filter_type.map((type, idx) => (
                                <div
                                    key={idx}
                                    className="rounded-sm border-[1px] flex flex-row items-center bg-white dark:bg-[#282828] w-fit px-[6px] gap-[10px]"
                                >
                                    <p className="text-[12px] 3k:text-[16px]">
                                        {getLabel(type)}
                                    </p>
                                    <div
                                        className="ri-close-line text-[16px] 3k:text-[26px] cursor-pointer"
                                        onClick={() => {
                                            // Check if series type is still selected on chart settings
                                            if (
                                                selectedSeriesTypes.includes(
                                                    type,
                                                )
                                            ) {
                                                Toast({
                                                    type: 'error-2',
                                                    header: t(
                                                        'validation.filter_removed',
                                                    ),
                                                    message: t(
                                                        'validation.filter_removed_desc',
                                                    ),
                                                })
                                            } else {
                                                formik.setFieldValue(
                                                    'filter_type',
                                                    formik.values.filter_type!.filter(
                                                        (item) => item !== type,
                                                    ),
                                                )

                                                formik.setFieldValue(
                                                    'selectedFilterTypeItems',
                                                    formik.values.selectedFilterTypeItems?.filter(
                                                        (item: IDropdownItem) =>
                                                            item.value !== type,
                                                    ),
                                                )
                                            }
                                        }}
                                    ></div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <></>
                    )}
                </div>

                {/* Button For Filter */}
                <div>
                    <div className="-mx-[10px] border-b border-gray-40 mt-1"></div>
                    <div className="w-full flex gap-5 pt-[10px]">
                        <div className="flex flex-row gap-1 w-full">
                            <Button
                                onClick={async () => {
                                    formik.setValues(initialDashboardFilter)
                                }}
                                label={t('button.reset')}
                                variant="yansen-secondary"
                                className="3k:!text-size-L text-size-M font-light"
                                isDisabled={
                                    !formik.values.filter_type ||
                                    formik.values.filter_type.length === 0
                                }
                            />
                            <Button
                                onClick={async () => {
                                    filterOverlayService.closeOverlayHandling()
                                }}
                                label={t('button.cancel')}
                                variant="yansen-secondary"
                                className="3k:!text-size-L text-size-M font-light"
                            />
                        </div>
                        <Button
                            onClick={() => {
                                formik.submitForm()
                            }}
                            label={t('button.apply_changes')}
                            variant="yansen-primary"
                            className="3k:!text-size-L text-size-M font-light !w-52 3k:!w-64"
                        />
                    </div>
                </div>
            </FormikProvider>
        </div>
    )
}

export default DashboardFilter
