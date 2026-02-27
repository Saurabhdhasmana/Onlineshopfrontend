import { BreadCrumb } from "../../Comman/BreadCrumb"
import { BsSearch } from "react-icons/bs";
import { Link } from "react-router-dom";
import { IoFunnelOutline } from "react-icons/io5";
import { PiFunnelXLight } from "react-icons/pi";

import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export let Viewfaq = () => {
    let url = import.meta.env.VITE_API_URL
    let [show, setShow] = useState(false);
    let [data, setData] = useState([]);
    let [deletedData, setDeletedData] = useState([]);

    let getAllData = async () => {
        let data = await axios.get(`${url}/faq/view`);
        if (data.data._status) {
            setData(data.data.faqData)
        }
    }

    let setdeletedData = async () => {
        let data = await axios.post(`${url}/faq/multi-delete`, { ids: deletedData });
        if (data.data._status) {
            toast.success(data.data.message);
            getAllData();
        }
    }

    let setChange = (e) => {
        if (e.target.checked) {
            setDeletedData([...deletedData, e.target.value])
        } else {
            setDeletedData(deletedData.filter((user) => user !== e.target.value));
        }
    }
    console.log(deletedData)



    useEffect(() => {
        getAllData();
    }, []);

    let changeStatus = async () => {
        if (deletedData.length >= 1) {
            let data = await axios.post(`${url}/faq/change-status`, { ids: deletedData });
            console.log("are yrr..", data);
            if (data.data._status) {
                toast.success(data.data.message);
                setDeletedData([]);
                getAllData();
            }
            console.log(data.data)
        }
    }

    console.log();

    return (
        <>
            <BreadCrumb value={"Home"} value1="Color" value2={"/"} value3={"View"} />

            <div className={`flex ml-[3%] gap-2 items-center mt-5 p-3.5 border border-gray-400 mr-6 rounded ${show == true ? 'block' : "hidden"}`}>
                <div className="border border-gray-300 w-75 rounded">
                    <input type="text" name="search" id="" className="p-2 w-full" placeholder="Search Name" />
                </div>
                <p className="text-gray-300 p-3 bg-blue-600 rounded"><BsSearch /></p>
            </div>

            <div className="font-bold  mt-[30px]">
                <div className="max-w-[1220px] mx-auto ">
                    <div className="flex justify-between items-center p-4.5 bg-[#f1f5f9] border rounded">
                        <h1 className="text-[30px] font-medium">View Faq</h1>

                        <div className="flex items-center gap-3">
                            <span className="p-3.5 bg-blue-600 rounded-xl text-white" onClick={() => setShow(show == true ? false : true)}> {show == true ? <PiFunnelXLight /> : <IoFunnelOutline />} </span>

                            <button className="px-4 bg-green-600 py-1.5 text-white rounded" onClick={changeStatus} >Change Status</button>
                            <button className="px-4 bg-red-600 py-1.5 text-white rounded cursor-pointer" onClick={setdeletedData} >Delete</button>
                        </div>
                    </div>

                    <table className="w-full bg-[#1f2937] table-fixed border-collapse">
                        <thead className=" w-full bg-[#4b5563] rounded-2xl">
                            <tr className="">
                                {/* checkbox */}
                                <td className="px-4 py-2.5 w-[5%]">
                                    <input type="checkbox" />
                                </td>

                                {/* name */}
                                <td className=" font-semibold w-[5%] text-white px-4 py-2.5">
                                    S.No
                                </td>

                                <td className=" font-semibold w-[25%] text-white px-4 py-2.5 text-center">
                                    Color Name
                                </td>

                                {/* email */}
                                <td className=" text-white px-4 py-2.5 w-[25%] text-center">
                                    Code
                                </td>

                                {/* mobile */}
                                <td className=" text-white py-2.5 w-[10%]">
                                    Order
                                </td>

                                {/* status */}
                                <td className="px-4 py-2.5 text-white w-[15%] text-center">
                                    Status
                                </td>

                                {/* action */}
                                <td className="px-4 py-2.5 text-white w-[15%] text-center">
                                    Action
                                </td>
                            </tr>

                        </thead>

                        <tbody>
                            {
                                data.length >= 1 ? data.map((user, index) => {
                                    return (
                                        <tr className="border border-gray-500" key={index}>
                                            {/* checkbox */}
                                            <td className="p-4 w-[5%]">
                                                <input type="checkbox" onChange={setChange} value={user?._id} checked={deletedData.includes(user?._id) ? true : false} />
                                            </td>

                                            <td className="p-4 font-semibold text-white w-[5%]">
                                                {index + 1}
                                            </td>

                                            <td className="p-4 font-semibold w-[25%] text-white text-center">
                                                {user?.faqQuestion}
                                            </td>

                                            <td className="p-4 text-gray-300 w-[25%] text-center">
                                                {user?.faqAnswer}
                                            </td>

                                            <td className="p-4 text-gray-300 w-[10%]">
                                                {user?.faqOrder}
                                            </td>

                                            {/* status */}
                                            <td className="p-4 text-center">
                                                <span className="px-4 py-1 rounded-full bg-green-500 text-sm font-medium w-[15%]">
                                                    {user.faqStatus == true ? "Active" : "DeActive"}
                                                </span>
                                            </td>

                                            {/* action */}
                                            <td className="p-4">
                                                <div className="flex justify-center">
                                                    <Link to={`/faq/edit/${user?._id}`} >
                                                        <button className="w-10 h-10 bg-blue-600 cursor-pointer rounded-full flex items-center justify-center">
                                                            ✏️
                                                        </button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                }) : <tr>
                                    <td colSpan={6} className="text-center p-2">No Data Found</td>
                                </tr>
                            }

                        </tbody>
                    </table>
                </div>
            </div >
        </>
    )
}