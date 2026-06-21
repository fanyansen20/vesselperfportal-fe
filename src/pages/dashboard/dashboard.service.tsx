import { useFormik } from "formik"
import { useState } from "react"
import { ISetFilterCheckbox } from "./component/filter/filter.interface"

const useDashboard = () => {
    const [filterState, setFilterState] = useState<ISetFilterCheckbox>()

    const formikFilter = useFormik({
        initialValues: { searchTerm: '' },
        onSubmit: (values) => {
            
        },
    })

    const handleChangeFilter = ({
        vesselNames,
        setFilter
    }: ISetFilterCheckbox) => {
        if (!setFilter) return
        if (vesselNames) setFilter((e: any) => ({ ...e, vesselNames }))
    }

    return{
        formikFilter,
        filterState,
        setFilterState,
        handleChangeFilter
    }

}

export default useDashboard