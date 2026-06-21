import { useFormikContext } from 'formik'
import { Button, IUseModal, Modal } from 'loglines-component'
import { IDashboardInitialValues } from 'pages/dashboard/dashboard.interface'
import { useTranslation } from 'react-i18next'

const CancelConfirmation = ({ modalService }: { modalService: IUseModal }) => {
    const { setFieldValue } = useFormikContext<IDashboardInitialValues>()
    const { t } = useTranslation()
    const description = t('dashboard.unsaved_changes_desc')
    return (
        <Modal
            isModalOpen={modalService.isModalOpen}
            className="w-[450px] rounded dark:bg-[#282828]"
        >
            <div>
                <div className="text-size-M 3k:text-size-L font-bold mb-4 flex justify-between text-[#5B6C7C]">
                    {t('dashboard.unsaved_changes')}
                    <i
                        className="ri-close-fill cursor-pointer"
                        onClick={() => {
                            modalService.closeModalHandling()
                        }}
                    />
                </div>

                <div className="border-b -mx-4" />
                <div className="themes-text-gray-v6 py-5 text-size-M 3k:text-size-L text-[#5B6C7C] whitespace-pre-line">
                    {description}
                </div>

                <div className="border-b -mx-4" />
                <div className="w-full flex gap-3 pt-4 flex-row-reverse">
                    <div className="flex flex-row gap-3 justify-between items-center w-full">
                        <Button
                            className="3k:!text-size-L text-size-M font-light !w-24 3k:!w-32"
                            label={t('button.cancel')}
                            variant="yansen-secondary"
                            onClick={() => {
                                modalService.closeModalHandling()
                            }}
                        />

                        <Button
                            className="3k:!text-size-L text-size-M font-light !w-24 3k:!w-32"
                            label={t('button.confirm')}
                            type="submit"
                            variant="yansen-primary"
                            onClick={() => {
                                setFieldValue('mode', 'view')
                                modalService.closeModalHandling()
                            }}
                        />
                    </div>
                </div>
            </div>
        </Modal>
    )
}

export default CancelConfirmation
