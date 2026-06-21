import { Spinner } from 'loglines-component'

export const LoginButton = ({
    isLoading,
    onClick,
    loadingLabel,
    t,
}: {
    isLoading: boolean
    onClick: () => void
    loadingLabel: string
    t: any
}) => {
    const cursorClassname = isLoading ? '' : 'cursor-pointer'
    const buttonColor = isLoading
        ? 'themes-bg-blue-v1'
        : 'themes-bg-blue-v1 themes-bg-hover-blue-v2'
    return (
        <div
            className={`rounded-[4px] p-1 flex items-center justify-center ${cursorClassname} ${buttonColor} themes-text-blue-v3 themes-text-hover-white`}
            onClick={() => {
                if (!isLoading) onClick()
            }}
        >
            {isLoading ? (
                <div className="my-[calc(0.35rem-1px)] flex gap-5">
                    <Spinner variant="loader-sm" className="!mb-0" />
                    <p className="themes-text-gray-v6 text-size-S">
                        {loadingLabel}
                    </p>
                </div>
            ) : (
                <div className="flex flex-row items-center">
                    <i className="ri-microsoft-fill text-size-L" />
                    <div className="ml-1 text-size-S">{t('login.button')}</div>
                </div>
            )}
        </div>
    )
}
