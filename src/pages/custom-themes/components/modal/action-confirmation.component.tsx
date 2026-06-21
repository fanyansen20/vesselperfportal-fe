import { useFormikContext } from 'formik'
import { Button, IUseModal, Modal } from 'loglines-component'
import {
    IActionName,
    ICustomThemesForm,
} from 'pages/custom-themes/custom-themes.interface'
import { useTranslation } from 'react-i18next'

const ActionConfirmation = ({
    modalService,
    actionName,
    setActionName,
}: {
    modalService: IUseModal
    actionName: IActionName
    setActionName: (value: IActionName | null) => void
}) => {
    const { t } = useTranslation()
    const formikContext = useFormikContext<ICustomThemesForm>()

    return (
        <Modal
            isModalOpen={modalService.isModalOpen}
            className="w-[540px] rounded dark:bg-[#282828]"
        >
            <div>
                <div className="text-size-M 3k:text-size-L font-bold mb-4 flex justify-between text-[#5B6C7C]">
                    {actionName === 'default'
                        ? t('user.apply_palette_title')
                        : t('button.delete_theme')}
                    <i
                        className="ri-close-fill cursor-pointer "
                        onClick={() => {
                            modalService.closeModalHandling()
                        }}
                    ></i>
                </div>
                <div className="border-b -mx-4"></div>
                <div className="my-4 themes-text-gray-v6 py-4 text-size-M 3k:text-size-L text-[#5B6C7C] whitespace-pre-line">
                    {actionName === 'default'
                        ? t('user.apply_palette_desc')
                        : t('button.delete_theme_desc')}
                </div>
                <div className="border-b -mx-4"></div>
                <div className="w-full flex gap-3 pt-4 flex-row-reverse ">
                    <div className="flex flex-row gap-3 justify-between items-center w-full">
                        <Button
                            className="3k:!text-size-L text-size-M font-light !w-24 3k:!w-32"
                            label={t('button.cancel')}
                            variant="yansen-secondary"
                            onClick={() => {
                                if (!formikContext.isSubmitting) {
                                    modalService.closeModalHandling()
                                }
                            }}
                            isDisabled={formikContext.isSubmitting}
                        />

                        <Button
                            className="3k:!text-size-L text-size-M font-light !w-24 3k:!w-32"
                            label={t('button.proceed')}
                            onClick={() => {
                                if (!formikContext.isSubmitting)
                                    formikContext.submitForm()
                            }}
                            variant="yansen-primary"
                            isDisabled={formikContext.isSubmitting}
                        />
                    </div>
                </div>
            </div>
        </Modal>
    )
}
export default ActionConfirmation
