import axios from "axios";
import { useEffect, useState } from "react";
import { IoFunnel } from "react-icons/io5";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic-light-dark.css';


export let ViewSubCategory = () => {

    let [path, setPath] = useState('');
    let [data, setData] = useState([]);
    let [check, setCheckData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPage] = useState('');
    const [limit, setLimit] = useState('');

    let url = import.meta.env.VITE_API_URL

    let getAllData = async () => {
        let data = await axios.post(`${url}/subcategory/add`, { page: currentPage });
        setTotalPage(data.data._paginate.totalpage)
        setData(data.data.subcatData);
        setLimit(data.data._paginate.limit);
        setPath(data.data.path);
    }

    let setCheckboxChange = (e) => {
        if (e.target.checked) {
            setCheckData([...check, e.target.value])
        } else {
            setCheckData(check.filter((user) => user != e.target.value));
        }
    }

    let ChangeStatus = async () => {
        let data = await axios.post(`${url}/subcategory/change-status`, { ids: check });
        if (data.data._status) {
            toast.success(data.data._message);
            getAllData();
            setCheckData([])
        }
        else {
            toast.error(data.data._message);
        }
        console.log("data is", data);
    }

    console.log("dddd",data)

    console.log("check", check);
    console.log("current page", currentPage);


    let deleteData = async () => {
        // let deleted = await axios.post(`${url}/subcategory/delete`, { ids: check });
        iziToast.question({
            timeout: 20000,
            close: false,
            overlay: true,
            displayMode: 'once',
            id: 'multiDelete',
            zindex: 999,
            title: 'Confirm',
            message: 'Are you sure you want to delete? You wont be able to revert this!',
            position: 'center',
            buttons: [
                ['<button><b>Yes</b></button>', async function (instance, toast) {
                    await axios.post(`${url}/subcategory/delete`, { ids: check });
                    getAllData();
                    instance.hide({ transitionOut: 'fadeOut' }, toast, 'button');
                }, true],
                ['<button>No</button>', function (instance, toast) {
                    instance.hide({ transitionOut: 'fadeOut' }, toast, 'button');
                }],
            ]
        });

        // if (deleted.data._status) {
        //     toast.success(deleted.data._message);
        //     getAllData();
        // }
        // console.log("deleted data is", deleted);
    }


    useEffect(() => {
        getAllData();
    }, [currentPage]);

    console.log("limit is", limit)

    return (
        <>
            <div className="font-bold  mt-[30px]">
                <div className="max-w-[1220px] mx-auto ">
                    <div className="flex justify-between items-center p-4.5 bg-[#f1f5f9] border rounded">
                        <h1 className="text-[30px] font-medium">View SubCategory</h1>

                        <div className="flex items-center gap-3">
                            <span className="p-3.5 bg-blue-600 rounded-xl text-white"><IoFunnel /></span>
                            <button className="px-4 bg-green-600 py-1.5 text-white rounded cursor-pointer" onClick={ChangeStatus}>Change Status</button>
                            <button className="px-4 bg-red-600 py-1.5 text-white rounded cursor-pointer" onClick={deleteData}>Delete</button>
                        </div>
                    </div>

                    <table className="w-full bg-[#1f2937]">
                        <thead className=" w-full bg-[#4b5563] rounded-2xl">
                            <tr className="">
                                {/* checkbox */}
                                <td className="px-4 py-2.5">
                                    <input type="checkbox" />
                                </td>

                                <td className="p-4 text-white">
                                    S.No
                                </td>

                                {/* name */}
                                <td className=" font-semibold w-[30%] text-white px-4 py-2.5 text-center">
                                    Material Name
                                </td>

                                <td className=" font-semibold w-[30%] text-white px-4 py-2.5 text-center">
                                    Parent Name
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
                                data.length >= 1 ? data?.map((user, index) => {
                                    return (
                                        <tr key={index} className="border border-gray-500">
                                            {/* checkbox */}
                                            <td className="p-4">
                                                <input type="checkbox" value={user?._id} onChange={setCheckboxChange} checked={check.includes(user._id) ? true : false} />
                                            </td>
                                            <td className="p-4 text-white">
                                                {(limit * currentPage) - limit + index + 1}
                                            </td>

                                            <td className="p-4 font-semibold w-[30%] text-white text-center">
                                                {user?.subcategoryName}
                                            </td>

                                            <td className="p-4 font-semibold w-[30%] text-white text-center">
                                                {user?.parentCategory.categoryName}
                                            </td>
                                            <td className="p-4 text-gray-300 text-center">
                                                <img src={path + user?.subcategoryImage} alt="" className="w-10 h-10" />
                                            </td>
                                            <td className="p-4 text-gray-300">
                                                {user?.subcategoryOrder}
                                            </td>

                                            {/* status */}
                                            <td className="p-4 text-center">
                                                <span className="px-4 py-1 rounded-full bg-green-500 text-sm font-medium">
                                                    {user?.subcategoryStatus ? "Active" : "DeActive"}
                                                </span>
                                            </td>

                                            {/* action */}
                                            <td className="p-4">
                                                <div className="flex justify-center">
                                                    <Link to={`/subcategory/edit/${user?._id}`}>
                                                        <button className="w-10 h-10 bg-blue-600 cursor-pointer rounded-full flex items-center justify-center text-center">
                                                            ✏️
                                                        </button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                }) : <tr className="">
                                    <td colSpan={8} className=" text-center text-white p-2.5">No data found</td>
                                </tr>
                            }
                        </tbody>
                    </table>
                </div>

                <div className=" fixed left-[50%] bottom-5 ">
                    <ResponsivePagination
                        current={currentPage}
                        total={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>

            </div>
        </>
    )
}