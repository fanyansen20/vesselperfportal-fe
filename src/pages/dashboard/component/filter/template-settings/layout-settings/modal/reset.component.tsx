import { Button, IUseModal, Modal } from 'loglines-component'
import { useTranslation } from 'react-i18next'

const ResetChartSettings = ({
    modalService,
    onConfirm,
}: {
    modalService: IUseModal
    onConfirm: () => void
    title?: string
}) => {
    const { t } = useTranslation()
    return (
        <Modal
            isModalOpen={modalService.isModalOpen}
            className="w-[600px] 3k:w-[780px] rounded dark:bg-[#282828]"
        >
            <div>
                <div className="text-size-M 3k:text-size-L font-bold mb-4 flex justify-between text-[#5B6C7C]">
                    {t('dashboard.reset_chart_settings_to_default')}
                    <i
                        className="ri-close-fill cursor-pointer"
                        onClick={() => modalService.closeModalHandling()}
                    />
                </div>

                <div className="border-b -mx-4" />
                <div className="themes-text-gray-v6 py-5 text-size-M 3k:text-size-L text-[#5B6C7C] whitespace-pre-line flex flex-col gap-2">
                    <div>{t('dashboard.title_reset')}</div>
                    <div>{t('dashboard.desc_reset')}</div>
                    <div> {t('dashboard.footer_reset')}</div>
                </div>

                <div className="border-b -mx-4" />
                <div className="w-full flex gap-3 pt-4 flex-row-reverse">
                    <div className="flex flex-row gap-3 justify-between items-center w-full">
                        <Button
                            className="3k:!text-size-L text-size-M font-light !w-24 3k:!w-32"
                            label={t('button.cancel')}
                            variant="yansen-secondary"
                            onClick={() => modalService.closeModalHandling()}
                        />

                        <Button
                            className="3k:!text-size-L text-size-M font-light !w-24 3k:!w-32"
                            label={t('button.proceed')}
                            type="submit"
                            // isDisabled={isSubmitting}
                            variant="yansen-primary"
                            onClick={onConfirm}
                        />
                    </div>
                </div>
            </div>
        </Modal>
    )
}

export default ResetChartSettings
