import { Button } from 'loglines-component'
import { Overlay } from 'loglines-component'
import { IUseOverlay } from 'loglines-component'
import { IActionName } from 'pages/custom-themes/custom-themes.interface'
import { useTranslation } from 'react-i18next'

const ActionButtonOverlay = ({
    filterOverlayService,
    optionList,
}: {
    filterOverlayService: IUseOverlay
    actionName: IActionName
    optionList: {
        label: string
        handling: () => void
        disable: boolean
    }[]
}) => {
    return (
        <Overlay
            overlayService={filterOverlayService}
            className="filter flex rounded-2xl mobile:!right-0 sm:!right-8 
    !right-[1rem] 3k:!right-[1rem] !bottom-[60px] 3k:!bottom-[90px] !w-[120px] overflow-hidden dark:!bg-[#282828] dark:border-[#4f4f4f]"
        >
            <div className="w-full">
                {optionList.map((opt, index) => (
                    <button
                        key={index}
                        className={`text-size-M 3k:text-size-L font-thin cursor-pointer block w-full text-left p-[4px] themes-bg-hover-blue-v6 themes-text-hover-brand-v4 dark:hover:!text-[--loglines-white] dark:disabled:!bg-[--loglines-gray-v6] px-2 whitespace-nowrap ${
                            opt.disable ? 'opacity-25 !cursor-not-allowed' : ''
                        }`}
                        onClick={() => opt.handling()}
                        disabled={opt.disable}
                    >
                        {opt.label}
                    </button>
                ))}
            </div>
        </Overlay>
    )
}

const ActionButton = ({
    settingOptionOverlay,
    optionList,
    actionName,
}: {
    settingOptionOverlay: IUseOverlay
    optionList: {
        label: never
        handling: () => void
        disable: boolean
    }[]
    actionName: IActionName
}) => {
    const { t } = useTranslation()

    return (
        <>
            <Button
                onClick={() => {
                    settingOptionOverlay.toggleOverlayHandling()
                }}
                className="w-32 3k:w-[90px] 3k:!text-size-L text-size-M font-light"
                variant="yansen-secondary"
                label={t('button.action')}
                isDisabled={settingOptionOverlay.isOverlayOpen}
            />

            <ActionButtonOverlay
                filterOverlayService={settingOptionOverlay}
                actionName={actionName}
                optionList={optionList}
            />
        </>
    )
}

export default ActionButton
