import { IoFunnel } from "react-icons/io5";
import { Link } from "react-router-dom";
export let ViewTestimonial = () => {
    return (
        <>
            <div className="font-bold  mt-[30px]">
                <div className="max-w-[1220px] mx-auto ">
                    <div className="flex justify-between items-center p-4.5 bg-[#f1f5f9] border rounded">
                        <h1 className="text-[30px] font-medium">View Testimonial</h1>

                        <div className="flex items-center gap-3">
                            <span className="p-3.5 bg-blue-600 rounded-xl text-white"><IoFunnel /></span>

                            <button className="px-4 bg-green-600 py-1.5 text-white rounded">Change Status</button>
                            <button className="px-4 bg-red-600 py-1.5 text-white rounded">Delete</button>
                        </div>
                    </div>

                    <table className="w-full bg-[#1f2937] table-fixed">
                        <thead className=" w-full bg-[#4b5563] rounded-2xl">
                            <tr className="">
                                {/* checkbox */}
                                <td className="px-4 py-2.5">
                                    <input type="checkbox" />
                                </td>

                                {/* name */}
                                <th className=" font-semibold w-[20%] text-white px-4 py-2.5">
                                    Material Name
                                </th>
                                <th className=" text-white py-2.5 text-center  w-[20%]">
                                    Image
                                </th>
                                <th className=" text-white py-2.5 text-center  w-[15%]">
                                    Designation
                                </th>
                                <th className=" text-white py-2.5 text-center w-[15%]">
                                    Rating
                                </th>


                                <th className=" text-white py-2.5 text-center w-[10%]">
                                    Order
                                </th>

                                {/* status */}
                                <th className="px-4 py-2.5 text-white text-center w-[10%]">
                                    Status
                                </th>

                                {/* action */}
                                <th className="px-4 py-2.5 text-white text-center w-[10%]">
                                    Action
                                </th>
                            </tr>

                        </thead>

                        <tbody>
                            <tr className="">
                                {/* checkbox */}
                                <td className="p-4 ">
                                    <input type="checkbox" className="" />
                                </td>

                                <td className="p-4 font-semibold  text-white w-[20%] text-center">
                                    Neil Sims
                                </td>
                                <td className="p-4 text-gray-300 text-center w-[20%]">
                                    <figure className="flex justify-center">
                                        <img src="https://packshifts.in/images/iso.png" alt="" className=" object-fit-contain" width={40} />
                                    </figure>
                                </td>
                                <td className="p-4 font-semibold w-[15%] text-white text-center">
                                    CEO Of SunPark
                                </td>
                                <td className="p-4 font-semibold text-white w-[10%] text-center">
                                    5
                                </td>
                                <td className="p-4 text-gray-300 w-[10%] text-center">
                                    1
                                </td>

                                {/* status */}
                                <td className="p-4 text-center w-[10%]">
                                    <span className="px-4 py-1 rounded-full bg-green-500 text-sm font-medium">
                                        Active
                                    </span>
                                </td>

                                {/* action */}
                                <td className="p-4 w-[10%]">
                                    <div className="flex justify-center w-full">
                                        <Link to={'/Testimonial/edit/1'}>
                                            <button className="w-10 h-10 bg-blue-600 rounded-full cursor-pointer flex items-center justify-center text-center">
                                                ✏️
                                            </button>
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}