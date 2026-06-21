import { Modal } from 'loglines-component'
import React from 'react'
import { IRightModal } from './right-modal.interface'

const RightModal: React.FC<IRightModal> = ({
    children,
    className,
    ...modalProps
}) => {
    return (
        <Modal
            {...modalProps}
            className={`${className} md:w-1/3 mobile:min-w-0 md:min-w-[500px] !p-0 md:absolute md:!right-0 sticky dark:bg-[#282828]`}
        >
            {children}
        </Modal>
    )
}

export default RightModal
