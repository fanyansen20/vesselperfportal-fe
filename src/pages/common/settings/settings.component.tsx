import { Dropdown } from 'loglines-component'
import { Toggle } from 'loglines-component'
import { useThemes } from './settings.services'
import { IDropdownItem } from 'loglines-component'

export default function Settings() {
    const { themes, selectedThemes, themesChangesHandling } = useThemes()
    const borderComponent = <div className={`border-b`}></div>

    return (
        <div className="flex flex-col rounded-lg shadow-md themes-bg-white container-global content-full-height">
            <div className="overflow-auto">
                {/* Visual Preferences */}
                <div className="p-4">Visual Preferences</div>
                {borderComponent}
                <div className="flex flex-col gap-y-2 py-4">
                    {/* <div className="flex w-[70%] gap-x-4 px-4">
                        <div className="w-[35%]">
                            <Toggle
                                lableEnable={t('additional.light')}
                                lableDisable={t('additional.dark')}
                            />
                        </div>
                        <div className="w-full">
                            <div className="text-size-S">
                                {t('settings.title1')}
                            </div>
                            <div className="text-size-XS 3k:text-size-M leading-none">
                                {t('settings.subTitle1')}
                            </div>
                        </div>
                    </div> */}
                    {/* <div className="flex w-[70%] gap-x-4 px-4">
                        <div className="w-[35%]">
                            <Dropdown
                                options={typographySize}
                                defaultValue={[typographySize[1]]}
                            />
                        </div>
                        <div className="w-full">
                            <div className="text-size-S">Typography Size</div>
                            <div className="text-size-XS 3k:text-size-M leading-none">
                                Adjust your prefered timezones, this will modify
                                all of the time and dates in the portal.
                            </div>
                        </div>
                    </div> */}
                    <div className="flex w-[70%] gap-x-4 px-4">
                        <div className="w-[35%]">
                            <Dropdown
                                options={themes}
                                placeholder="Select Available Reports"
                                value={selectedThemes}
                                onClick={(val) => {
                                    if (!val) return
                                    const _value = val as IDropdownItem
                                    themesChangesHandling(_value)
                                }}
                                className="3k:text-[18px] text-[14px] font-light"
                                heightInput={
                                    window.innerWidth! >= 2880 ? 50 : 40
                                }
                            />
                        </div>
                        <div className="w-full">
                            <div className="text-size-S">Display Modes</div>
                            <div className="text-size-XS 3k:text-size-M leading-none">
                                Adjust your preferred timezones, this will
                                modify all of the time and dates in the portal.
                            </div>
                        </div>
                    </div>
                </div>

                {/* Portal Preferences */}
                {/* <div className="p-4">{t('settings.header2')}</div>
                {borderComponent}
                <div className="flex flex-col gap-y-2 pt-4">
                    <div className="flex w-[70%] gap-x-4 px-4">
                        <div className="w-[35%]">
                            <Dropdown
                                options={languageDropdown}
                                defaultValue={[selectedLanguageItem]}
                                onClick={(val) => {
                                    const _value = val as IDropdownItem
                                    i18n.changeLanguage(_value?.value as string)
                                }}
                            />
                        </div>
                        <div className="w-full">
                            <div className="text-size-S">
                                {t('settings.title3')}
                            </div>
                            <div className="text-size-XS 3k:text-size-M leading-none">
                                {t('settings.subTitle3')}
                            </div>
                        </div>
                    </div>
                    <div className="flex w-[70%] gap-x-4 px-4">
                        <div className="w-[35%]">
                            <Dropdown
                                options={timezonesList}
                                defaultValue={[timezonesList[0]]}
                            />
                        </div>
                        <div className="w-full">
                            <div className="text-size-S">
                                {' '}
                                {t('settings.title4')}
                            </div>
                            <div className="text-size-XS 3k:text-size-M leading-none">
                                {t('settings.subTitle4')}
                            </div>
                        </div>
                    </div>
                    <div className="flex w-[70%] gap-x-4 px-4">
                        <div className="w-[35%]">
                            <Toggle
                                lableEnable={t('additional.enable')}
                                lableDisable={t('additional.disable')}
                            />
                        </div>
                        <div className="w-full">
                            <div className="text-size-S">
                                {t('settings.title5')}
                            </div>
                            <div className="text-size-XS 3k:text-size-M leading-none">
                                {t('settings.subTitle5')}
                            </div>
                        </div>
                    </div>
                </div> */}
            </div>
        </div>
    )
}
