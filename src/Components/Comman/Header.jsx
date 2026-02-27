import { GiHamburgerMenu } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { Link } from "react-router-dom";
import { RiProfileFill } from "react-icons/ri";
import { FaLock } from "react-icons/fa";
import "./Header.css"

export let Header = () => {
    return (
        <>
            <div className="p-4 flex justify-between border-b-2 border-gray-300 items-center">
                <div className="flex gap-4 items-center">
                    <GiHamburgerMenu className="text-[20px] text-gray-500 font-medium" />
                    <h1 className="text-[20px] text-gray-500 font-medium">Dashboard</h1>
                </div>

                <figure className="w-[48px] h-[48px] relative figurehide">
                    <img src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" alt="" className="rounded-full w-full h-full" />
                    <div className="absolute py-1 left-[-350%] w-[180px] border border-gray-400 rounded flex flex-col top-full divinside bg-white">
                        <div className="flex items-center gap-2 py-1.5 px-2 border-b border-gray-400 hover:text-blue-500">
                            <CgProfile />
                            <Link to={'/profile'}>
                                Profile
                            </Link>
                        </div>
                        <div className="flex items-center gap-2 py-1.5 px-2  border-b border-gray-400 hover:text-blue-500">
                            <RiProfileFill />
                            <Link to={'/companyProfile'}>
                                Comapany Profile
                            </Link>
                        </div>
                        <div className="flex items-center gap-2 py-1.5 px-2  hover:text-blue-500">
                            <FaLock />
                            <Link>
                                Logout
                            </Link>
                        </div>
                    </div>
                </figure>
            </div>
        </>
    )
}