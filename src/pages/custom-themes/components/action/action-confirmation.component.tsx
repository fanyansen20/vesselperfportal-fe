import { Button, IUseModal, Modal } from 'loglines-component'

const ActionConfirmation = ({
    modalService,
    onConfirm,
    title,
    description,
    action,
}: {
    modalService: IUseModal
    onConfirm: (action?: () => Promise<void> | void) => Promise<void>
    title?: string
    description?: string
    action?: (() => Promise<void> | void) | undefined
}) => {
    return (
        <Modal
            isModalOpen={modalService.isModalOpen}
            className="w-[450px] rounded dark:bg-[#282828]"
        >
            <div>
                <div className="text-size-M 3k:text-size-L font-bold mb-4 flex justify-between text-[#5B6C7C]">
                    {title}
                    <i
                        className="ri-close-fill cursor-pointer "
                        onClick={() => {
                            modalService.closeModalHandling()
                        }}
                    ></i>
                </div>
                <div className="border-b -mx-4"></div>
                <div className="my-4 themes-text-gray-v6 py-4 text-size-M 3k:text-size-L text-[#5B6C7C] whitespace-pre-line">
                    {description}
                    {/* <br />
                    You won’t be able to revert this action. */}
                </div>
                <div className="border-b -mx-4"></div>
                <div className="w-full flex gap-3 pt-4 flex-row-reverse ">
                    <div className="flex flex-row gap-3 justify-between items-center w-full">
                        <Button
                            className="3k:!text-size-L text-size-M font-light !w-24 3k:!w-32"
                            label="Cancel"
                            variant="yansen-secondary"
                            onClick={() => {
                                modalService.closeModalHandling()
                            }}
                        />

                        <Button
                            className="3k:!text-size-L text-size-M font-light !w-24 3k:!w-32"
                            label="Proceed"
                            onClick={() => {
                                onConfirm(action)
                                modalService.closeModalHandling()
                            }}
                            variant="yansen-primary"
                        />
                    </div>
                </div>
            </div>
        </Modal>
    )
}
export default ActionConfirmation
