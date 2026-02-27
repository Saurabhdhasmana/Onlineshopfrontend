import { IoFunnel } from "react-icons/io5";
import { BreadCrumb } from "../../Comman/BreadCrumb"
import { useEffect, useState } from "react";
import { BsSearch } from "react-icons/bs";
import { PiFunnelXFill } from "react-icons/pi";
import axios from "axios";
import { toast } from 'react-toastify';
import { Link } from "react-router-dom";
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic-light-dark.css';


export let ViewMaterial = () => {

    let apiurl = import.meta.env.VITE_API_URL
    // console.log("id is",id)
    let [Show, setShow] = useState(false);
    let [materialData, setMaterialData] = useState([]);
    let [chekedData, setCheckedData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPage, setTotalPage] = useState('');
    const [limit, setLimit] = useState('');


    let getAllMaterialData = async () => {
        let data = await axios.post(`${apiurl}/material/add`, { page: currentPage });
        setLimit(data.data._paginate.limit);
        setTotalPage(data.data._paginate.total_pages);
        setMaterialData(data.data.found);
    }

    useEffect(() => {
        getAllMaterialData();
    }, [currentPage]);

    let setChange = (e) => {
        if (e.target.checked) {
            setCheckedData([...chekedData, e.target.value])
        }
        else {
            setCheckedData(chekedData.filter((user) => user !== e.target.value));
        }
    }

    let deleteMultiData = async () => {
        let deletedData = await axios.post(`${apiurl}/material/multi-delete`, { ids: chekedData });
        if (deletedData.data._status) {
            toast.success(deletedData.data.message);
            getAllMaterialData();
        }
    }

    let changeStatus = async () => {
        if (chekedData.length >= 1) {
            let data = await axios.post(`${apiurl}/material/change-status`, { ids: chekedData });
            if (data.data._status) {
                toast.success(data.data.message);
                getAllMaterialData();
                setCheckedData([]);
            }
        }
    }
    // console.log(chekedData)
    // console.log(materialData)
    console.log(limit);

    return (

        <>
            <BreadCrumb value="Home" value1="Material" value2="/" value3="View" />

            <div className={`flex ml-[3%] gap-2 items-center mt-5 p-3.5 border border-gray-400 mr-6 rounded ${Show == true ? "block" : "hidden"}`}>
                <div className="border border-gray-300 w-75 rounded">
                    <input type="text" name="" id="" className="p-2 w-full" placeholder="Search Name" />
                </div>
                <p className="text-gray-300 p-3 bg-blue-600 rounded"><BsSearch /></p>
            </div>


            <div className="font-bold  mt-[30px]">
                <div className="max-w-[1220px] mx-auto ">
                    <div className="flex justify-between items-center p-4.5 bg-[#f1f5f9] border rounded">
                        <h1 className="text-[30px] font-medium">View Material</h1>

                        <div className="flex items-center gap-3">
                            <span className="p-3.5 bg-blue-600 rounded-xl text-white"> {Show === false ? <IoFunnel onClick={() => setShow(true)} /> : <PiFunnelXFill onClick={() => setShow(false)} />} </span>
                            <button className="px-4 bg-green-600 py-1.5 text-white rounded" onClick={changeStatus}>Change Status</button>
                            <button className="px-4 bg-red-600 py-1.5 text-white rounded cursor-pointer" onClick={deleteMultiData}>Delete</button>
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
                                <td className=" font-semibold w-[15%] text-white px-4 py-2.5 text-center">
                                    Material Name
                                </td>

                                <td className=" font-semibold w-[50%] text-white px-4 py-2.5 text-center">
                                    Material Name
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
                                materialData.length >= 1 ? materialData.map((user, index) => {
                                    return (

                                        <tr className="border border-gray-500" key={index}>
                                            {/* checkbox */}
                                            <td className="p-4">
                                                <input type="checkbox" value={user?._id} onChange={setChange} checked={chekedData.includes(user?._id) ? true : false} />
                                            </td>

                                            <td className="p-4 font-semibold w-[15%] text-white text-center">
                                                {(limit * currentPage) - limit + index + 1}
                                            </td>

                                            <td className="p-4 font-semibold w-[50%] text-white text-center">
                                                {user?.materialName}
                                            </td>

                                            <td className="p-4 text-gray-300">
                                                {user?.materialOrder}
                                            </td>

                                            {/* status */}
                                            <td className="p-4 text-center">

                                                <span className="px-4 py-1 rounded-full bg-green-500 text-sm font-medium">
                                                    {user?.materialStatus == true ? 'Active' : "DeActive"}
                                                    {/* Active */}
                                                </span>
                                            </td>

                                            {/* action */}
                                            <td className="p-4">
                                                <div className="flex justify-center">
                                                    <Link to={`/material/edit/${user?._id}`}>
                                                        <button className="w-10 h-10 bg-blue-600 cursor-pointer rounded-full flex items-center justify-center text-center">
                                                            ✏️
                                                        </button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>

                                    )
                                }) : <tr>
                                    <td colSpan={6} className="text-center text-white">No Data found</td>
                                </tr>
                            }

                        </tbody>
                    </table>

                    <div className="fixed bottom-5 left-[50%]">
                        <ResponsivePagination
                            current={currentPage}
                            total={totalPage}
                            onPageChange={setCurrentPage}
                        />
                    </div>

                </div>
            </div >
        </>
    )
}