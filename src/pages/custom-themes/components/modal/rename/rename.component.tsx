import { FormikProvider, useFormik, useFormikContext } from 'formik'
import { Button, FormInput, IUseModal, Modal } from 'loglines-component'
import { IFormRenameTemplate } from './rename.interface'
import { dashboardSchema } from './rename.validation'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import {
    IActionName,
    ICustomThemesForm,
} from 'pages/custom-themes/custom-themes.interface'

const RenameTheme = ({
    modalService,
    actionName,
}: {
    modalService: IUseModal
    actionName: IActionName
}) => {
    const { t } = useTranslation()
    const formikContext = useFormikContext<ICustomThemesForm>()
    const formik = useFormik<IFormRenameTemplate>({
        initialValues: { template_name: '' },
        validationSchema: dashboardSchema(t),
        onSubmit: async (values, helpers) => {
            try {
                if (values.template_name !== formikContext.values.themeName) {
                    formikContext.setFieldValue(
                        'themeName',
                        values.template_name,
                    )
                } else {
                    formikContext.setFieldValue('themeName', undefined)
                }
                await formikContext.submitForm()

                helpers.resetForm()
                modalService.closeModalHandling()
            } catch (error: any) {
                let message: string = t('button.failed_save_theme')
                if (error?.status === 409 || error?.response?.status === 409) {
                    message = t('validation.theme_duplicate')
                }
                helpers.setErrors({ template_name: message })
                helpers.setFieldTouched('template_name', true, false)
            }
        },
    })

    const { setFieldValue, resetForm } = formik

    // Auto-set value ketika rename
    useEffect(() => {
        if (actionName !== 'create') {
            setFieldValue('template_name', formikContext.values.themeName)
        } else {
            resetForm()
        }
    }, [modalService.isModalOpen])

    return (
        <Modal
            isModalOpen={modalService.isModalOpen}
            className="w-[450px] rounded dark:bg-[#282828]"
        >
            <FormikProvider value={formik}>
                <div className="text-size-M 3k:text-size-L font-bold mb-4 flex justify-between">
                    {actionName === 'create' && t('button.save_theme')}
                    {actionName === 'edit' && t('button.edit_theme')}
                    {actionName === 'rename' && t('button.rename_theme')}
                    <i
                        className="ri-close-fill cursor-pointer"
                        onClick={() => {
                            resetForm()
                            modalService.closeModalHandling()
                        }}
                    />
                </div>

                <div className="border-b -mx-4" />

                <div className="py-5 text-size-M 3k:text-size-L">
                    <FormInput
                        name="template_name"
                        label={t('button.color_palette_name')}
                        className="h-80"
                        parentDivClassName="!p-0 !m-0"
                        height={80}
                        hideError
                    />
                    {formik.touched.template_name &&
                        formik.errors.template_name && (
                            <p className="themes-text-red-v3 text-size-S 3k:text-size-M ml-3 mt-0">
                                {formik.errors.template_name}
                            </p>
                        )}
                </div>

                <div className="border-b -mx-4" />
                <div className="w-full flex gap-3 pt-4 flex-row-reverse">
                    <div className="flex flex-row gap-3 justify-between items-center w-full">
                        <Button
                            className="3k:!text-size-L text-size-M font-light !w-24 3k:!w-32"
                            label={t('button.cancel')}
                            variant="yansen-secondary"
                            onClick={() => {
                                if (!formik.isSubmitting) {
                                    resetForm()
                                    modalService.closeModalHandling()
                                }
                            }}
                            isDisabled={formik.isSubmitting}
                        />

                        <Button
                            type="submit"
                            className="3k:!text-size-L text-size-M font-light !w-24 3k:!w-32"
                            label={t('button.save')}
                            variant="yansen-primary"
                            onClick={() => {
                                if (!formik.isSubmitting) formik.submitForm()
                            }}
                            isDisabled={
                                formik.isSubmitting
                                // ||
                                // formikContext.values.themeName ===
                                //     formik.values.template_name
                            }
                        />
                    </div>
                </div>
            </FormikProvider>
        </Modal>
    )
}
export default RenameTheme
