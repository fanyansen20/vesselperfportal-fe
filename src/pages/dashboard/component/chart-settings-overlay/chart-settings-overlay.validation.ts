import { IChartSettings } from 'pages/dashboard/dashboard.interface'
import * as yup from 'yup'
import { IChartSettingsForm } from './chart-settings-overlay.interface'
import { requiredMessage } from 'form-validation/validation-message.static'
import { TFunction } from 'i18next'

export const chartSettingsSchema = (t: TFunction) =>
    yup.object({
        style: yup.string().required(requiredMessage(t('validation.style'))),
        type: yup.string().required(requiredMessage(t('validation.type'))),
        theme: yup
            .mixed<IChartSettings['theme']>()
            .default('')
            .required(t('validation.theme_required')),
        seriesType: yup
            .string()
            .test(
                'seriesTypeRequired',
                t('validation.series_type_required'),
                (value, context) => {
                    const currentFormState =
                        context?.parent! as IChartSettingsForm
                    if (
                        ['stacked', 'group'].some((style) =>
                            currentFormState.style?.includes(style),
                        )
                    ) {
                        return Boolean(value)
                    }
                    return true
                },
            ),
        seriesValue: yup
            .array()
            .of(yup.string())
            .test(
                'checkIfFilterExist',
                t('validation.series_required'),
                (value, context) => {
                    const currentFormState =
                        context?.parent! as IChartSettingsForm
                    if (
                        ['stacked', 'group'].some((style) =>
                            currentFormState.style?.includes(style),
                        )
                    ) {
                        return Boolean(value?.length)
                    }
                    return true
                },
            ),
        chartValue: yup
            .string()
            .required(requiredMessage(t('validation.value'))),
        yAxisType: yup
            .string()
            .required(requiredMessage(t('validation.y_axis_type'))),
        yAxisLabel: yup.string().max(20, t('validation.y_axis_label_max')),
        yAxisLabelSwitch: yup.boolean(),
        xAxisType: yup
            .string()
            .required(requiredMessage(t('validation.x_axis_type'))),
        xAxisLabel: yup.string().max(20, t('validation.x_axis_label_max')),
        xAxisLabelSwitch: yup.boolean(),
        selectedData: yup
            .array()
            .of(yup.string())
            .when(['chartValue', 'xAxisType', 'yAxisType'], {
                is: (
                    chartValue: string,
                    xAxisType: string,
                    yAxisType: string,
                ) =>
                    chartValue === 'averageScore' &&
                    xAxisType !== 'vesselKpis' &&
                    yAxisType !== 'vesselKpis',
                then: (schema) =>
                    schema
                        .of(
                            yup
                                .string()
                                .required(
                                    requiredMessage(
                                        t('validation.selected_x_axis'),
                                    ),
                                ),
                        )
                        .min(
                            1,
                            requiredMessage(t('validation.selected_x_axis')),
                        )
                        .required(
                            requiredMessage(t('validation.selected_x_axis')),
                        ),
                otherwise: (schema) => schema.optional(),
            }),
    })

export type ChartSettingsSchema = ReturnType<typeof chartSettingsSchema>
