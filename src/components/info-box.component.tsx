interface InfoBoxProps {
    label: string
    value?: string
}

const InfoBox = ({ label, value }: InfoBoxProps) => {
    return (
        <div className="flex flex-col w-full bg-[#EFF7FF] dark:!bg-[#B5B5B575] p-[10px] rounded-lg">
            <span className="text-[#2766A5] leading-tight text-size-S 3k:text-size-MS">
                {label}
            </span>
            <span className="text[#525D73] leading-tight font-light text-size-M 3k:text-size-L">
                {value || '-'}
            </span>
        </div>
    )
}

export default InfoBox
