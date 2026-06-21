/* eslint-disable no-unused-vars */
import { Button } from 'loglines-component'
import { Modal } from 'loglines-component'
import useUpload from './upload-file.service'
import { IUploadFile } from './upload-file.interface'

const UploadFile = ({
    modalService,
    onSubmit,
    isSubmitLoading,
}: IUploadFile) => {
    const {
        inputRef,
        selectedFile,
        handleDragOver,
        handleDrop,
        handleFileChange,
        onChooseFile,
    } = useUpload({
        allowedFileTypes: ['.png', '.jpg', '.jpeg', '.pdf'],
    })

    return (
        <Modal
            isModalOpen={modalService.isModalOpen}
            className="sm:w-full md:w-1/3 px-0 dark:bg-[#282828]"
        >
            <form
                className="flex flex-col gap-5 justify-content"
                onSubmit={(e) => {
                    e.preventDefault()
                    onSubmit(selectedFile)
                }}
            >
                <div className="font-bold text-size-L px-4 flex justify-between">
                    <div>Insert File</div>
                    <i
                        className="ri-close-fill cursor-pointer"
                        onClick={() => modalService.closeModalHandling()}
                    ></i>
                </div>
                <div className="border-b border-gray-40"></div>
                <div className="themes-text-gray-v3 px-4 flex flex-col gap-y-4 w-full overflow-auto ">
                    <input
                        className="hidden"
                        type="file"
                        onChange={handleFileChange}
                        ref={inputRef}
                        accept=".jpg, .jpeg, .png, .pdf"
                    />

                    <div
                        style={{
                            border: '2px dashed #BEEDFF',
                        }}
                        className="rounded flex justify-center py-10 bg-[#F6FDFF] cursor-pointer items-center"
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        onClick={onChooseFile}
                    >
                        <div className="flex flex-col themes-text-brand-v5">
                            <div className="flex justify-center">
                                <i className="ri-file-upload-line text-[1.5rem] themes-text-brand-v5"></i>
                            </div>
                            {isSubmitLoading ? (
                                <div>Uploading...</div>
                            ) : (
                                <>
                                    <div>Click to upload or drag and drop</div>
                                    <div className="text-size-XS 3k:text-size-M flex justify-center ">
                                        PNG, JPG, PDF (MAX, 5mb)
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
                <div className="border-b border-gray-40"></div>
                <Button
                    onClick={() => {}}
                    type="submit"
                    label="INSERT FILE"
                    variant="brand"
                    isDisabled={!selectedFile || isSubmitLoading}
                    className="mx-2 w-fit ml-auto"
                />
            </form>
        </Modal>
    )
}

export default UploadFile
