import { useEffect, useRef } from 'react'
import { Button, Spinner } from 'loglines-component'
import useTemplateSettingsOverlay from './template-settings-overlay.service'
import RightModal from 'components/right-modal/right-modal.component'
import './template-settings-overlay.style.css'
import LayoutSettingsOverlay from './layout-settings/layout-settings-overlay.component'
import ResetChartSettings from './layout-settings/modal/reset.component'
import RenameTemplate from './modal/rename/rename-template.component'
import { useTranslation } from 'react-i18next'

const TemplateSettingsOverlay = () => {
    const {
        isModalOpen,
        handleToggleModal,
        handleCloseModal,
        handleSelectTemplate,
        activeTemplate,
        setOpenMenuId,
        openMenuId,
        getTemplateMenu,
        handleOptionClick,
        handleCreateTemplate,
        handleUseTemplate,
        mode,
        settingOptionOverlay,
        modalConfrimReset,
        resetChartSettings,
        modalDuplicate,
        loadData,
        actionName,
        menuId,
        setIsModalOpen,
        template,
        loading,
        resetableChartTemplate,
    } = useTemplateSettingsOverlay()

    // option overlay
    const menuRef = useRef<HTMLDivElement | null>(null)
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setOpenMenuId(null)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [setOpenMenuId])

    // right modal
    const rightModalRef = useRef<HTMLDivElement | null>(null)
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                rightModalRef.current &&
                !rightModalRef.current.contains(event.target as Node)
            ) {
                if (!modalDuplicate.isModalOpen) {
                    setIsModalOpen(false)
                }
            }
        }

        if (isModalOpen) {
            document.addEventListener('mousedown', handleClickOutside)
        } else {
            document.removeEventListener('mousedown', handleClickOutside)
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [isModalOpen, modalDuplicate.isModalOpen])

    const { t } = useTranslation()

    return (
        <>
            <Button
                // onClick={() => handleToggleModal()}
                onClick={() => {
                    settingOptionOverlay.toggleOverlayHandling()
                }}
                variant="yansen-secondary"
                icon="ri-list-settings-line text-size-XL 3k:text-size-3K"
                className={`w-[44px] 3k:w-[54px] ${
                    // isModalOpen
                    settingOptionOverlay.isOverlayOpen
                        ? 'bg-[--yansen-blue-v6] border-[--yansen-blue-v3] text-[--yansen-blue-v3]'
                        : ''
                }`}
                isDisabled={mode == 'editor'}
            />

            <RightModal
                isSlideModal
                isModalOpen={isModalOpen}
                className="h-full md:w-1/4 mobile:min-w-0 md:min-w-[400px] dark:bg-[#282828]"
                // closeModalHandling={() => handleCloseModal()}
            >
                <div
                    ref={rightModalRef}
                    className="flex flex-col h-full justify-between divide-y"
                >
                    <div className="grid grid-cols-1 w-full divide-y">
                        <div className="flex flex-row  p-2.5 justify-between items-center">
                            <p className="text-size-M 3k:text-size-L font-normal">
                                {t('dashboard.list_of_template')}
                            </p>
                            <Button
                                className="3k:!text-size-L text-size-M font-light"
                                variant="yansen-secondary"
                                label={t('dashboard.create_template')}
                                icon="ri-add-fill text-[24px] 3k:text-[34px]"
                                onClick={() => handleCreateTemplate()}
                            />
                        </div>
                        <div className="h-[calc(100vh-120px)] 3k:h-[calc(100vh-670px)] 4k:h-[calc(100vh-860px)] overflow-auto">
                            {loading ? (
                                <div className="w-full h-full flex items-center justify-center">
                                    <Spinner />
                                </div>
                            ) : !template || template.length <= 0 ? (
                                <div className="w-full h-full flex items-center justify-center">
                                    <h1 className="text-size-M 3k:text-size-L font-light">
                                        {t('dashboard.no_data_available')}
                                    </h1>
                                </div>
                            ) : (
                                template?.map((item) => (
                                    <div key={item.id} className="relative">
                                        <div
                                            onClick={() =>
                                                handleSelectTemplate(item)
                                            }
                                            className={`px-[10px] cursor-pointer h-[52px] flex items-center gap-[10px] 
                    ${activeTemplate == item ? 'bg-[#EFF7FF] dark:bg-[#3E3E3E]' : 'hover:bg-[#EFF7FF] dark:hover:bg-[#3E3E3E]'}`}
                                        >
                                            <span
                                                className={`text-size-M 3k:text-size-L font-light text-[#525D73]  ${activeTemplate == item ? 'dark:!text-white' : 'dark:!text-[#C1C9DA]'}`}
                                            >
                                                {item.dashboardName}
                                            </span>
                                            <span
                                                className={`text-size-S 3k:text-size-MS font-light px-[6px] py-[3px] rounded-sm ${
                                                    item.tag === 'Default'
                                                        ? 'text-[#525D73] bg-[#E0E5EF]'
                                                        : 'text-[#296575] bg-[#93D1E1]'
                                                } dark:!text-[#4f4f4f]`}
                                            >
                                                {item.tag === 'Default'
                                                    ? t('dashboard.default')
                                                    : t('dashboard.custom')}
                                            </span>

                                            <button
                                                className="w-[44px] border-none ml-auto bg-inherit hover:bg-inherit dark:!bg-transparent"
                                                onClick={() => {
                                                    // e.stopPropagation()
                                                    handleOptionClick(
                                                        item.id.toString(),
                                                    )
                                                }}
                                            >
                                                <i
                                                    className={`ri-more-2-line text-[24px] 3k:text-[34px] hover:opacity-75 dark:!text-[--loglines-white] ${item == activeTemplate ? 'text:[--loglines-brand-v4]' : ''}`}
                                                />
                                            </button>
                                        </div>

                                        {openMenuId == item.id && (
                                            <div
                                                className="absolute right-4 top-[42px] z-10 bg-white w-[200px] rounded-[4px] border-[1.5px] overflow-hidden"
                                                ref={menuRef}
                                            >
                                                {getTemplateMenu(item).map(
                                                    (menu) => (
                                                        <button
                                                            key={menu.label}
                                                            className={`text-size-M 3k:text-size-L font-thin cursor-pointer block w-full text-left p-[4px] themes-bg-hover-blue-v6 themes-text-hover-brand-v4 dark:hover:!text-[--loglines-white] dark:!opacity-90 ${
                                                                menu.disabled
                                                                    ? 'opacity-25 !cursor-not-allowed'
                                                                    : ''
                                                            }`}
                                                            onClick={() =>
                                                                !menu.disabled &&
                                                                menu.onClick(
                                                                    item.id.toString(),
                                                                )
                                                            }
                                                            disabled={
                                                                menu.disabled
                                                            }
                                                        >
                                                            {menu.label}
                                                        </button>
                                                    ),
                                                )}
                                            </div>
                                        )}

                                        <hr className="border-[#C1C9DA] dark:border-[#4f4f4f]" />
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                    <div className="flex flex-row p-2.5 justify-between">
                        <div className="flex flex-row gap-1">
                            <Button
                                className="w-20 3k:w-[90px] 3k:!text-size-L text-size-M font-light"
                                variant="yansen-secondary"
                                label={t('dashboard.close')}
                                onClick={() => handleCloseModal()}
                            />
                        </div>
                        <Button
                            className="3k:!text-size-L text-size-M font-light !w-36 3k:!w-48"
                            isDisabled={!activeTemplate}
                            label={t('dashboard.use_this_template')}
                            onClick={() => handleUseTemplate()}
                            variant="yansen-primary"
                        />
                    </div>
                </div>
            </RightModal>

            <LayoutSettingsOverlay
                filterOverlayService={settingOptionOverlay}
                handleToggleModal={handleToggleModal}
                modalConfrimReset={modalConfrimReset}
                isResetDisabled={!resetableChartTemplate}
            />
            <ResetChartSettings
                modalService={modalConfrimReset}
                onConfirm={resetChartSettings}
            />
            <RenameTemplate
                modalService={modalDuplicate}
                openMenuId={menuId!}
                actionName={actionName!}
                loadData={loadData}
                activeTemplate={activeTemplate!}
            />
        </>
    )
}

export default TemplateSettingsOverlay
