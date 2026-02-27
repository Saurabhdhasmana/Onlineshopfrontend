import axios from "axios";
import { useEffect, useState } from "react";
import { IoFunnel } from "react-icons/io5";
import { Link } from "react-router-dom";
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic-light-dark.css';
import { toast } from "react-toastify";

export let ViewSubSubCategory = () => {

    let [data, setData] = useState([]);
    let [path, setPath] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPage] = useState(1);
    const [change, setchangeData] = useState([]);

    let url = import.meta.env.VITE_API_URL;

    // console.log("current page", currentPage);

    let getAllData = async () => {
        let data = await axios.post(`${url}/subsubcategory/add`, { page: currentPage });
        setTotalPage(data.data._paginate.total_pages);
        console.log("all data", data.data._paginate)
        if (data.data._status) {
            setData(data.data.findData);
            setPath(data.data.path);
        }
    }

    let changeStatus = async () => {
        let changeData = await axios.put(`${url}/subsubcategory/status-change`, { ids: change });
        if (changeData.data._status) {
            toast.success(changeData.data._message)
            getAllData();
            setchangeData([])
        }
        // console.log("change data is", changeData);
    }

    let deleteCategory = async () => {
        let deleteData = await axios.put(`${url}/subsubcategory/multi-delete`, { ids: change });
        console.log("deleted data",deleteData)
        if (deleteData.data._status) {
            toast.success(deleteData.data._message);
            getAllData();
        }
    }

    let setChange = (e) => {
        if (e.target.checked) {
            setchangeData([...change, e.target.value])
        } else {
            setchangeData(change.filter((user) => user != e.target.value));
        }
    }

    // console.log(change);

    // console.log("total page", totalPages)
    // let editsubsubCategory = async () => {
    //     if (id) {
    //         console.log("chal raha hai kya");
    //         let getSingleData = await axios.get(`${url}/subsubcategory/edit/${id}`);
    //         console.log("single data is", getSingleData)
    //     }
    // }

    // useEffect(() => {
    //     editsubsubCategory();
    // }, [id])



    // console.log("data is", data)
    useEffect(() => {
        getAllData()
    }, [currentPage])

    return (
        <>
            <div className="font-bold  mt-[30px]">
                <div className="max-w-[1220px] mx-auto ">
                    <div className="flex justify-between items-center p-4.5 bg-[#f1f5f9] border rounded">
                        <h1 className="text-[30px] font-medium">View SubSubCategory</h1>

                        <div className="flex items-center gap-3">
                            <span className="p-3.5 bg-blue-600 rounded-xl text-white"><IoFunnel /></span>

                            <button className="px-4 bg-green-600 py-1.5 text-white rounded" onClick={changeStatus}>Change Status</button>
                            <button className="px-4 bg-red-600 py-1.5 text-white rounded" onClick={deleteCategory}>Delete</button>
                        </div>
                    </div>

                    <table className="w-full bg-[#1f2937] table-fixed">
                        <thead className=" w-full bg-[#4b5563] rounded-2xl">
                            <tr className="">
                                {/* checkbox */}
                                <th className="px-4 py-2.5 w-[5%]">
                                    <input type="checkbox" />
                                </th>

                                {/* name */}
                                <th className=" font-semibold w-[15%] text-white px-4 py-2.5">
                                    Category
                                </th>
                                <th className=" text-white py-2.5 text-center w-[15%]">
                                    Sub Category
                                </th>

                                <th className=" text-white py-2.5 text-center w-[15%]">
                                    Sub Sub Category
                                </th>

                                <th className=" text-white py-2.5 text-center w-[15%]">
                                    Image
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
                            {
                                data?.length >= 1 ? data?.map((user, index) => {
                                    return (
                                        <tr key={index} className="border border-gray-500">
                                            {/* checkbox */}
                                            <td className="px-4 py-2.5 w-[5%]">
                                                <input type="checkbox" onChange={setChange} value={user?._id} checked={change.includes(user._id) ? true : false} />
                                            </td>

                                            <td className="p-4 font-semibold w-[20%] text-white text-center">
                                                {user?.categoryId.categoryName}
                                            </td>
                                            <td className="p-4 font-semibold w-[15%] text-white text-center">
                                                {user?.subCategoryId.subcategoryName}
                                            </td>
                                            <td className="p-4 font-semibold w-[10%] text-white text-center">
                                                {user?.subsubCategoryName}
                                            </td>
                                            <td className="p-4 text-gray-300 text-center">
                                                <div className="flex justify-center">
                                                    <img src={path + user.subsubCategoryImage} alt="" className="w-10 h-10" />
                                                </div>
                                            </td>
                                            <td className="p-4 text-gray-300 text-center">
                                                {user?.subsubCategoryOrder}
                                            </td>

                                            {/* status */}
                                            <td className="p-4 text-center">
                                                <span className="px-4 py-1 rounded-full bg-green-500 text-sm font-medium">
                                                    {user?.subsubCategoryStatus == true ? "Active" : "DeActive"}
                                                </span>
                                            </td>

                                            {/* action */}
                                            <td className="p-4">
                                                <div className="flex justify-center">
                                                    <Link to={`/subsubcategory/edit/${user._id}`}>
                                                        <button className="w-10 h-10 bg-blue-600 cursor-pointer rounded-full flex items-center justify-center text-center">
                                                            ✏️
                                                        </button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                }) : <tr><td colSpan={8} className="p-2.5 text-white text-center">Data Not Found</td></tr>
                            }
                        </tbody>
                    </table>
                    <div className="fixed bottom-5 left-[50%]">
                        <ResponsivePagination
                            current={currentPage}
                            total={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    </div>

                </div>
            </div>
        </>
    )
}