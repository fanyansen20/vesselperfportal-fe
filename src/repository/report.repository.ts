import { errorAxiosToast, fecthBlob } from 'common/common.service'
import { yansenEndpoints } from 'common/endpoints/yansen.endpoints'
import { IPayloadReport } from './interface/report.interface'

export const exportReport = async (
    payload: IPayloadReport,
    type: string,
    showErrorToast?: boolean,
) => {
    try {
        let endpoint
        type === 'excel'
            ? (endpoint = `${yansenEndpoints.reports.excel}`)
            : (endpoint = `${yansenEndpoints.reports.pdf}`)
        const response = await fecthBlob<any, IPayloadReport>({
            endpoint,
            params: {
                ...payload,
            },
        })

        const today = new Date()
        const day = String(today.getDate()).padStart(2, '0')
        const month = String(today.getMonth() + 1).padStart(2, '0')
        const year = today.getFullYear()

        let filename
        type === 'excel'
            ? (filename = `Vessel KPI Report - ${payload.DashboardLabel} (${day}-${month}-${year}).xlsx`)
            : (filename = `Vessel KPI Report - ${payload.DashboardLabel} (${day}-${month}-${year}).pdf`)

        const blob = new Blob([response.data], {
            type: response.headers['content-type'],
        })
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = filename
        document.body.appendChild(link)
        link.click()

        window.URL.revokeObjectURL(url)
        document.body.removeChild(link)
        return
    } catch (error) {
        console.error(error)
        if (showErrorToast) {
            errorAxiosToast(error, {
                header: 'Failed Export',
                message: 'Failed export data',
            })
        }
        return undefined
    }
}
