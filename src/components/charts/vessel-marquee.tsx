import Marquee from 'react-fast-marquee'
import { useEffect, useRef, useState } from 'react'

interface VesselMarqueeProps {
    vesselNameUnique: string[]
    colorPaletteMain: string[]
}

const VesselMarquee = ({
    vesselNameUnique,
    colorPaletteMain,
}: VesselMarqueeProps) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const [shouldMarquee, setShouldMarquee] = useState(false)

    useEffect(() => {
        const checkOverflow = () => {
            if (
                containerRef.current &&
                contentRef.current &&
                contentRef.current.scrollWidth >
                    containerRef.current.clientWidth
            ) {
                setShouldMarquee(true)
            } else {
                setShouldMarquee(false)
            }
        }

        checkOverflow()
        window.addEventListener('resize', checkOverflow)
        return () => window.removeEventListener('resize', checkOverflow)
    }, [vesselNameUnique])

    return (
        <div
            ref={containerRef}
            className="absolute -top-4 h-9 3k:h-10 bg-[#F2EEEB] flex items-center border-b overflow-hidden dark:bg-[#5B5B5B]"
            style={{ width: 'calc(100% + 2rem)', left: '-1rem' }}
        >
            {shouldMarquee ? (
                <Marquee
                    speed={20}
                    pauseOnHover
                    className="text-size-XS 3k:text-size-S"
                >
                    {vesselNameUnique.map((vessel, idx) => (
                        <div
                            key={vessel}
                            className="flex items-center gap-2 mr-4"
                        >
                            <div
                                className="h-4 w-4 3k:h-[26px] 3k:w-[26px] rounded"
                                style={{
                                    backgroundColor:
                                        colorPaletteMain[
                                            idx % colorPaletteMain.length
                                        ],
                                }}
                            />
                            <p className="whitespace-nowrap text-[#36435C]">
                                {vessel}
                            </p>
                        </div>
                    ))}
                </Marquee>
            ) : (
                <div
                    ref={contentRef}
                    className="flex text-size-XS 3k:text-size-S px-2"
                >
                    {vesselNameUnique.map((vessel, idx) => (
                        <div
                            key={vessel}
                            className="flex items-center gap-2 mr-4"
                        >
                            <div
                                className="h-4 w-4 3k:h-[26px] 3k:w-[26px] rounded"
                                style={{
                                    backgroundColor:
                                        colorPaletteMain[
                                            idx % colorPaletteMain.length
                                        ],
                                }}
                            />
                            <p className="whitespace-nowrap text-[#36435C]">
                                {vessel}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default VesselMarquee
