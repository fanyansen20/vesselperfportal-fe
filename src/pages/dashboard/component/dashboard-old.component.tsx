import logo from 'assets/img/icons/yansen-full-logo.svg'
export function DashboardOLD() {
    return (
        <div className="w-full h-[90vh] bg-white flex justify-center items-center">
            <img
                src={logo}
                alt="Description"
                className="h-auto w-[400px] sm:w-[70%]"
            />
        </div>
    )
}
