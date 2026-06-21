import { FormikProvider, useFormik } from 'formik'
import { Button, FormInput, IUseModal, Modal } from 'loglines-component'
import { IFormRenameTemplate } from './rename-template.interface'
import { dashboardSchema } from './rename-template.validation'
import {
    deleteTemplate,
    duplicateTemplate,
    updateTemplate,
} from 'repository/template.repository'
import { IAuth } from 'repository/interface/auth.interface'
import { useSelector } from 'react-redux'
import { authAccessSelector } from 'pages/login/login.slice'
import { useEffect } from 'react'
import { ITemplate } from 'repository/interface/template.interface'
import { useTranslation } from 'react-i18next'
import { TFunction } from 'i18next'

const RenameTemplateForm = ({
    actionName,
    currentOption,
    modalService,
    openMenuId,
    onSubmit,
    activeTemplate,
    t,
}: {
    actionName: 'duplicate' | 'rename' | 'delete'
    currentOption: any
    modalService: IUseModal
    openMenuId: string
    onSubmit: (values: IFormRenameTemplate) => Promise<void>
    activeTemplate: ITemplate
    t: TFunction
}) => {
    const formik = useFormik<IFormRenameTemplate>({
        initialValues: { template_name: '' },
        validationSchema: dashboardSchema(t),
        onSubmit: async (values, helpers) => {
            try {
                await onSubmit(values)
                helpers.resetForm()
                modalService.closeModalHandling()
            } catch (error: any) {
                let message: string = t('dashboard.failed_save_template')

                if (error?.status === 409 || error?.response?.status === 409) {
                    message = t('validation.template_duplicate')
                }

                helpers.setErrors({ template_name: message })
                helpers.setFieldTouched('template_name', true, false)
            }
        },
    })

    const { setFieldValue, resetForm } = formik

    // Auto-set value ketika rename
    useEffect(() => {
        if (actionName === 'rename') {
            setFieldValue('template_name', activeTemplate.dashboardName)
        }
    }, [openMenuId, actionName, modalService.isModalOpen])

    return (
        <FormikProvider value={formik}>
            <div className="text-size-M 3k:text-size-L font-bold mb-4 flex justify-between">
                {currentOption?.label}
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
                    label={t('form.template_name')}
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
                            resetForm()
                            modalService.closeModalHandling()
                        }}
                    />
                    <Button
                        type="submit"
                        className="3k:!text-size-L text-size-M font-light !w-24 3k:!w-32"
                        label={t('button.proceed')}
                        variant="yansen-primary"
                        onClick={() => {
                            formik.submitForm()
                        }}
                    />
                </div>
            </div>
        </FormikProvider>
    )
}

const RenameTemplate = ({
    modalService,
    openMenuId,
    actionName,
    loadData,
    activeTemplate,
}: {
    modalService: IUseModal
    title?: string
    openMenuId: string
    actionName: 'duplicate' | 'rename' | 'delete'
    loadData: (userId: number) => Promise<void>
    activeTemplate: ITemplate
}) => {
    const auth: IAuth = useSelector(authAccessSelector)
    const userId = auth?.data?.userId
    const { t } = useTranslation()

    const optionList: {
        key: 'duplicate' | 'rename' | 'delete'
        label: string
        handling: (values?: IFormRenameTemplate) => Promise<void>
        description: string
    }[] = [
        {
            key: 'duplicate',
            label: t('button.duplicate_template'),
            handling: async (values?: IFormRenameTemplate) => {
                await duplicateTemplate(
                    {
                        dashboardId: Number(openMenuId),
                    },
                    t,
                )
                loadData(userId!)
            },
            description: '',
        },
        {
            key: 'rename',
            label: t('button.rename_template'),
            handling: async (values?: IFormRenameTemplate) => {
                await updateTemplate(
                    {
                        id: Number(openMenuId),
                        dashboardName: values?.template_name,
                        userId: userId!,
                    },
                    t,
                )
                loadData(userId!)
            },
            description: '',
        },
        {
            key: 'delete',
            label: t('button.delete_template'),
            handling: async () => {
                await deleteTemplate(Number(openMenuId), t)
                loadData(userId!)
            },
            description: t('button.delete_template_desc'),
        },
    ]

    const currentOption = optionList.find((o) => o.key === actionName)

    // --- Delete modal ---
    if (actionName === 'delete') {
        return (
            <Modal
                isModalOpen={modalService.isModalOpen}
                className="w-[450px] rounded dark:bg-[#282828]"
            >
                <div className="text-size-M 3k:text-size-L font-bold mb-4 flex justify-between">
                    {currentOption?.label}
                    <i
                        className="ri-close-fill cursor-pointer"
                        onClick={() => modalService.closeModalHandling()}
                    />
                </div>

                <div className="border-b -mx-4" />

                <div className="themes-text-gray-v6 py-5 text-size-M 3k:text-size-L whitespace-pre-line">
                    {currentOption?.description}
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
                            variant="yansen-primary"
                            onClick={async () => {
                                if (currentOption?.handling) {
                                    await currentOption.handling()
                                }
                                modalService.closeModalHandling()
                            }}
                        />
                    </div>
                </div>
            </Modal>
        )
    }

    // --- Duplicate / Rename modal ---
    return (
        <Modal
            isModalOpen={modalService.isModalOpen}
            className="w-[450px] rounded dark:bg-[#282828]"
        >
            <RenameTemplateForm
                actionName={actionName}
                currentOption={currentOption}
                modalService={modalService}
                openMenuId={openMenuId}
                onSubmit={async (values) => {
                    if (currentOption?.handling) {
                        await currentOption.handling(values)
                    }
                }}
                activeTemplate={activeTemplate}
                t={t}
            />
        </Modal>
    )
}

export default RenameTemplate
