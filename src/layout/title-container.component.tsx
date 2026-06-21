import React from 'react'

export default function Title({
    title,
    className,
    useBorderBottom = true,
}: any) {
    return (
        <div
            className={`${useBorderBottom ? 'border-b' : ''}themes-border-color ${className}`}
        >
            <div className="p-5 text-xl font-bold uppercase">{title}</div>
        </div>
    )
}
