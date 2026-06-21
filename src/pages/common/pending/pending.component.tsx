import yansen from 'assets/img/icons/yansen-full-logo.png'
import { IStatusUser } from 'common/common.interface'

interface IPending {
    status: IStatusUser
}

export function Pending({ status }: IPending) {
    const message =
        status === 'Inactive'
            ? 'Your account is suspended. Please reach out to support.'
            : 'Your account is not yet approved. Please wait until your access is granted.'
    return (
        <div className="container-global content-full-height 3k:!h-[calc(100vh-50rem)] flex items-center justify-center">
            <div className="bg-[#F2EEEB] absolute top-0 w-full px-[20px] py-[10px] text-[#909BAF] text-size-MS 3k:text-size-XL">
                {message}
            </div>
            <img
                src={yansen}
                alt="yansen Logo"
                className="w-[312px] sm:w-[250px] 3k:w-[450px]"
            />
        </div>
    )
}
