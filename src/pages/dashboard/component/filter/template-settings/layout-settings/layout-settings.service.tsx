import { useDropdown } from 'common/dropdown/dropdown.service'
import { dashboardType } from 'common/dropdown/dropdown.static'
import { useFormik, useFormikContext } from 'formik'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

// Hold - Still waiting API filter dashboard
interface ILayoutTransition {
    duration_transition?: string
}

const useLayoutTransition = (
    onFilterSubmit: () => void,
    isGenerateReport?: boolean,
) => {
    const dropdown = useDropdown()
    const { setFieldValue } = useFormikContext<any>()
    const { t } = useTranslation()
    const initialDashboardFilter: ILayoutTransition = {
        duration_transition: undefined,
    }

    const formik = useFormik<ILayoutTransition>({
        initialValues: initialDashboardFilter,
        onSubmit: (values) => {
            onFilterSubmit()
        },
    })

    const intervalRef = useRef<NodeJS.Timeout | null>(null)

    const indexRef = useRef(0) // untuk melacak posisi sekarang

    useEffect(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current)
        }

        const dur = Number(formik.values.duration_transition)
        if (!isNaN(dur) && dur > 0) {
            intervalRef.current = setInterval(() => {
                const currentItem = dashboardType(t)[indexRef.current]
                setFieldValue('dashboard_type', currentItem.value)

                indexRef.current = (indexRef.current + 1) % dashboardType.length
            }, dur * 1000)
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current)
            }
        }
    }, [formik.values.duration_transition])

    return { formik, initialDashboardFilter, dropdown, t }
}

export default useLayoutTransition
