import { IoFunnel } from "react-icons/io5";
import { BreadCrumb } from "../../Comman/BreadCrumb"
import { Link } from "react-router-dom";
import { PiFunnelXFill } from "react-icons/pi";
import { BsSearch } from "react-icons/bs";
import { useEffect, useState } from "react";
import axios from "axios";
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic-light-dark.css'
import { toast } from "react-toastify";


export let ViewCategory = () => {
    let [Show, setShow] = useState(false);
    let [showData, setShowData] = useState([]);
    let [URL, setUrl] = useState('');
    let [Change, getChange] = useState([]);


    const [currentPage, setCurrentPage] = useState(1);
    const [totalPage, settotalPage] = useState('');
    let url = import.meta.env.VITE_API_URL
    // console.log("url is", url);

    let deleteMultiData = async () => {
        let deletedData = await axios.post(`${url}/category/multi-delete`, { ids: Change });
        console.log("deleted data", deletedData);
        if (deletedData.data._status) {
            toast.success(deletedData.data._message);
            getAllData();
            getChange([])
        }
        // console.log(deletedData);
    }


    let getAllData = async () => {
        let obj = {
            page: currentPage
        }
        let data = await axios.post(`${url}/category/add`, obj);
        settotalPage(data.data._paginate.total_pages);
        setUrl(data.data.path)
        setShowData(data.data.addCategory);
    }

    let setChange = (e) => {
        if (e.target.checked) {
            getChange([...Change, e.target.value])
        } else {
            getChange(Change.filter((user) => user != e.target.value))
        }
    }

    let changeStatus = async () => {

        let data = await axios.put(`${url}/category/change-status`, { ids: Change });
        console.log("bc status data", data)
        if (data.data._status) {
            toast.success(data.data._message);
            getAllData();
            getChange([])
        }
        // console.log("chnage status", data)
    }

    // console.log(Change);

    // console.log("current page is", currentPage);
    // console.log("total page is", totalPage);

    useEffect(() => {
        getAllData()
    }, [currentPage]);

    // console.log("showData", showData);

    return (
        <>

            <BreadCrumb value="Home" value1="Category" value2="/" value3="View" />
            <div className={`flex ml-[3%] gap-2 items-center mt-5 p-3.5 border border-gray-400 mr-6 rounded ${Show == true ? "block" : "hidden"}`}>
                <div className="border border-gray-300 w-75 rounded">
                    <input type="text" name="" id="" className="p-2 w-full" placeholder="Search Name" />
                </div>
                <p className="text-gray-300 p-3 bg-blue-600 rounded"><BsSearch /></p>
            </div>

            <div className="font-bold  mt-[30px]">
                <div className="max-w-[1220px] mx-auto ">
                    <div className="flex justify-between items-center p-4.5 bg-[#f1f5f9] border rounded">
                        <h1 className="text-[30px] font-medium">View Category</h1>

                        <div className="flex items-center gap-3">
                            <span className="p-3.5 bg-blue-600 rounded-xl text-white">{Show === false ? <IoFunnel onClick={() => setShow(true)} /> : <PiFunnelXFill onClick={() => setShow(false)} />}</span>
                            <button className="px-4 bg-green-600 py-1.5 text-white rounded" onClick={changeStatus}>Change Status</button>
                            <button className="px-4 bg-red-600 py-1.5 text-white rounded" onClick={deleteMultiData}>Delete</button>
                        </div>
                    </div>

                    <table className="w-full bg-[#1f2937]">
                        <thead className=" w-full bg-[#4b5563] rounded-2xl">
                            <tr className="">
                                {/* checkbox */}
                                <td className="px-4 py-2.5">
                                    <input type="checkbox" />
                                </td>

                                <td className=" font-semibold w-[20%] text-white px-4 py-2.5 text-center">
                                    S.No
                                </td>

                                {/* name */}
                                <td className=" font-semibold w-[40%] text-white px-4 py-2.5">
                                    Material Name
                                </td>

                                <td className=" text-white py-2.5 text-center">
                                    Image
                                </td>

                                <td className=" text-white py-2.5 text-center">
                                    Order
                                </td>

                                {/* status */}
                                <td className="px-4 py-2.5 text-white text-center">
                                    Status
                                </td>

                                {/* action */}
                                <td className="px-4 py-2.5 text-white text-center">
                                    Action
                                </td>

                            </tr>

                        </thead>

                        <tbody>
                            {
                                showData.length >= 1 ? showData?.map((user, index) => {
                                    return (
                                        <tr className="border border-gray-500" key={index}>
                                            {/* checkbox */}
                                            <td className="p-4">
                                                <input type="checkbox" value={user._id} onChange={setChange} checked={Change.includes(user._id) ? true : false} />
                                            </td>
                                            <td className="p-4 font-semibold w-[20%] text-white text-center">
                                                {index + 1}
                                            </td>
                                            <td className="p-4 font-semibold w-[40%] text-white">
                                                {user?.categoryName}
                                            </td>
                                            <td className="p-4 text-gray-300 text-center">
                                                <img src={URL + user?.categoryImage} alt="" className="w-10 h-10" />
                                            </td>
                                            <td className="p-4 text-gray-300">
                                                {user?.categoryOrder}
                                            </td>

                                            {/* status */}
                                            <td className="p-4 text-center">
                                                <span className="px-4 py-1 rounded-full bg-green-500 text-sm font-medium">
                                                    {user.categoryStatus ? "Active" : "DeActive"}
                                                </span>
                                            </td>

                                            {/* action */}
                                            <td className="p-4">
                                                <div className="flex justify-center">

                                                    <Link to={`/category/edit/${user?._id}`}>
                                                        <button className="w-10 h-10 bg-blue-600 cursor-pointer rounded-full flex items-center justify-center text-center">
                                                            ✏️
                                                        </button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                }) : <tr>
                                    <td colSpan={6} className="p-2.5 text-white text-center">No Data Found</td>
                                </tr>
                            }

                        </tbody>
                    </table>
                    <div className="fixed bottom-5 flex left-[50%]">
                        <ResponsivePagination
                            current={currentPage}
                            total={totalPage}
                            onPageChange={setCurrentPage}
                        />
                    </div>

                </div>
            </div>
        </>
    )
}