import { Overlay } from 'loglines-component'
import { IUseOverlay } from 'loglines-component'
import DashboardFilter from './chart-filter.component'
import { IFetchParams } from 'common/common.interface'
import { useTranslation } from 'react-i18next'

const DashboardFilterOverlay = ({
    filterOverlayService,
    onFilterSubmit,
}: {
    filterOverlayService: IUseOverlay
    onFilterSubmit: (data: IFetchParams) => void
}) => {
    const { t } = useTranslation()
    return (
        // 30 rem first, 33.5 rem second,
        <Overlay
            overlayService={filterOverlayService}
            className="filter flex rounded-2xl mobile:!left-0 sm:!left-8 
            !left-[19rem] 3k:!left-[21.5rem] !top-[125px] 3k:!top-[155px] 3k:!w-[500px] dark:!bg-[#282828]"
        >
            <div className={`w-full`}>
                <div className="flex font-normal text-size-M 3k:text-size-L justify-between items-center p-[10px] !text-[#525D73] dark:!text-[--loglines-white]">
                    {t('dashboard.global_filter')}
                </div>
                <div className="border-b border-gray-40"></div>
                <DashboardFilter
                    filterOverlayService={filterOverlayService}
                    isGenerateReport={false}
                    onFilterSubmit={async (data) => {
                        filterOverlayService.closeOverlayHandling()
                        onFilterSubmit(data)
                        return
                    }}
                />
            </div>
        </Overlay>
    )
}

export default DashboardFilterOverlay
