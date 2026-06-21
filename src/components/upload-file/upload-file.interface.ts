import { IUseModal } from 'loglines-component'

export interface IUploadFile {
    modalService: IUseModal
    isSubmitLoading: boolean
    onSubmit: (value: any) => void
}
