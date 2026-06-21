import { IUseModal, Overlay } from 'loglines-component'
import { IUseOverlay } from 'loglines-component'
import { authAccessSelector } from 'pages/login/login.slice'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { IAuth } from 'repository/interface/auth.interface'

const LayoutSettingsOverlay = ({
    filterOverlayService,
    handleToggleModal,
    modalConfrimReset,
    isResetDisabled,
}: {
    filterOverlayService: IUseOverlay
    handleToggleModal: () => void
    modalConfrimReset: IUseModal
    isResetDisabled: boolean
}) => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const auth: IAuth = useSelector(authAccessSelector)
    const role = auth?.data?.role

    const optionList = [
        {
            label: t('button.layout_configuration'),
            handling: handleToggleModal,
            role: ['Superadmin', 'Admin'],
            disable: false,
        },
        {
            label: t('button.customize_chart_palette'),
            handling: () => navigate('/dashboard/custom-themes'),
            role: ['Superadmin', 'Admin'],
            disable: role !== 'Superadmin',
        },
        {
            label: t('button.reset_chart_settings_to_default'),
            handling: modalConfrimReset.openModalHandling,
            role: ['Superadmin', 'Admin'],
            disable: isResetDisabled,
        },
    ]

    return (
        <Overlay
            overlayService={filterOverlayService}
            className="filter flex rounded-2xl mobile:!right-0 sm:!right-8 
    !right-[1rem] 3k:!right-[1rem] !top-[125px] 3k:!top-[155px] w-max overflow-hidden dark:!bg-[#282828] dark:border-[#4f4f4f]"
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

export default LayoutSettingsOverlay
