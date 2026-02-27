import axios from "axios";
import { useEffect, useState } from "react";
import { IoFunnel } from "react-icons/io5";
import { Link } from "react-router-dom";
export let Viewwhychoose = () => {

    let url = import.meta.env.VITE_API_URL

    let [data, setData] = useState([]);
    let [path, setPath] = useState('');

    let getAllData = async () => {
        let data = await axios.get(`${url}/whychoose/add`);
        setPath(data.data.path)
        setData(data.data.findData);
    }

    let setChange = () => {

    }

    useEffect(() => {
        getAllData();
    }, [])

    return (
        <>
            <div className="font-bold  mt-[30px]">
                <div className="max-w-[1220px] mx-auto ">
                    <div className="flex justify-between items-center p-4.5 bg-[#f1f5f9] border rounded">
                        <h1 className="text-[30px] font-medium">View SubCategory</h1>

                        <div className="flex items-center gap-3">
                            <span className="p-3.5 bg-blue-600 rounded-xl text-white"><IoFunnel /></span>

                            <button className="px-4 bg-green-600 py-1.5 text-white rounded">Change Status</button>
                            <button className="px-4 bg-red-600 py-1.5 text-white rounded">Delete</button>
                        </div>
                    </div>

                    <table className="w-full bg-[#1f2937]">
                        <thead className=" w-full bg-[#4b5563] rounded-2xl">
                            <tr className="">
                                {/* checkbox */}
                                <th className="px-4 py-2.5 w-[5%]">
                                    <input type="checkbox" />
                                </th>

                                {/* name */}
                                <th className=" font-semibold w-[20%] text-white px-4 py-2.5 text-center">
                                    Title
                                </th>
                                <th className=" text-white py-2.5 text-center w-[15%]">
                                    Image
                                </th>
                                <th className=" text-white py-2.5 text-center w-[25%]">
                                    Description
                                </th>

                                <th className=" text-white py-2.5 text-center">
                                    Order
                                </th>

                                {/* status */}
                                <th className="px-4 py-2.5 text-white text-center">
                                    Status
                                </th>

                                {/* action */}
                                <th className="px-4 py-2.5 text-white text-center">
                                    Action
                                </th>
                            </tr>

                        </thead>

                        <tbody>
                            {
                                data.length >= 1 ? data.map((user, index) => {
                                    return (
                                        <tr className="border border-gray-500" key={index}>
                                            {/* checkbox */}
                                            <td className="p-4 w-[5%] text-center">
                                                <input type="checkbox" onChange={setChange} />
                                            </td>

                                            <td className="p-4 font-semibold w-[20%] text-white text-center">
                                                {user?.Title}
                                            </td>
                                            <td className="p-4 text-gray-300 text-center">
                                                <div className="flex justify-center">
                                                    <img src={path + user?.whychooseImage} alt="" className="w-10 h-10" />
                                                </div>
                                            </td>

                                            <td className="p-4 text-gray-300 text-center w-[25%]">
                                                {user?.whychooseDescription}
                                            </td>

                                            <td className="p-4 text-gray-300 text-center">
                                                {user?.whychooseOrder}
                                            </td>

                                            {/* status */}
                                            <td className="p-4 text-center">
                                                <span className="px-4 py-1 rounded-full bg-green-500 text-sm font-medium">
                                                    Active
                                                </span>
                                            </td>

                                            {/* action */}
                                            <td className="p-4">
                                                <div className="flex justify-center">
                                                    <Link to={"/subcategory/edit/1"}>
                                                        <button className="w-10 h-10 bg-blue-600 cursor-pointer rounded-full flex items-center justify-center text-center">
                                                            ✏️
                                                        </button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                }) : <tr>
                                    <td className="p-2.5 text-white text-center">No Data Found</td>
                                </tr>
                            }


                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}