import { IoFunnel } from "react-icons/io5";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { PiFunnelXFill } from "react-icons/pi";
import { BsSearch } from "react-icons/bs";
import { BreadCrumb } from "../../Comman/BreadCrumb"
import axios from "axios";
import { toast } from 'react-toastify';
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic-light-dark.css';



export let ViewColor = () => {
    const apiUrl = import.meta.env.VITE_API_URL;

    let [Show, setShow] = useState(false);
    let [colorData, setColorData] = useState([]);
    let [deletedData, setDeletedData] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState('');
    let [formData, setFormData] = useState({
        name: '',
        code: ''
    });

    console.log("current page is ", currentPage)

    let [dformData, setdFormData] = useState({
        name: '',
        code: '',
    });

    console.log("dformdata", dformData)

    let getAllData = async () => {
        console.log(currentPage);
        let obj = {
            ...dformData,
            currentPage
        }

        let data = await axios.post(`${apiUrl}/color/add`, obj);
        // setCurrentPage(data.data._paginate.currentPage);
        setCurrentPage(currentPage);
        setTotalPages(data.data._paginate.total_pages);
        console.log(data.data._paginate);
        setColorData(data.data.colorsData);
    }

    console.log("color data is", colorData)


    let allClear = (e) => {
        e.preventDefault()
        let obj = {
            name: '',
            code: ''
        }
        setFormData(obj);
        setdFormData(obj);
    }

    useEffect(() => {
        getAllData();
    }, [dformData, currentPage]);

    let DeleteMutiData = async () => {
        let getdeletedData = await axios.post(`${apiUrl}/color/multi-delete`, { ids: deletedData });
        if (getdeletedData.data._status) {
            toast.success(getdeletedData.data._message);
            getAllData();
        }
    }

    // console.log("current page", currentPage)

    let setChange = (e) => {
        if (e.target.checked) {
            setDeletedData([...deletedData, e.target.value]);
        }
        else {
            setDeletedData(deletedData?.filter((user) => user !== e.target.value))
        }
    }

    // let getFormData = (e) => {
    //     let data = { ...formData }
    //     data[e.target.name] = e.target.value;
    //     setFormData(data);
    // }

    let handleSubmit = (e) => {
        e.preventDefault();
        console.log("formdata", formData)
        setdFormData(formData);
    }

    let handleChange = (e) => {
        let obj = { ...formData };
        obj[e.target.name] = e.target.value
        setFormData(obj);
    }

    // let searchData = (e) => {
    //     let Value = e.target.value.trim();
    //     console.log(Value.length)
    //     if (Value.length >= 1) {
    //         let filter = colorData.filter((user) => user.colorName.toLowerCase().includes(Value.toLowerCase()))
    //         console.log("filter data", filter)
    //         setFilteredData(filter);
    //         setCheckData(Value);
    //     }
    //     else {
    //         setCheckData(Value);
    //     }
    // }

    let changeStatus = async () => {
        if (deletedData.length >= 1) {
            let deletedStatus = await axios.post(`${apiUrl}/color/status-change`, { ids: deletedData });
            if (deletedStatus.data._status) {
                toast.success(deletedStatus.data.message)
                getAllData();
                setDeletedData([]);
            }
        }
    }


    console.log(deletedData);

    console.log(colorData);

    // let getAllColorData = checkData.length >= 1 ? filteredData : colorData

    return (
        <>
            <BreadCrumb value={"Home"} value1="Color" value2={"/"} value3={"View"} />

            <form action="" method="post" onSubmit={handleSubmit} className="rounded-1 mt-2">
                <div className={`flex flex-col gap-5 border border-gray-400 p-3.5 relative ${Show == true ? "block" : "hidden"}`}>
                    <div className={`flex ml-[3%] gap-2 items-center mt-5  mr-6 rounded `}>
                        <div className="border border-gray-300 w-75 rounded">
                            <input type="text" name="name" id="" className="p-2 w-full" placeholder="Search Name..." value={formData?.name} onChange={handleChange} />
                        </div>
                        <div className="border border-gray-300 w-75 rounded">
                            <input type="text" name="code" id="" className="p-2 w-full" placeholder="Search code..." value={formData?.code} onChange={handleChange} />
                        </div>
                        {/* <p className="text-gray-300 p-3 bg-blue-600 rounded"><BsSearch /></p> */}
                    </div>

                    <div className="ml-[3%] flex gap-5">
                        <button className="px-4 py-1 border border-gray-400 rounded" onClick={allClear}>Clear</button>
                        <button type="submit" className="px-4 py-1  border border-gray-400 rounded bg-purple-500 text-white">Apply</button>
                    </div>

                    <span className="absolute top-0 right-5 text-[22px] cursor-pointer" onClick={() => setShow(false)}>&times;</span>
                </div>
            </form>

            <div className="font-bold  mt-[30px]">
                <div className="max-w-[1220px] mx-auto ">
                    <div className="flex justify-between items-center p-4.5 bg-[#f1f5f9] border rounded">
                        <h1 className="text-[30px] font-medium">View Color</h1>

                        <div className="flex items-center gap-3">
                            <span className="p-3.5 bg-blue-600 rounded-xl text-white">{Show === false ? <IoFunnel className="cursor-pointer" onClick={() => setShow(true)} /> : <PiFunnelXFill className="cursor-pointer" onClick={() => setShow(false)} />}</span>

                            {
                                deletedData.length >= 1 ? <button className={`px-4 bg-green-600 py-1.5 text-white rounded cursor-pointer`} onClick={changeStatus}>Change Status</button> : <button className={`px-4 bg-gray-400 py-1.5 text-white rounded cursor-not-allowed`} onClick={changeStatus} disabled >Change Status</button>
                            }

                            {
                                deletedData.length >= 1 ? <button className="px-4 bg-red-600 py-1.5 text-white rounded cursor-pointer" onClick={DeleteMutiData}>Delete</button> : <button className="px-4 bg-gray-400 py-1.5 text-white rounded cursor-not-allowed " disabled>Delete</button>
                            }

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

                                <td className=" font-semibold w-[35%] text-white px-4 py-2.5 text-center">
                                    Color Name
                                </td>

                                {/* email */}
                                <td className=" text-white px-4 py-2.5 w-[15%] text-center">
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
                                colorData.length >= 1 ? colorData?.map((user, index) => {
                                    return (
                                        <tr className="border border-gray-500" key={index}>
                                            {/* checkbox */}
                                            <td className="p-4 w-[5%]">
                                                <input type="checkbox" value={user?._id} onChange={setChange} checked={deletedData.includes(user?._id) ? true : false} />
                                            </td>

                                            <td className="p-4 font-semibold text-white w-[5%]">
                                                {index + 1}
                                            </td>

                                            <td className="p-4 font-semibold w-[35%] text-white text-center">
                                                {user?.colorName}
                                            </td>

                                            <td className="p-4 text-gray-300 p-4 w-[15%] text-center">
                                                {user?.colorCode}
                                            </td>

                                            <td className="p-4 text-gray-300 w-[10%]">
                                                {user?.colorOrder}
                                            </td>

                                            {/* status */}
                                            <td className="p-4 text-center">
                                                <span className="px-4 py-1 rounded-full bg-green-500 text-sm font-medium w-[15%]">
                                                    {user.colorStatus ? "Active" : "Deactive"}
                                                </span>
                                            </td>

                                            {/* action */}
                                            <td className="p-4">
                                                <div className="flex justify-center">
                                                    <Link to={`/color/edit/${user?._id}`} >
                                                        <button className="w-10 h-10 bg-blue-600 cursor-pointer rounded-full flex items-center justify-center">
                                                            ✏️
                                                        </button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                }) : <>
                                    <tr>
                                        <td colSpan={6} className="text-white p-2 text-center">No Data found</td>
                                    </tr>
                                </>
                            }

                        </tbody>

                    </table>

                </div>
                <div className="fixed bottom-5 left-[50%]">
                    <ResponsivePagination
                        current={currentPage}
                        total={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </div>


            </div >
        </>
    )
}