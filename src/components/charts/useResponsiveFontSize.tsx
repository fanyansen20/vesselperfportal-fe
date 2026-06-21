// hooks/useResponsiveFontSize.ts
import { useEffect, useState } from 'react'

type ResponsiveFontSizeOptions = {
    breakpoints: number[] // e.g. [1280, 1920, 3840]
    sizes: number[] // e.g. [12, 14, 18, 24] — must be breakpoints.length + 1
}

export function useResponsiveFontSize({
    breakpoints,
    sizes,
}: ResponsiveFontSizeOptions) {
    if (sizes.length !== breakpoints.length + 1) {
        throw new Error('Sizes array must be one longer than breakpoints array')
    }

    const getFontSize = (width: number) => {
        for (let i = 0; i < breakpoints.length; i++) {
            if (width < breakpoints[i]) {
                return sizes[i]
            }
        }
        return sizes[sizes.length - 1] // fallback to the largest
    }

    const [fontSize, setFontSize] = useState(() =>
        getFontSize(window.innerWidth),
    )

    useEffect(() => {
        const handleResize = () => {
            setFontSize(getFontSize(window.innerWidth))
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [breakpoints, sizes])

    return fontSize
}
