import React from 'react'
import { toast } from 'react-toastify'

const ToastError = (message: string) => {
    return toast.error(<p className="ml-[10px]">{message}</p>, {
        position: 'top-right',
        style: {
            minWidth: '325px',
        },
        bodyStyle: {
            marginInlineEnd: '8px',
        },
    })
}

export default ToastError
