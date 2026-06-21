const useDropdown = () => {
    // variant = yansen-default | yansen-positive | yansen-caution | yansen-negative | yansen-active | yansen-disabled | yansen-selected
    const getLabelColor = (variant: string) => {
        switch (variant) {
            case 'yansen-default':
                return 'themes-text-yansen-gray-v5'
            case 'yansen-positive':
                return 'themes-text-yansen-leafgreen-v6'
            case 'yansen-caution':
                return 'themes-text-yansen-yellow-v6'
            case 'yansen-negative':
                return 'themes-text-yansen-burnorange-v6'
            case 'yansen-active':
                return 'themes-text-yansen-blue-v3'
            case 'yansen-disabled':
                return 'themes-text-yansen-gray-v3)'
            case 'yansen-selected':
                return 'themes-text-yansen-gray-v5'
            default:
                return 'themes-text-gray-v6'
        }
    }
    const getListColor = (variant: string) => {
        switch (variant) {
            case 'yansen-default':
                return 'var(--yansen-gray-v5)'
            case 'yansen-positive':
                return 'var(--yansen-leafgreen-v6)'
            case 'yansen-caution':
                return 'var(--yansen-yellow-v6)'
            case 'yansen-negative':
                return 'var(--yansen-burnorange-v6)'
            case 'yansen-active':
                return 'var(--yansen-blue-v5)'
            case 'yansen-disabled':
                return 'var(--yansen-gray-v3)'
            case 'yansen-selected':
                return 'var(--yansen-gray-v5'
            default:
                return 'var(--loglines-gray-v6)'
        }
    }

    const getBorderColor = (variant: string) => {
        switch (variant) {
            case 'yansen-default':
                return 'themes-border-yansen-gray-v2'
            case 'yansen-positive':
                return 'themes-border-yansen-leafgreen-v2'
            case 'yansen-caution':
                return 'themes-border-yansen-yellow-v1'
            case 'yansen-negative':
                return 'themes-border-yansen-burnorange-v1'
            case 'yansen-active':
                return 'themes-border-yansen-blue-v2'
            case 'yansen-disabled':
                return 'themes-border-yansen-gray-v4'
            case 'yansen-selected':
                return 'themes-border-yansen-gray-v2'
            default:
                return 'themes-border-gray-v6'
        }
    }

    const getPlaceholderColor = (variant: string) => {
        switch (variant) {
            case 'yansen-default':
                return 'var(--yansen-gray-v2)'
            case 'yansen-positive':
                return 'var(--yansen-leafgreen-v2)'
            case 'yansen-caution':
                return 'var(--yansen-yellow-v1)'
            case 'yansen-negative':
                return 'var(--yansen-burnorange-v2)'
            case 'yansen-active':
                return 'var(--yansen-blue-v2)'
            case 'yansen-disabled':
                return 'var(--yansen-gray-v4)'
            case 'yansen-selected':
                return 'var(--yansen-gray-v2)'
            default:
                return 'var(--yansen-gray-v6)'
        }
    }

    return {
        getLabelColor,
        getListColor,
        getBorderColor,
        getPlaceholderColor,
    }
}

export default useDropdown
