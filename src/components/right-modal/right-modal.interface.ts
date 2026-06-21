export interface IRightModal {
    isModalOpen: boolean
    children: React.ReactNode
    className?: string
    zIndex?: number
    hideOnDefault?: boolean
    isSlideModal?: boolean
    closeModalHandling?: (() => void | undefined) | undefined
}
