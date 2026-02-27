import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export let AddCountryForm = () => {
    let nevigate = useNavigate();

    let [singleData, setSingleData] = useState(null);
    let apiUrl = import.meta.env.VITE_API_URL;
    // console.log(apiUrl)
    let { id } = useParams();

    let handleSubmit = async (e) => {
        e.preventDefault();
        let formData = {
            countryName: e.target.countryName.value,
            countryOrder: e.target.countryOrder.value
        }
        if (id) {
            console.log("abe yrr", singleData)
            let data = await axios.put(`${apiUrl}/country/update/${id}`, formData);
            if (data.data._status) {
                toast.success(data.data._message);
                nevigate('/country/view');
            } else {
                for (let obj of data.data.data) {
                    for (let element in obj) {
                        toast.error(obj[element])
                    }
                }
            }
            console.log("data is", data);
        } else {
            await axios.post(`${apiUrl}/country/create`, formData);
            nevigate('/country/view');
        }
    }

    let getSingleData = async () => {
        let data = await axios.get(`${apiUrl}/country/edit/${id}`);
        if (data.data._status) {
            setSingleData(data.data.data)
        }
        console.log(data);
    }



    useEffect(() => {
        if (id) {
            getSingleData();
        }
        else {
            setSingleData(null)
        }
    }, [id])


    return (
        <>
            <div className="min-h-screen bg-gray-50 p-8">
                <div className="max-w-[1220px] mx-auto bg-white rounded-lg shadow-sm border border-gray-200">
                    {/* Header */}
                    <div className="border-b border-gray-200 px-8 py-6">
                        <h1 className="text-2xl font-semibold text-gray-900"> {singleData ? "Update Country" : "Add Country"} </h1>
                    </div>

                    {/* Form Content */}
                    <div className="p-5 space-y-6">
                        {/* Color Name */}

                        <form action="" method="post" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-base font-medium text-gray-900 mb-2">
                                    Country Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter Country Name"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    name="countryName"
                                    defaultValue={singleData?.countryName}
                                />
                            </div>


                            {/* Order */}
                            <div className="mt-5">
                                <label className="block text-base font-medium text-gray-900 mb-2">
                                    Order
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter Order"
                                    name="countryOrder"
                                    defaultValue={singleData?.countryOrder}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                />
                            </div>

                            {/* Add Color Button */}
                            <div className="pt-2 mt-5">
                                <button className="px-6 py-2.5 bg-purple-600 text-white font-medium rounded-md hover:bg-purple-700 transition-colors">
                                    {singleData ? "Update Country" : "Add Country"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="max-w-[1220px] mx-auto mt-8 flex items-center justify-between text-sm text-gray-600">
                    <div>© 2025 WsCube Tech™. All Rights Reserved.</div>
                    <div>
                        Design By <span className="text-blue-600 font-medium">WsCube Tech</span>
                    </div>
                </div>
            </div>
        </>
    )
}