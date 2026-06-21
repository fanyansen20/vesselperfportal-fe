import { TFunction } from 'i18next'
import { IUseModal } from 'loglines-component'
import { authAccessSelector } from 'pages/login/login.slice'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { IAuth } from 'repository/interface/auth.interface'
import { IUser } from 'repository/interface/user.interface'
import { deleteUser, updateStatus } from 'repository/user.repository'

export const RowOptionUser = ({
    rowData,
    modalActionConfirmation,
    setModalData,
    executeAction,
    t,
}: {
    rowData: IUser
    closeHandling: () => void
    setLoading: (loading: boolean) => void
    modalActionConfirmation: IUseModal
    setModalData: React.Dispatch<
        React.SetStateAction<{
            title: string
            description: string
            action?: () => Promise<void> | void
        }>
    >
    executeAction: (action?: () => Promise<void> | void) => Promise<void>
    t: TFunction
}) => {
    const auth: IAuth = useSelector(authAccessSelector)
    const role = auth?.data?.role
    const currentUserRole = role
    const optionList = {
        Pending: [
            {
                actionKey: 'approve_user',
                label: t('user.approve_user'),
                handling: async () => {
                    await updateStatus(
                        {
                            role: rowData.role?.role!,
                            status: 'Active',
                            userId: rowData.id,
                        },
                        t,
                    )
                },
                role: ['Superadmin', 'Admin'],
                title: t('user.approve_user_title'),
                description: t('user.approve_user_desc'),
                disable:
                    rowData.role?.role === 'Admin' ||
                    rowData.role?.role === 'Superadmin',
            },
            {
                actionKey: 'reject_user',
                label: t('user.reject_user'),
                handling: async () => {
                    await deleteUser(rowData.id, t)
                },
                role: ['Superadmin', 'Admin'],
                title: t('user.reject_user_title'),
                description: t('user.reject_user_desc'),
                disable:
                    rowData.role?.role === 'Admin' ||
                    rowData.role?.role === 'Superadmin',
            },
        ],
        Active: [
            {
                actionKey:
                    rowData.role?.role === 'Admin'
                        ? 'convert_regular'
                        : 'convert_admin',
                label:
                    rowData.role?.role === 'Admin'
                        ? t('user.convert_regular')
                        : t('user.convert_admin'),
                handling: async () => {
                    await updateStatus(
                        {
                            role:
                                rowData.role?.role === 'Admin'
                                    ? 'Regular'
                                    : 'Admin',
                            status: rowData.status!,
                            userId: rowData.id,
                        },
                        t,
                    )
                },
                role: ['Superadmin'],
                title:
                    rowData.role?.role === 'Admin'
                        ? t('user.convert_regular_title')
                        : t('user.convert_admin_title'),
                description:
                    rowData.role?.role === 'Admin'
                        ? t('user.convert_regular_desc')
                        : t('user.convert_admin_desc'),
                disable: rowData.role?.role === 'Superadmin',
            },
            {
                actionKey: 'suspend_user',
                label: t('user.suspend_user'),
                handling: async () => {
                    await updateStatus(
                        {
                            role: rowData.role?.role!,
                            status: 'Inactive',
                            userId: rowData.id,
                        },
                        t,
                    )
                },
                role: ['Superadmin', 'Admin'],
                title: t('user.suspend_user_title'),
                description: t('user.suspend_user_desc'),
                disable:
                    rowData.role?.role === 'Superadmin' ||
                    rowData.role?.role === 'Admin',
            },
        ],
        Inactive: [
            {
                actionKey: 'activate_user',
                label: t('user.active_user'),
                handling: async () => {
                    await updateStatus(
                        {
                            role: rowData.role?.role!,
                            status: 'Active',
                            userId: rowData.id,
                        },
                        t,
                    )
                },
                role: ['Superadmin', 'Admin'],
                title: t('user.active_user_title'),
                description: t('user.active_user_desc'),
                disable:
                    rowData.role?.role === 'Superadmin' ||
                    rowData.role?.role === 'Admin',
            },
            {
                actionKey: 'remove_user',
                label: t('user.remove_user'),
                handling: async () => {
                    await deleteUser(rowData.id, t)
                },
                role: ['Superadmin', 'Admin'],
                title: t('user.remove_user_title'),
                description: t('user.remove_user_desc'),
                disable:
                    rowData.role?.role === 'Superadmin' ||
                    rowData.role?.role === 'Admin',
            },
        ],
    }

    const options = optionList[rowData?.status as keyof typeof optionList] || []
    const filteredOptions = options.filter((opt) =>
        opt.role.includes(currentUserRole!),
    )

    const confirmActions = [
        'convert_admin',
        'convert_regular',
        'approve_user',
        'suspend_user',
        'activate_user',
        'remove_user',
        'reject_user',
    ]

    const handleOptionClick = async (opt: (typeof options)[number]) => {
        if (confirmActions.includes(opt.actionKey)) {
            setModalData({
                title: opt.title,
                description: opt.description,
                action: opt.handling,
            })
            modalActionConfirmation.openModalHandling()
        } else {
            await executeAction(opt.handling)
        }
    }

    return (
        <div className="w-full">
            {filteredOptions.length > 0 ? (
                filteredOptions.map((opt, index) => (
                    <button
                        key={index}
                        className={`text-size-M 3k:text-size-L font-thin cursor-pointer block w-full text-left p-[4px] themes-bg-hover-blue-v6 themes-text-hover-brand-v4 px-2 ${
                            opt.disable ? 'opacity-25 !cursor-not-allowed' : ''
                        }`}
                        onClick={() => handleOptionClick(opt)}
                        disabled={opt.disable}
                    >
                        {opt.label}
                    </button>
                ))
            ) : (
                <div>-</div>
            )}
        </div>
    )
}
