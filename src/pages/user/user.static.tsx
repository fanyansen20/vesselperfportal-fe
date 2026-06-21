import { ITabItem, ITableColumn } from 'loglines-component'
import { IUser } from '../../repository/interface/user.interface'
import { IStatusUser } from 'common/common.interface'
import { TFunction } from 'i18next'
import { roleTranslateMap } from 'common/dropdown/dropdown.static'

export const getTabItems = (t: TFunction): ITabItem[] => [
    {
        label: t('user.all_user'),
        key: 'status',
        value: 'all',
        className: 'brand',
    },
    {
        label: t('user.active'),
        key: 'status',
        value: 'Active',
        className: 'brand',
    },
    {
        label: t('user.pending'),
        key: 'status',
        value: 'Pending',
        className: 'brand',
    },
    {
        label: t('user.inactive'),
        key: 'status',
        value: 'Inactive',
        className: 'brand',
    },
]

export const getUserSummaryHeader = (t: TFunction): ITableColumn<IUser>[] => [
    {
        label: t('user.contact_name'),
        accessor: 'name',
        sort: true,
        customBuild: (data) => (
            <div className="flex items-center gap-2">
                <span className="text-size-S 3k:text-size-MS">{data}</span>
            </div>
        ),
    },
    {
        label: t('user.id_number'),
        accessor: 'id',
        sort: true,
        customBuild: (rowData) => (
            <span className="text-size-S 3k:text-size-MS">{rowData}</span>
        ),
    },
    {
        label: t('user.email_address'),
        accessor: 'email',
        sort: true,
        customBuild: (rowData) => (
            <span className="text-size-S 3k:text-size-MS">{rowData}</span>
        ),
    },
    {
        label: t('user.role'),
        accessor: 'role.role',
        sort: true,
        customBuild: (data) => {
            const roles = roleTranslateMap(t)

            return (
                <div className="px-1 text-size-S 3k:text-size-MS items-center inline-flex !h-[20px] 3k:!h-[30px]">
                    {data
                        ? (roles[
                              data.charAt(0).toUpperCase() +
                                  data.slice(1).toLowerCase()
                          ] ?? '-')
                        : '-'}
                </div>
            )
        },
    },
    {
        label: t('user.status'),
        accessor: 'status',
        width: 1,
        sort: true,
        customBuild: (data) => {
            const normalized = data?.toLowerCase()

            const className =
                normalized === 'active'
                    ? 'themes-bg-leafgreen-v2 themes-text-yansen-leafgreen-v6'
                    : normalized === 'inactive'
                      ? 'themes-bg-burnorange-v2 themes-text-yansen-burnorange-v6'
                      : normalized === 'pending'
                        ? 'themes-bg-yellow-v1 themes-text-yansen-yellow-v6'
                        : 'themes-bg-gray-v1 themes-text-extra-gray-v4 border themes-border-gray-v3'

            return (
                <div
                    className={`px-1 w-full ${className} text-size-S 3k:text-size-MS rounded items-center inline-flex !h-[20px] 3k:!h-[30px] !w-[125px] 3k:!w-[165px]`}
                >
                    {data ? t(`status.${normalized}`) : '-'}
                </div>
            )
        },
        exportValue: (rowData) => {
            return `${
                rowData.status
                    ? rowData.status.replace(/_/g, ' ').toUpperCase()
                    : '-'
            }`
        },
    },
]

export const getStatusTranslateMap = (
    t: TFunction,
): Record<IStatusUser, string> => ({
    Active: t('user.active'),
    Inactive: t('user.inactive'),
    Pending: t('user.waiting_approvement'),
})

export const tabItemsStatic: ITabItem[] = [
    {
        label: 'All User',
        key: 'status',
        value: 'all',
        className: 'brand',
    },
    {
        label: 'Active',
        key: 'status',
        value: 'Active',
        className: 'brand',
    },
    {
        label: 'Pending',
        key: 'status',
        value: 'Pending',
        className: 'brand',
    },
    {
        label: 'Inactive',
        key: 'status',
        value: 'Inactive',
        className: 'brand',
    },
]
