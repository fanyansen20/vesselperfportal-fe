import { useParams } from 'react-router-dom'
import { useDropdown } from 'common/dropdown/dropdown.service'
import { dashboardType } from 'common/dropdown/dropdown.static'
import { useFormik } from 'formik'
import { IReportForm } from './report.interface'
import { exportReport } from 'repository/report.repository'
import { useTranslation } from 'react-i18next'
import { reportSchema } from './report.validation'

const useReport = () => {
    const { id } = useParams()
    const dropdownService = useDropdown()
    const { t } = useTranslation()

    const dashboardTypeOptions = [
        { label: t('dashboard_type.all_kpi'), value: 'All' },
        ...dashboardType(t).filter((item) => item.value !== 'Overall'),
    ]

    const formik = useFormik<IReportForm>({
        initialValues: {
            dashboard_type: '',
            year: '',
            file_type: '',
        },
        validationSchema: reportSchema(t),
        onSubmit: async (values, { resetForm, setSubmitting }) => {
            try {
                const selectedDashboard = dashboardTypeOptions.find(
                    (item) => item.value === values.dashboard_type,
                )

                await exportReport(
                    {
                        DashboardName: values.dashboard_type,
                        Year: Number(values.year),
                        DashboardLabel:
                            selectedDashboard?.label.toString() || '',
                    },
                    values.file_type,
                )
                // resetForm()
            } catch (error: any) {
            } finally {
                setSubmitting(false)
            }
        },
    })
    const {
        values,
        setFieldValue,
        handleSubmit,
        setErrors,
        errors,
        touched,
        setValues,
        isSubmitting,
    } = formik

    return {
        dashboardTypeOptions,
        dropdownService,
        id,
        values,
        setFieldValue,
        handleSubmit,
        setErrors,
        errors,
        touched,
        setValues,
        formik,
        isSubmitting,
    }
}

export default useReport
