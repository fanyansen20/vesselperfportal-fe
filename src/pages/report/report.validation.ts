import * as yup from 'yup'

export const reportSchema = (t: any) => {
    return yup.object({
        dashboard_type: yup.string().required(t('validation.dashboard_type')),
        year: yup.string().required(t('validation.year')),
        file_type: yup.string().required(t('validation.file_type')),
    })
}
