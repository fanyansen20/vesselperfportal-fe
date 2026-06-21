import { ITemplateSettings } from 'pages/dashboard/dashboard.interface'
import * as yup from 'yup'
import { ITemplateSettingsForm } from './template-settings-overlay.interface'
import { requiredMessage } from 'form-validation/validation-message.static'

export const chartSettingsSchema = yup.object().shape({
    style: yup
        .mixed<ITemplateSettings['style'] | ''>()
        .default('')
        .required('Style is required'),
    type: yup.mixed<ITemplateSettings['type']>().required('Type is required'),
    theme: yup
        .mixed<ITemplateSettings['theme']>()
        .default('')
        .required('Style is required'),
    seriesType: yup
        .string()
        .test(
            'checkIfFilterExist',
            'Please select a Filter Type on the Dashboard first before proceeding',
            (_, context) => {
                const currentFormState =
                    context?.parent! as ITemplateSettingsForm

                if (
                    !currentFormState?.filterTypeItems?.length &&
                    ['stacked', 'group'].some((style) =>
                        currentFormState.style?.includes(style),
                    )
                ) {
                    return false
                } else {
                    return true
                }
            },
        )
        .test(
            'seriesTypeRequired',
            'Series Type is required',
            (value, context) => {
                const currentFormState =
                    context?.parent! as ITemplateSettingsForm

                if (
                    currentFormState?.filterTypeItems?.length > 0 &&
                    ['stacked', 'group'].some((style) =>
                        currentFormState.style?.includes(style),
                    )
                ) {
                    return Boolean(value)
                } else {
                    return true
                }
            },
        ),
    seriesValue: yup
        .array()
        .of(yup.string())
        .test('checkIfFilterExist', 'Series is required', (value, context) => {
            const currentFormState = context?.parent! as ITemplateSettingsForm

            if (
                currentFormState?.filterTypeItems?.length > 0 &&
                ['stacked', 'group'].some((style) =>
                    currentFormState.style?.includes(style),
                )
            ) {
                return Boolean(value?.length)
            } else {
                return true
            }
        }),
    chartValue: yup.string(),
    yAxisType: yup.string().required(requiredMessage('Y axis type')),
    yAxisLabel: yup.string().max(20, 'Maximum 20 characters'),
    yAxisLabelSwitch: yup.boolean(),
    xAxisType: yup.string().required(requiredMessage('X axis type')),
    xAxisLabel: yup.string().max(20, 'Maximum 20 characters'),
    xAxisLabelSwitch: yup.boolean(),
    selectedData: yup
        .array()
        .of(yup.string())
        .when(['chartValue', 'xAxisType', 'yAxisType'], {
            is: (chartValue: string, xAxisType: string, yAxisType: string) =>
                chartValue === 'averageScore' &&
                xAxisType !== 'vesselKpis' &&
                yAxisType !== 'vesselKpis',
            then: (schema) =>
                schema
                    .of(
                        yup
                            .string()
                            .required(
                                'Please select a Filter Type on the Dashboard first before proceeding',
                            ),
                    )
                    .min(
                        1,
                        'Please select a Filter Type on the Dashboard first before proceeding',
                    )
                    .required(
                        'Please select a Filter Type on the Dashboard first before proceeding',
                    ),
            otherwise: (schema) => schema.optional(),
        }),
})

export type TemplateSettingsSchema = yup.InferType<typeof chartSettingsSchema>
