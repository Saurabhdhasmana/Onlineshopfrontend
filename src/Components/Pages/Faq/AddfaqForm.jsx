import axios from "axios";
import { useEffect, useState } from "react"
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

export let AddfaqForm = () => {

    let nevigate = useNavigate();
    let { id } = useParams();
    console.log("id is", id)
    let url = import.meta.env.VITE_API_URL;

    let [formData, setFormData] = useState({
        faqQuestion: '',
        faqAnswer: '',
        faqOrder: ''
    });

    let setChange = (e) => {
        let data = { ...formData };
        data[e.target.name] = e.target.value
        setFormData(data);
    }

    let handleSubmit = async (e) => {
        e.preventDefault();
        if (id) {
            let data = await axios.put(`${url}/faq/update/${id}`, formData);
            if (data.data._status) {
                toast.success(data.data.message);
                nevigate('/faq/view');
            } else {
                console.log("fasle", data.data.data)
                for (let obj of data.data.data) {
                    for (let key in obj)
                        toast.error(obj[key]);
                }
            }
            console.log("data is", data);
        } else {
            console.log(formData);
            let data = await axios.post(`${url}/faq/create`, formData);
            if (data.data._status) {
                toast.success(data.data.message);
                setFormData({
                    faqQuestion: '',
                    faqAnswer: '',
                    faqOrder: ''
                })
                nevigate('/faq/view');
            }
            else {
                console.log("fasle", data.data)
                for (let obj of data.data.data) {
                    for (let element in obj) {
                        toast.error(obj[element])
                    }
                }
            }
        }

    }

    let getSingleData = async () => {
        if (id) {
            let data = await axios.get(`${url}/faq/single-data/${id}`);
            if (data.data._status) {
                setFormData(data.data.singleData);
            }
        }
        else {
            setFormData({
                faqQuestion: '',
                faqAnswer: '',
                faqOrder: ''
            })
        }
    }

    useEffect(() => {
        getSingleData();
    }, [id]);




    return (
        <>
            <div className="min-h-screen bg-gray-50 p-8">
                <div className="max-w-[1220px] mx-auto bg-white rounded-lg shadow-sm border border-gray-200">
                    {/* Header */}
                    <div className="border-b border-gray-200 px-8 py-6">
                        <h1 className="text-2xl font-semibold text-gray-900">{id ? "Update Faq" : "Add Faq"}</h1>
                    </div>

                    {/* Form Content */}
                    <div className="p-5 space-y-6">
                        {/* Color Name */}

                        <form action="" method="post" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-base font-medium text-gray-900 mb-2">
                                    Question
                                </label>
                                <input
                                    type="text"
                                    placeholder="Question"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    name="faqQuestion"
                                    onChange={setChange}
                                    value={formData.faqQuestion}
                                />
                            </div>

                            <div className="mt-5">
                                <label className="block text-base font-medium text-gray-900 mb-2">
                                    Answer
                                </label>
                                <textarea onChange={setChange} placeholder="Answer" name="faqAnswer" id="" className="px-4 py-2.5 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent" value={formData.faqAnswer} rows={6}></textarea>
                            </div>

                            {/* Order */}
                            <div className="mt-5">
                                <label className="block text-base font-medium text-gray-900 mb-2">
                                    Order
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter Order"
                                    name="faqOrder"
                                    onChange={setChange}
                                    value={formData.faqOrder}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                />
                            </div>

                            {/* Add Color Button */}
                            <div className="pt-2 mt-5">
                                <button className="px-6 py-2.5 bg-purple-600 text-white font-medium rounded-md hover:bg-purple-700 transition-colors">
                                    {id ? "Update Faq" : "Add Faq"}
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