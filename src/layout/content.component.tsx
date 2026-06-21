import './layout.style.css'

export default function Content({
    children,
}: {
    children: React.ReactElement
}): React.ReactElement {
    return (
        <div className={`content-container h-[calc(100vh-4rem)] gap-5`}>
            {children}
        </div>
    )
}
