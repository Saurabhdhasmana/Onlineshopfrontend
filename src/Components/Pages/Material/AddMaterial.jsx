import axios from "axios";
import { useEffect, useState } from "react"
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';

export let AddMaterial = () => {
    const navigate = useNavigate();
    let url = import.meta.env.VITE_API_URL;
    let { id } = useParams();


    let [formData, setFormData] = useState({
        materialName: '',
        materialOrder: ''
    });

    let setChange = (e) => {
        let data = { ...formData };
        data[e.target.name] = e.target.value;
        setFormData(data);
    }

    let handleSubmit = async (e) => {
        e.preventDefault();
        if (id) {
            let data = await axios.put(`${url}/material/update/${id}`, formData);
            console.log("data staus", data.data._status)
            if (data.data._status) {
                console.log("kya", data.data._message)
                toast.success(data.data._message);
                navigate('/material/view');
            } else {
                console.log(data.data)
                for (let obj of data.data.data) {
                    for (let key in obj) {
                        toast.error(obj[key]);
                    }
                }
            }
            console.log("data is hn", data);
        }
        else {
            let data = await axios.post(`${url}/material/create`, formData);
            console.log(data);
            if (data.data._status) {
                toast.success(data.data._message);
                setFormData({
                    materialName: '',
                    materialOrder: ''
                })
                navigate('/material/view');
            } else {
                for (let element of data.data.data) {
                    for (let key in element) {
                        toast.error(element[key])
                    }
                }
            }
        }

    }

    let getSingleData = async () => {
        let data = await axios.get(`${url}/material/edit/${id}`);
        console.log("data", data)
        if (data.data._status) {
            setFormData(data.data.getSingleData);
        }
    }

    useEffect(() => {
        if (id) {
            getSingleData();
        }
        else {
            setFormData({
                materialName: '',
                materialOrder: ''
            })
        }
    }, [id]);




    return (
        <>
            <div className="min-h-screen bg-gray-50 p-8">
                <div className="max-w-[1220px] mx-auto bg-white rounded-lg shadow-sm border border-gray-200">
                    {/* Header */}
                    <div className="border-b border-gray-200 px-8 py-6">
                        <h1 className="text-2xl font-semibold text-gray-900"> {id ? "Update Material" : "Add Material"}</h1>
                    </div>
                    {/* Form Content */}
                    <form action="" method="post" onSubmit={handleSubmit}>
                        <div className="p-8 space-y-6">
                            {/* Color Name */}
                            <div>
                                <label className="block text-base font-medium text-gray-900 mb-2">
                                    Material Name
                                </label>
                                <input
                                    name="materialName"
                                    onChange={setChange}
                                    type="text"
                                    value={formData?.materialName}
                                    placeholder="Enter Material Name"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-base font-medium text-gray-900 mb-2">
                                    Order
                                </label>
                                <input
                                    type="number"
                                    value={formData?.materialOrder}
                                    onChange={setChange}
                                    name="materialOrder"
                                    placeholder="Enter Order"

                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                />
                            </div>

                            <div className="pt-2">
                                <button className="px-6 py-2.5 bg-purple-600 text-white font-medium rounded-md hover:bg-purple-700 transition-colors">
                                    {id ? "Update Material" : "Add Material"}
                                </button>
                            </div>
                        </div>
                    </form>

                </div>

                {/* Footer */}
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