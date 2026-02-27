import { BreadCrumb } from "../../Comman/BreadCrumb"
import { IoFunnel } from "react-icons/io5";
import { useState } from "react";
import { PiFunnelXFill } from "react-icons/pi";
import { BsSearch } from "react-icons/bs";
export let ContactEnquiry = () => {
    let [Show, setShow] = useState(false);
    return (
        <>
            <BreadCrumb value={"Home"} value1="Enquiry" value2={"/"} value3={"View"} />

            <div className={`flex ml-[3%] gap-2 items-center mt-5 p-3.5 border border-gray-400 mr-6 rounded ${Show == true ? "block" : "hidden"}`}>
                <div className="border border-gray-300 w-75 rounded">
                    <input type="text" name="" id="" className="p-2 w-full" placeholder="Search Name" />
                </div>
                <p className="text-gray-300 p-3 bg-blue-600 rounded"><BsSearch /></p>
            </div>

            <div className="font-bold  mt-[30px]">
                <div className="max-w-[1220px] mx-auto ">
                    <div className="flex justify-between items-center p-4.5 bg-[#f1f5f9] border rounded">
                        <h1 className="text-[30px] font-medium">Contact Enquiry Management</h1>

                        <div className="flex items-center gap-3">
                            <span className="p-3.5 bg-blue-600 rounded-xl text-white">{Show === false ? <IoFunnel onClick={() => setShow(true)} /> : <PiFunnelXFill onClick={() => setShow(false)} />}</span>

                            <button className="px-4 bg-green-600 py-1.5 text-white rounded">Change Status</button>
                            <button className="px-4 bg-red-600 py-1.5 text-white rounded">Delete</button>
                        </div>
                    </div>

                    <table className="w-full bg-[#1f2937]">
                        <thead className=" w-full bg-[#4b5563] rounded-2xl">
                            <tr className="">
                                {/* checkbox */}
                                <td className="px-4 py-2.5">
                                    <input type="checkbox" />
                                </td>

                                {/* name */}
                                <td className=" font-semibold w-[60%] text-white px-4 py-2.5">
                                    NAME
                                </td>

                                {/* email */}
                                <td className=" text-white px-4 py-2.5">
                                    EMAIL ID
                                </td>

                                {/* mobile */}
                                <td className=" text-white py-2.5">
                                    Mobile Number
                                </td>

                                {/* status */}
                                <td className="px-4 py-2.5 text-white">
                                    Status
                                </td>

                                {/* action */}
                                <td className="px-4 py-2.5 text-white">
                                    Action
                                </td>
                            </tr>

                        </thead>

                        <tbody>
                            <tr className="">
                                {/* checkbox */}
                                <td className="p-4">
                                    <input type="checkbox" />
                                </td>

                                {/* name */}
                                <td className="p-4 font-semibold w-[60%] text-white">
                                    Neil Sims
                                </td>

                                {/* email */}
                                <td className="p-4 text-gray-300">
                                    xyz@gmail.com
                                </td>

                                {/* mobile */}
                                <td className="p-4 text-gray-300">
                                    9876543210
                                </td>

                                {/* status */}
                                <td className="p-4">
                                    <span className="px-4 py-1 rounded-full bg-green-500 text-sm font-medium">
                                        Active
                                    </span>
                                </td>

                                {/* action */}
                                <td className="p-4">
                                    <div className="flex justify-center">
                                        <button className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                                            ✏️
                                        </button>
                                    </div>
                                </td>

                            </tr>

                            <tr className="">

                                {/* checkbox */}
                                <td className="p-4">
                                    <input type="checkbox" />
                                </td>

                                {/* name */}
                                <td className="p-4 font-semibold w-[60%] text-white">
                                    Neil Sims
                                </td>

                                {/* email */}
                                <td className="p-4 text-gray-300">
                                    xyz@gmail.com
                                </td>

                                {/* mobile */}
                                <td className="p-4 text-gray-300">
                                    9876543210
                                </td>

                                {/* status */}
                                <td className="p-4">
                                    <span className="px-4 py-1 rounded-full bg-green-500 text-sm font-medium">
                                        Active
                                    </span>
                                </td>

                                {/* action */}
                                <td className="p-4">
                                    <div className="flex justify-center">
                                        <button className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                                            ✏️
                                        </button>
                                    </div>
                                </td>

                            </tr>
                        </tbody>


                    </table>
                </div>
            </div >
        </>
    )
}