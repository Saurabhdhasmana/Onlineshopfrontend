
import { IoFunnel } from "react-icons/io5";
import { BreadCrumb } from "../../Comman/BreadCrumb"
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
export let ViewSlider = () => {
    let [data, setData] = useState([]);
    let [check, setCheck] = useState([]);
    let [path, setPath] = useState('');
    let url = import.meta.env.VITE_API_URL;
    console.log("url is", url);

    let getAllData = async () => {
        let data = await axios.get(`${url}/slider/add`);
        if (data) {
            console.log(data);
            setPath(data.data.path);
            setData(data.data.findData);
        }
    }

    let changeStatus = async () => {
        let data = await axios.post(`${url}/slider/change-status`, { ids: check });
        console.log("status", data)
        if (data.data._status) {
            toast.success(data.data._message);
            getAllData();
            setCheck([]);
        }
    }

    let deleteData = async () => {
        let deletedData = await axios.post(`${url}/slider/multi-delete`, { ids: check });
        console.log("deleted data", deletedData.data._status);
        if (deletedData.data._status) {
            toast.success(deletedData.data._message);
            getAllData();
            setCheck([]);
        }
    }

    let setChange = (e) => {
        console.log(e.target.value)
        if (e.target.checked) {
            setCheck([...check, e.target.value])
        } else {
            setCheck(check.filter((user) => user != e.target.value));
        }
    }

    useEffect(() => {
        getAllData();
    }, []);


    return (
        <>
            <BreadCrumb value="Home" value1="Category" value2="/" value3="View" />
            <div className="font-bold  mt-[30px]">
                <div className="max-w-[1220px] mx-auto ">
                    <div className="flex justify-between items-center p-4.5 bg-[#f1f5f9] border rounded">
                        <h1 className="text-[30px] font-medium">View Slider</h1>

                        <div className="flex items-center gap-3">
                            <span className="p-3.5 bg-blue-600 rounded-xl text-white"><IoFunnel /></span>

                            <button className="px-4 bg-green-600 py-1.5 text-white rounded" onClick={changeStatus}>Change Status</button>
                            <button className="px-4 bg-red-600 py-1.5 text-white rounded" onClick={deleteData}>Delete</button>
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
                                data?.length >= 1 ? data?.map((user, index) => {
                                    return (
                                        <tr className="border border-gray-500" key={index}>
                                            {/* checkbox */}
                                            <td className="p-4">
                                                <input type="checkbox" value={user?._id} onChange={setChange} checked={check.includes(user._id) ? true : false} />
                                            </td>

                                            <td className="p-4 font-semibold w-[60%] text-white">
                                                {user?.sliderTitle}
                                            </td>
                                            <td className="p-4 text-gray-300 text-center">
                                                <img src={path + user.sliderImage} alt="" className="w-10 h-10" />
                                            </td>
                                            <td className="p-4 text-gray-300">
                                                {user?.sliderOrder}
                                            </td>

                                            {/* status */}
                                            <td className="p-4 text-center">
                                                <span className="px-4 py-1 rounded-full bg-green-500 text-sm font-medium">
                                                    {user?.changeStatus ? "Active" : "DeActive"}
                                                </span>
                                            </td>

                                            {/* action */}
                                            <td className="p-4">
                                                <div className="flex justify-center">

                                                    <Link to={`/slider/edit/${user._id}`}>
                                                        <button className="w-10 h-10 bg-blue-600 cursor-pointer rounded-full flex items-center justify-center text-center">
                                                            ✏️
                                                        </button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                }) : <tr className="p-2.5"><td className="text-center text-white">No Data Found</td></tr>
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}