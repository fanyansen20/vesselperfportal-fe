import { FormDropdown, IDropdownItem, Toggle } from 'loglines-component'
import useSettings from './settings.service'
import { FormikProvider } from 'formik'
import { languageOptions } from './settings.static'
import './settings.style.css'
import i18n from 'config/config-i18n.service'

const Settings = () => {
    const {
        formik,
        handleNotification,
        handleVisualPreference,
        handleChangeLanguage,
        handleChartLabels,
        handleAutoscroll,
        autoscroll,
        t,
        notification,
        chartLabels,
    } = useSettings()
    const isEnable = formik.values.visualPreference === 'light'

    return (
        <FormikProvider value={formik}>
            <div className="flex flex-col w-full">
                {/* Visual Preferences */}
                <div className="flex flex-col gap-2.5">
                    <span className="text-base gap-2.5 p-5 border-b">
                        {t('setting.visual_preference')}
                    </span>
                    <div className="flex flex-col-reverse md:flex-row p-5 gap-5">
                        <div className="flex">
                            <Toggle
                                isEnable={isEnable}
                                parentClassName="w-full !bg-[--loglines-white] !border-[--yansen-gray-v2] !border-[1px] rounded-[4px] md:w-[296px] w-full h-[48px]"
                                btnClassName="flex flex-wrap content-around h-full"
                                lableEnable={t('setting.light')}
                                lableDisable={t('setting.dark')}
                                classActive="!bg-[--yansen-blue-v1] !text-[--yansen-blue-v3]"
                                classNotActive="dark:!text-[--yansen-gray-v2]"
                                onChange={handleVisualPreference}
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl">
                                {t('setting.display_modes')}
                            </span>
                            <span className="text-sm font-light">
                                {t('setting.display_modes_desc')}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Portal Preferences */}
                <div className="flex flex-col gap-2.5">
                    <span className="text-base gap-2.5 p-5 border-b">
                        {t('setting.portal_preferences')}
                    </span>
                    <div className="flex flex-col-reverse md:flex-row px-5 gap-5 mt-4">
                        <div className="flex">
                            <FormDropdown
                                name="language"
                                options={languageOptions}
                                parentDivClassName="flex flex-wrap content-evenly w-full h-full !mb-0 language-dropdown md:w-[296px] w-full"
                                onClick={(option) => {
                                    const dropdownItem = option as IDropdownItem

                                    handleChangeLanguage(
                                        dropdownItem.value?.toString(),
                                    )
                                }}
                                value={languageOptions.find(
                                    (opt) => opt.value === i18n.language,
                                )}
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl">
                                {t('setting.language_selection')}
                            </span>
                            <span className="text-sm font-light">
                                {t('setting.language_selection_desc')}
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col-reverse md:flex-row px-5 gap-5">
                        <div className="flex">
                            <Toggle
                                parentClassName="w-full !bg-[--loglines-white] !border-[--yansen-gray-v2] !border-[1px] rounded-[4px] md:w-[296px] w-full h-[48px]"
                                btnClassName="flex flex-wrap content-around h-full"
                                lableEnable={t('setting.enable')}
                                lableDisable={t('setting.disable')}
                                classActive="!bg-[--yansen-blue-v1] !text-[--yansen-blue-v3]"
                                classNotActive="dark:!text-[--yansen-gray-v2]"
                                onChange={handleNotification}
                                isEnable={notification}
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl">
                                {t('setting.notification')}
                            </span>
                            <span className="text-sm font-light">
                                {t('setting.notification_desc')}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Portal Preferences */}
                <div className="flex flex-col gap-2.5 mt-5">
                    <span className="text-base gap-2.5 p-5 border-b">
                        {t('setting.layout_preferences')}
                    </span>
                    <div className="flex flex-col gap-2.5 mt-5">
                        <div className="flex flex-col-reverse md:flex-row px-5 gap-5">
                            <div className="flex">
                                <Toggle
                                    parentClassName="w-full !bg-[--loglines-white] !border-[--yansen-gray-v2] !border-[1px] rounded-[4px] md:w-[296px] w-full h-[48px]"
                                    btnClassName="flex flex-wrap content-around h-full"
                                    lableEnable={t('setting.enable')}
                                    lableDisable={t('setting.disable')}
                                    classActive="!bg-[--yansen-blue-v1] !text-[--yansen-blue-v3]"
                                    classNotActive="dark:!text-[--yansen-gray-v2]"
                                    onChange={handleAutoscroll}
                                    isEnable={
                                        autoscroll === undefined
                                            ? false
                                            : autoscroll
                                    }
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl">
                                    {t('setting.autoscroll')}
                                </span>
                                <span className="text-sm font-light">
                                    {t('setting.autoscroll_desc')}
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col-reverse md:flex-row px-5 gap-5">
                            <div className="flex">
                                <Toggle
                                    parentClassName="w-full !bg-[--loglines-white] !border-[--yansen-gray-v2] !border-[1px] rounded-[4px] md:w-[296px] w-full h-[48px]"
                                    btnClassName="flex flex-wrap content-around h-full"
                                    lableEnable={t('setting.enable')}
                                    lableDisable={t('setting.disable')}
                                    classActive="!bg-[--yansen-blue-v1] !text-[--yansen-blue-v3]"
                                    classNotActive="dark:!text-[--yansen-gray-v2]"
                                    onChange={handleChartLabels}
                                    isEnable={
                                        chartLabels === undefined
                                            ? false
                                            : chartLabels
                                    }
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl">
                                    {t('setting.chartLabels')}
                                </span>
                                <span className="text-sm font-light">
                                    {t('setting.chartLabels_desc')}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </FormikProvider>
    )
}

export default Settings
