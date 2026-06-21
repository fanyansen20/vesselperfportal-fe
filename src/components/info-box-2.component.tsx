interface InfoBoxProps {
    label: string
    previouseYear?: string
    selectedYear?: string
    tooltipText?: string
}

const InfoBox2 = ({
    label,
    previouseYear,
    selectedYear,
    tooltipText,
}: InfoBoxProps) => {
    const prev = Number(previouseYear)
    const selected = Number(selectedYear)

    const isPrevInvalid = previouseYear == null || isNaN(prev)
    const isSelectedInvalid = selectedYear == null || isNaN(selected)

    // jika keduanya invalid, tampil "-"
    // if (isPrevInvalid && isSelectedInvalid) {
    //     return (
    //         <div className="flex flex-col">
    //             <span className="text-[#909BAF] text-size-S 3k:text-size-MS">{label}</span>
    //             <div className="flex flex-row gap-2 items-center">
    //                 <span className="themes-text-black font-normal text-size-M">
    //                     N/A
    //                 </span>
    //             </div>
    //         </div>
    //     )
    // }

    const renderChangeBox = () => {
        if (isPrevInvalid === true) {
            return (
                <div className="bg-[#E0E5EF] px-[4px] flex items-center justify-center rounded-[4px] h-[18px] 3k:[28px] overflow-hidden">
                    <span className="!text-[#525D73] text-size-XS 3k:text-size-M leading-none">
                        N/A
                    </span>
                    <div className="ml-1 w-2 h-[2px] !bg-[#5B6C7C] mx-2"></div>
                </div>
            )
        }
        //     if (isPrevInvalid === true) {
        //     return (
        //         <span className="text-[#525D73] text-size-XS 3k:text-size-M leading-none">
        //             N/A
        //         </span>
        //     )
        // }

        if (prev > 0) {
            return (
                <div className="bg-[#DDFBE9] px-[4px] flex items-center justify-center rounded-[4px] h-[18px] 3k:[28px] overflow-hidden">
                    <span className="!text-[#525D73] text-size-XS 3k:text-size-M leading-none">
                        {prev?.toFixed(2)}
                    </span>
                    <span className="ri-arrow-up-s-fill text-[22px] 3k:text-[32px] dark:!text-[--loglines-gray-v6]"></span>
                </div>
            )
        }

        if (prev < 0) {
            return (
                <div className="bg-[#EEBEBF] px-[4px] flex items-center justify-center rounded-[4px] h-[18px] 3k:[28px] overflow-hidden">
                    <span className="!text-[#525D73] text-size-XS 3k:text-size-M leading-none">
                        {prev?.toFixed(2)}
                    </span>
                    <span className="ri-arrow-down-s-fill text-[22px] 3k:text-[32px] dark:!text-[--loglines-gray-v6]"></span>
                </div>
            )
        }

        // prev === selected
        return (
            <div className="bg-[#E0E5EF] px-[4px] flex items-center justify-center rounded-[4px] h-[18px] 3k:[28px] overflow-hidden">
                <span className="!text-[#525D73] text-size-XS 3k:text-size-M leading-none">
                    {prev?.toFixed(2)}
                </span>
                <div className="ml-1 w-2 3k:w-[18px] h-[2px] 3k:h-[12px] !bg-[#5B6C7C]"></div>
            </div>
        )
    }

    return (
        <div className="flex flex-col" title={tooltipText}>
            <span className="text-[#909BAF] text-size-S 3k:text-size-MS">
                {label}
            </span>
            <div className="flex flex-row gap-2 items-center">
                <span className="themes-text-[--loglines-gray-v6] font-light text-size-M 3k:text-size-L">
                    {isSelectedInvalid === true ? 'N/A' : selected?.toFixed(2)}
                </span>
                {renderChangeBox()}
            </div>
        </div>
    )
}

export default InfoBox2
