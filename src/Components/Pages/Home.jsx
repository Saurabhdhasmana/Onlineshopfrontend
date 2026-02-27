import { BreadCrumb } from "../Comman/BreadCrumb"

export let Home = () => {
    return (
        <>
            <BreadCrumb value="Home" value1="DashBoard" />
            <div className="p-4 p-2 font-bold">
                <h1> Home Layout </h1>

                <div className="grid grid-cols-3 mt-5 gap-4">
                    <div className="h-[210px] bg-[#5956d3] rounded-xl p-6 relative text-white shadow-lg">
                        {/* Three dots */}
                        <div className="absolute top-4 right-4 cursor-pointer">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6h.01M12 12h.01M12 18h.01"
                                />
                            </svg>
                        </div>

                        {/* Count */}
                        <h1 className="text-3xl font-bold">
                            26K{" "}
                            <span className="text-sm font-medium opacity-90">
                                (-12.4% ↓)
                            </span>
                        </h1>

                        {/* Label */}
                        <p className="mt-2 text-lg font-semibold opacity-95">
                            Users
                        </p>

                    </div>
                    <div className="h-[210px] bg-[#2998fe] rounded-xl p-6 relative text-white shadow-lg">
                        {/* Three dots */}
                        <div className="absolute top-4 right-4 cursor-pointer">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6h.01M12 12h.01M12 18h.01"
                                />
                            </svg>
                        </div>

                        {/* Count */}
                        <h1 className="text-3xl font-bold">
                            26K{" "}
                            <span className="text-sm font-medium opacity-90">
                                (-12.4% ↓)
                            </span>
                        </h1>

                        {/* Label */}
                        <p className="mt-2 text-lg font-semibold opacity-95">
                            Users
                        </p>

                    </div>
                    <div className="h-[210px] bg-[#fcb01e] rounded-xl p-6 relative text-white shadow-lg">
                        {/* Three dots */}
                        <div className="absolute top-4 right-4 cursor-pointer">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6h.01M12 12h.01M12 18h.01"
                                />
                            </svg>
                        </div>

                        {/* Count */}
                        <h1 className="text-3xl font-bold">
                            26K{" "}
                            <span className="text-sm font-medium opacity-90">
                                (-12.4% ↓)
                            </span>
                        </h1>

                        {/* Label */}
                        <p className="mt-2 text-lg font-semibold opacity-95">
                            Users
                        </p>

                    </div>
                    <div className="h-[210px] bg-red-500 rounded-xl p-6 relative text-white shadow-lg">
                        {/* Three dots */}
                        <div className="absolute top-4 right-4 cursor-pointer">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6h.01M12 12h.01M12 18h.01"
                                />
                            </svg>
                        </div>

                        {/* Count */}
                        <h1 className="text-3xl font-bold">
                            26K{" "}
                            <span className="text-sm font-medium opacity-90">
                                (-12.4% ↓)
                            </span>
                        </h1>

                        {/* Label */}
                        <p className="mt-2 text-lg font-semibold opacity-95">
                            Users
                        </p>

                    </div>
                </div>
            </div>
        </>
    )
}