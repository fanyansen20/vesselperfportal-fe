import { FormikProvider, useFormik } from 'formik'
import { Button, FormInput, IUseModal, Modal } from 'loglines-component'
import { IFormSaveTemplate } from './save-template.interface'
import { dashboardSchema } from './save-template.validation'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const SaveTemplate = ({
    modalService,
    onConfirm,
    dashboard_type,
}: {
    modalService: IUseModal
    onConfirm: (payload: IFormSaveTemplate) => void
    title?: string
    dashboard_type: { id: number; name: string }
}) => {
    const { t } = useTranslation()

    const formik = useFormik<IFormSaveTemplate>({
        initialValues: { template_name: '' },
        validationSchema: dashboardSchema(t),
        onSubmit: async (
            values,
            { setSubmitting, resetForm, setErrors, setFieldTouched },
        ) => {
            try {
                await onConfirm(values)
                resetForm()
                modalService.closeModalHandling()
            } catch (error: any) {
                let message: string = t('button.failed_save_template')

                if (error?.status === 409 || error?.response?.status === 409) {
                    message = t('validation.template_duplicate')
                }

                setErrors({ template_name: message })
                setFieldTouched('template_name', true, false)
            } finally {
                setSubmitting(false)
            }
        },
    })

    useEffect(() => {
        if (modalService.isModalOpen) {
            formik.setFieldValue(
                'template_name',
                dashboard_type.id !== 0 ? dashboard_type?.name : '',
            )
        } else {
            formik.resetForm()
        }
    }, [modalService.isModalOpen])

    return (
        <Modal
            isModalOpen={modalService.isModalOpen}
            className="w-[450px] rounded dark:bg-[#282828]"
        >
            <FormikProvider value={formik}>
                <div className="text-size-M 3k:text-size-L font-bold mb-4 flex justify-between">
                    Save Template
                    <i
                        className="ri-close-fill cursor-pointer"
                        onClick={() => {
                            formik.resetForm()
                            modalService.closeModalHandling()
                        }}
                    />
                </div>

                <div className="border-b -mx-4" />
                <div className="py-5 text-size-M 3k:text-size-L">
                    <FormInput
                        name="template_name"
                        label="Template Name"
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
                            label="Cancel"
                            variant="yansen-secondary"
                            onClick={() => {
                                formik.resetForm()
                                modalService.closeModalHandling()
                            }}
                        />

                        <Button
                            className="3k:!text-size-L text-size-M font-light !w-24 3k:!w-32"
                            label="Proceed"
                            type="submit"
                            isDisabled={
                                formik.isSubmitting ||
                                formik.values.template_name.length < 1
                            }
                            variant="yansen-primary"
                            onClick={() => {
                                formik.submitForm()
                            }}
                        />
                    </div>
                </div>
            </FormikProvider>
        </Modal>
    )
}

export default SaveTemplate
