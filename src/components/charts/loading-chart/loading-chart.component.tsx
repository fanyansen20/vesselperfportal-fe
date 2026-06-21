const LoadingChart = () => {
    return (
        <div className="animate-pulse space-y- flex flex-col h-full w-full justify-between">
            {/* Top Header Skeleton */}
            <div className="flex justify-between mb-4">
                <div className="bg-gray-300 rounded w-1/4 h-6 3k:h-[28px]"></div>
                <div className="bg-gray-300 rounded w-1/4 h-6 3k:h-[28px]"></div>
            </div>

            {/* Bar Chart Skeleton */}
            <div className="relative flex justify-between items-end space-x-4 w-full overflow-hidden">
                {Array.from({ length: 5 }).map((_, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center space-y-2"
                    >
                        {/* Bar Skeleton */}
                        <div
                            className="bg-purple-300 rounded w-1 3k:w-2"
                            style={{ height: `${Math.random() * 100}%` }}
                        ></div>
                        {/* Label Skeleton */}
                        <div className="bg-gray-300 rounded w-12 3k:w-[58px] h-[20px] 3k:h-[24px]"></div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default LoadingChart
