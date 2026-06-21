import { Button, DropdownAsync } from 'loglines-component'
import useFilter from './filter.service'
import DashboardFilterOverlay from './chart-filter/chart-filter-overlay.component'
import LayoutTransitionOverlay from './layout-transition/layout-transition-overlay.component'
import { FormDropdown } from 'loglines-component'
import { year } from 'common/dropdown/dropdown.static'
import { IDropdownItem } from 'components/dropdown/dropdown.interface'
import TemplateSettingsOverlay from './template-settings/template-settings-overlay.component'
import { useTranslation } from 'react-i18next'

const Filter = () => {
    const {
        filterOverlay,
        setFilterTypes,
        handleOnChangeYear,
        loadVesselNameOptions,
        loadVesselTypeOptions,
        loadVesselManagerOptions,
        loadShipyardOptions,
        loadSuperintendentOptions,
        loadFleetGroupOptions,
        loadSisterVesselOptions,
        setFieldValue,
        filterItemSelected,
        incrementKeyExcept,
        dropdownKeys,
        transitionOverlay,
        filterTypeItems,
        mode,
        resetVesselNameInputSearch,
    } = useFilter()
    const {
        fleetGroup,
        vesselName,
        vesselType,
        vesselManager,
        shipyard,
        superintendent,
        sisterGroup,
    } = filterItemSelected

    const { t, i18n } = useTranslation()
    return (
        <div className="w-full flex flex-row gap-[10px] px-5">
            <div className="flex flex-row gap-[10px] py-1 my-[1px] pt-4">
                {/* <FormDropdown
                    parentDivClassname="flex-grow"
                    placeholder={t('form.select_here')}
                    label="Dashboard Type"
                    className="w-[190px] 3k:w-[220px] 3k:text-[18px] text-[14px] font-light"
                    options={dashboardType}
                    isSearchable
                    name={'dashboard_type'}
                    variant="yansen-default"
                    maxMenuHeight={150}
                    heightInput={window.innerWidth >= 2880 ? 50 : 40}
                    onClick={handleOnChangeDashboardType}
                    disabled={mode === 'editor'}
                /> */}
                <FormDropdown
                    parentDivClassname="flex-grow"
                    placeholder={t('form.select_here')}
                    label={t('form.year')}
                    className="w-[190px] 3k:w-[220px] 3k:text-[18px] text-[14px] font-light"
                    heightInput={window.innerWidth! >= 2880 ? 50 : 40}
                    options={year}
                    isSearchable={true}
                    name={'year'}
                    onClick={handleOnChangeYear}
                    disabled={mode === 'editor'}
                />
                <Button
                    onClick={() => {
                        transitionOverlay.toggleOverlayHandling()
                    }}
                    variant="yansen-secondary"
                    icon="ri-layout-line text-size-XL 3k:text-size-3K"
                    className={`hidden w-[44px] 3k:w-[54px] ${
                        transitionOverlay.isOverlayOpen
                            ? 'bg-[--yansen-blue-v6] border-[--yansen-blue-v3] text-[--yansen-blue-v3]'
                            : ''
                    }`}
                    isDisabled={mode === 'editor'}
                />
                <Button
                    onClick={() => {
                        filterOverlay.toggleOverlayHandling()
                    }}
                    variant="yansen-secondary"
                    icon="ri-filter-2-line text-size-XL 3k:text-size-3K"
                    className={`w-[44px] 3k:w-[54px] ${
                        filterOverlay.isOverlayOpen
                            ? 'bg-[--yansen-blue-v6] border-[--yansen-blue-v3] text-[--yansen-blue-v3]'
                            : ''
                    }`}
                    isDisabled={mode === 'editor'}
                />
            </div>
            <div className="h-full border-l mx-[10px]" />

            <div className="overflow-x-auto 3k:overflow-x-visible max-w-full py-1 pt-4 mr-[10px]">
                <div className="flex flex-nowrap gap-[10px] min-w-max my-[1px]">
                    {filterTypeItems?.some(
                        (item) => item.value === 'fleetGroup',
                    ) && (
                        <DropdownAsync
                            selectedLabel={
                                i18n.language === 'en'
                                    ? undefined
                                    : t('form.selected_item')
                            }
                            key={`fleetGroup-${dropdownKeys.fleetGroup}`}
                            menuPosition={
                                window.innerWidth >= 2880 ? 'absolute' : 'fixed'
                            }
                            isAsync
                            isClearable
                            isSearchable
                            isMultiSelect
                            defaultOptions
                            label={t('form.fleet_group')}
                            placeholder={t('form.select_here')}
                            parentDivClassname="flex-grow"
                            loadOptions={loadFleetGroupOptions}
                            value={fleetGroup}
                            onClick={(item: unknown) => {
                                incrementKeyExcept('fleetGroup')
                                const dropdownItem = item as IDropdownItem[]
                                setFieldValue(
                                    'filterItemSelected.fleetGroup',
                                    dropdownItem,
                                )
                                setFieldValue(
                                    'filterValueSelected.fleetGroup',
                                    dropdownItem.map((item) => item.value),
                                )
                            }}
                            className="w-[190px] 3k:w-[220px] 3k:text-[18px] text-[14px] font-light"
                            heightInput={window.innerWidth >= 2880 ? 50 : 40}
                            disabled={mode === 'editor'}
                        />
                    )}
                    {filterTypeItems?.some(
                        (item) => item.value === 'vesselName',
                    ) && (
                        <DropdownAsync
                            selectedLabel={
                                i18n.language === 'en'
                                    ? undefined
                                    : t('form.selected_item')
                            }
                            key={`vesselName-${dropdownKeys.vesselName}`}
                            menuPosition={
                                window.innerWidth >= 2880 ? 'absolute' : 'fixed'
                            }
                            isAsync
                            isClearable
                            isSearchable
                            isMultiSelect
                            defaultOptions
                            label={t('form.vessel_name')}
                            placeholder={t('form.select_here')}
                            parentDivClassname="flex-grow"
                            loadOptions={loadVesselNameOptions}
                            value={vesselName}
                            onClick={(item: unknown) => {
                                incrementKeyExcept('vesselName')
                                const dropdownItem = item as IDropdownItem[]
                                setFieldValue(
                                    'filterItemSelected.vesselName',
                                    dropdownItem,
                                )
                                setFieldValue(
                                    'filterValueSelected.vesselName',
                                    dropdownItem.map((item) => item.value),
                                )
                            }}
                            onInputChange={(value) =>
                                !value && resetVesselNameInputSearch()
                            }
                            className="w-[190px] 3k:w-[220px] 3k:text-[18px] text-[14px] font-light"
                            heightInput={window.innerWidth! >= 2880 ? 50 : 40}
                            disabled={mode === 'editor'}
                        />
                    )}
                    {filterTypeItems?.some(
                        (item) => item.value === 'vesselType',
                    ) && (
                        <DropdownAsync
                            selectedLabel={
                                i18n.language === 'en'
                                    ? undefined
                                    : t('form.selected_item')
                            }
                            key={`vesselType-${dropdownKeys.vesselType}`}
                            menuPosition={
                                window.innerWidth >= 2880 ? 'absolute' : 'fixed'
                            }
                            isAsync
                            isClearable
                            isSearchable
                            isMultiSelect
                            defaultOptions
                            label={t('form.vessel_type')}
                            placeholder={t('form.select_here')}
                            parentDivClassname="flex-grow"
                            loadOptions={loadVesselTypeOptions}
                            value={vesselType}
                            onClick={(item: unknown) => {
                                incrementKeyExcept('vesselType')
                                const dropdownItem = item as IDropdownItem[]
                                setFieldValue(
                                    'filterItemSelected.vesselType',
                                    dropdownItem,
                                )
                                setFieldValue(
                                    'filterValueSelected.vesselType',
                                    dropdownItem.map((item) => item.value),
                                )
                            }}
                            className="w-[190px] 3k:w-[220px] 3k:text-[18px] text-[14px] font-light"
                            heightInput={window.innerWidth! >= 2880 ? 50 : 40}
                            disabled={mode === 'editor'}
                        />
                    )}
                    {filterTypeItems?.some(
                        (item) => item.value === 'vesselManager',
                    ) && (
                        <DropdownAsync
                            selectedLabel={
                                i18n.language === 'en'
                                    ? undefined
                                    : t('form.selected_item')
                            }
                            key={`vesselManager-${dropdownKeys.vesselManager}`}
                            menuPosition={
                                window.innerWidth >= 2880 ? 'absolute' : 'fixed'
                            }
                            isAsync
                            isClearable
                            isSearchable
                            isMultiSelect
                            defaultOptions
                            label={t('form.vessel_manager')}
                            placeholder={t('form.select_here')}
                            parentDivClassname="flex-grow"
                            loadOptions={loadVesselManagerOptions}
                            value={vesselManager}
                            onClick={(item: unknown) => {
                                incrementKeyExcept('vesselManager')
                                const dropdownItem = item as IDropdownItem[]
                                setFieldValue(
                                    'filterItemSelected.vesselManager',
                                    dropdownItem,
                                )
                                setFieldValue(
                                    'filterValueSelected.vesselManager',
                                    dropdownItem.map((item) => item.value),
                                )
                            }}
                            className="w-[190px] 3k:w-[220px] 3k:text-[18px] text-[14px] font-light"
                            heightInput={window.innerWidth! >= 2880 ? 50 : 40}
                            disabled={mode === 'editor'}
                        />
                    )}
                    {filterTypeItems?.some(
                        (item) => item.value === 'superintendent',
                    ) && (
                        <DropdownAsync
                            selectedLabel={
                                i18n.language === 'en'
                                    ? undefined
                                    : t('form.selected_item')
                            }
                            key={`superintendent-${dropdownKeys.superintendent}`}
                            menuPosition={
                                window.innerWidth >= 2880 ? 'absolute' : 'fixed'
                            }
                            isAsync
                            isClearable
                            isSearchable
                            isMultiSelect
                            defaultOptions
                            label={t('form.superintendent')}
                            placeholder={t('form.select_here')}
                            parentDivClassname="flex-grow"
                            loadOptions={loadSuperintendentOptions}
                            value={superintendent}
                            onClick={(item: unknown) => {
                                incrementKeyExcept('superintendent')
                                const dropdownItem = item as IDropdownItem[]
                                setFieldValue(
                                    'filterItemSelected.superintendent',
                                    dropdownItem,
                                )
                                setFieldValue(
                                    'filterValueSelected.superintendent',
                                    dropdownItem.map((item) => item.value),
                                )
                            }}
                            className="w-[190px] 3k:w-[220px] 3k:text-[18px] text-[14px] font-light"
                            heightInput={window.innerWidth! >= 2880 ? 50 : 40}
                            disabled={mode === 'editor'}
                        />
                    )}
                    {filterTypeItems?.some(
                        (item) => item.value === 'shipyard',
                    ) && (
                        <DropdownAsync
                            selectedLabel={
                                i18n.language === 'en'
                                    ? undefined
                                    : t('form.selected_item')
                            }
                            key={`shipyard-${dropdownKeys.shipyard}`}
                            menuPosition={
                                window.innerWidth >= 2880 ? 'absolute' : 'fixed'
                            }
                            isAsync
                            isClearable
                            isSearchable
                            isMultiSelect
                            defaultOptions
                            label={t('form.shipyard')}
                            placeholder={t('form.select_here')}
                            parentDivClassname="flex-grow"
                            loadOptions={loadShipyardOptions}
                            value={shipyard}
                            onClick={(item: unknown) => {
                                incrementKeyExcept('shipyard')
                                const dropdownItem = item as IDropdownItem[]
                                setFieldValue(
                                    'filterItemSelected.shipyard',
                                    dropdownItem,
                                )
                                setFieldValue(
                                    'filterValueSelected.shipyard',
                                    dropdownItem.map((item) => item.value),
                                )
                            }}
                            className="w-[190px] 3k:w-[220px] 3k:text-[18px] text-[14px] font-light"
                            heightInput={window.innerWidth! >= 2880 ? 50 : 40}
                            disabled={mode === 'editor'}
                        />
                    )}

                    {filterTypeItems?.some(
                        (item) => item.value === 'sisterGroup',
                    ) && (
                        <DropdownAsync
                            selectedLabel={
                                i18n.language === 'en'
                                    ? undefined
                                    : t('form.selected_item')
                            }
                            key={`sisterGroup-${dropdownKeys.sisterGroup}`}
                            menuPosition={
                                window.innerWidth >= 2880 ? 'absolute' : 'fixed'
                            }
                            isAsync
                            isClearable
                            isSearchable
                            isMultiSelect
                            defaultOptions
                            label={t('form.sister_group')}
                            placeholder={t('form.select_here')}
                            parentDivClassname="flex-grow"
                            loadOptions={loadSisterVesselOptions}
                            value={sisterGroup}
                            onClick={(item: unknown) => {
                                incrementKeyExcept('sisterGroup')
                                const dropdownItem = item as IDropdownItem[]
                                setFieldValue(
                                    'filterItemSelected.sisterGroup',
                                    dropdownItem,
                                )
                                setFieldValue(
                                    'filterValueSelected.sisterGroup',
                                    dropdownItem.map((item) => item.value),
                                )
                            }}
                            className="w-[190px] 3k:w-[220px] 3k:text-[18px] text-[14px] font-light"
                            heightInput={window.innerWidth! >= 2880 ? 50 : 40}
                            disabled={mode === 'editor'}
                        />
                    )}
                </div>
            </div>
            <div className="flex flex-row gap-[10px] py-1 my-[1px] ml-auto pt-4 border-l pl-[20px]">
                <TemplateSettingsOverlay />
            </div>

            <DashboardFilterOverlay
                filterOverlayService={filterOverlay}
                onFilterSubmit={(data) => {
                    setFilterTypes(data.filter_type)
                }}
            />
            <LayoutTransitionOverlay
                filterOverlayService={transitionOverlay}
                onFilterSubmit={() => {}}
            />
        </div>
    )
}

export default Filter
