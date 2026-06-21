import * as yup from 'yup'

export const dashboardSchema = (t: any) => {
    return yup.object({
        template_name: yup.string().required(t('validation.template_name')),
    })
}
