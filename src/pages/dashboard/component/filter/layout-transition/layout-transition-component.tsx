import useLayoutTransition from './layout-transition.service'
import { Button } from 'loglines-component'
import { FormikProvider } from 'formik'
import { FormDropdown } from 'loglines-component'
import { Duration } from '../filter.dummy'
import { IUseOverlay } from 'loglines-component'
const LayoutTransition = ({
    onFilterSubmit,
    isLoading,
    filterOverlayService,
}: {
    isGenerateReport: boolean
    onFilterSubmit: () => void
    isLoading?: boolean
    filterOverlayService: IUseOverlay
}) => {
    const { formik, initialDashboardFilter } =
        useLayoutTransition(onFilterSubmit)

    return (
        <div className={`flex flex-col p-[10px] overflow-auto`}>
            <FormikProvider value={formik}>
                <div className=" w-full">
                    <p className="text-size-M 3k:text-size-L font-light mb-[8px]">
                        Time Duration
                    </p>
                    <FormDropdown
                        name="duration_transition"
                        options={Duration}
                        label={'Duration'}
                        placeholder={'Select here'}
                        isSearchable={true}
                        heightInput={window.innerWidth! >= 2880 ? 50 : 40}
                        className="3k:text-[18px] text-[14px] font-light"
                        menuPosition="fixed"
                        isClearable
                    />
                </div>

                {/* Button For Filter */}
                <div>
                    <div className="-mx-[10px] border-b border-gray-40 mt-1"></div>
                    <div className="w-full flex gap-5 pt-[10px]">
                        <div className="flex flex-row gap-1 w-full">
                            <Button
                                onClick={async () => {
                                    formik.setValues(initialDashboardFilter)
                                }}
                                label={'Reset'}
                                variant="yansen-secondary"
                                className="3k:!text-size-L text-size-M font-light"
                            />
                            <Button
                                onClick={async () => {
                                    filterOverlayService.closeOverlayHandling()
                                }}
                                label={'Cancel'}
                                variant="yansen-secondary"
                                className="3k:!text-size-L text-size-M font-light"
                            />
                        </div>
                        <Button
                            onClick={() => {
                                formik.submitForm()
                            }}
                            label={'Apply Changes'}
                            variant="yansen-primary"
                            className="3k:!text-size-L text-size-M font-light !w-52 3k:!w-64"
                        />
                    </div>
                </div>
            </FormikProvider>
        </div>
    )
}

export default LayoutTransition
