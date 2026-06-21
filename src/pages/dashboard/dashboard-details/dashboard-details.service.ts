import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useDropdown } from 'common/dropdown/dropdown.service'
import { IVesselDetails } from 'repository/interface/list.interface'
import { getVesselDetails } from 'repository/details.repository'

const useDashboardDetails = () => {
    const { id } = useParams()
    const dropdownService = useDropdown()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const year = searchParams.get('year') as string
    const type = searchParams.get('type') as string

    // States
    const [isLoading, setIsLoading] = useState(false)
    const [detailData, setDetailData] = useState<IVesselDetails>()

    const getDetailData = async (code: string) => {
        setIsLoading(true)
        const response = await getVesselDetails(
            {
                VesselId: code,
                year: year,
            },
            true,
        )

        if (!response) {
            // navigate('/')
            setIsLoading(false)
            return
        }

        const data = response.data
        setDetailData(data)
        setTimeout(() => {
            setIsLoading(false)
        }, 300)
    }

    useEffect(() => {
        getDetailData(id!)
    }, [])

    return {
        dropdownService,
        id,
        isLoading,
        detailData,
        year,
        type,
    }
}

export default useDashboardDetails
