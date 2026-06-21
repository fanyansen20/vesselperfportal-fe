import { Overlay } from 'loglines-component'
import { IUseOverlay } from 'loglines-component'
import LayoutTransition from './layout-transition-component'
import { IFetchParams } from 'common/common.interface'

const LayoutTransitionOverlay = ({
    filterOverlayService,
    onFilterSubmit,
}: {
    filterOverlayService: IUseOverlay
    onFilterSubmit: () => void
}) => {
    return (
        // 30 rem first, 33.5 rem second,
        <Overlay
            overlayService={filterOverlayService}
            className="filter flex rounded-2xl mobile:!left-0 sm:!left-8 !left-[30rem] !top-[125px] 3k:!top-[155px] 3k:!w-[600px]"
        >
            <div className={`w-full`}>
                <div className="flex font-normal text-size-M 3k:text-size-L justify-between items-center p-[10px]">
                    Layout Transition Setting
                </div>
                <div className="border-b border-gray-40"></div>
                <LayoutTransition
                    filterOverlayService={filterOverlayService}
                    isGenerateReport={false}
                    onFilterSubmit={async () => {
                        filterOverlayService.closeOverlayHandling()
                        onFilterSubmit()
                        return
                    }}
                />
            </div>
        </Overlay>
    )
}

export default LayoutTransitionOverlay
