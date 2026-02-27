import { useEffect, useState } from 'react'
import { SketchPicker } from 'react-color'
import axios from "axios";
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
export let AddColorForm = () => {

    let { id } = useParams();
    // console.log(id)
    const navigate = useNavigate();

    let apiUrl = import.meta.env.VITE_API_URL;

    let [formData, setFormData] = useState({
        colorName: '',
        colorCode: '',
        colorOrder: ''
    });
    console.log(formData);


    let editData = async () => {
        let data = await axios.get(`${apiUrl}/color/edit/${id}`);
        setFormData({
            colorName: data.data.singleData.colorName,
            colorCode: data.data.singleData.colorCode,
            colorOrder: data.data.singleData.colorOrder,
        });
    }

    useEffect(() => {

        if (id) {
            editData();
        } else {
            setFormData({
                colorName: '',
                colorCode: '',
                colorOrder: '',
            });
        }

    }, [id]);


    let handleChange = (e) => {
        let data = { ...formData };
        data[e.target.name] = e.target.value;
        setFormData(data);
    }

    let setColorChange = (color) => {
        let data = { ...formData, colorCode: color.hex };
        console.log("data is", data);
        setFormData(data);
    }

    let handleSubmit = async (e) => {
        e.preventDefault();
        if (id) {
            let updatedData = await axios.put(`${apiUrl}/color/update/${id}`, formData);
            console.log("updated data is", updatedData);
            if (updatedData.data._status) {
                toast.success(updatedData.data._message);
                setFormData({
                    colorName: '',
                    colorCode: '',
                    colorOrder: ''
                })
                navigate('/color/view');
            }
        }

        else {
            let data = await axios.post(`${apiUrl}/color/create`, formData);
            console.log("data is", data);
            if (data.data._status) {
                console.log(data.data._status)
                toast.success(data.data._message);
                setFormData({
                    colorName: '',
                    colorCode: '',
                    colorOrder: ''
                })
                navigate('/color/view');
            }

            else {
                for (let element of data.data.data) {
                    for (let obj in element) {
                        toast.error(element[obj]);
                    }
                }
                setFormData({
                    colorName: '',
                    colorCode: '',
                    colorOrder: ''
                })
            }
        }
    }

    // console.log(formData);

    // console.log(colorChange)
    return (
        <>
            <div className="min-h-screen bg-gray-50 p-8">
                <div className="max-w-[1220px] mx-auto bg-white rounded-lg shadow-sm border border-gray-200">
                    {/* Header */}
                    <div className="border-b border-gray-200 px-8 py-6">
                        <h1 className="text-2xl font-semibold text-gray-900">{id ? "Edit Colors" : "Add Colors"}</h1>
                    </div>

                    {/* Form Content */}
                    <div className="p-5 space-y-6">
                        {/* Color Name */}

                        <form action="" method="post" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-base font-medium text-gray-900 mb-2">
                                    Color Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter Color Name"
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    name="colorName"
                                    onChange={handleChange}
                                    value={formData.colorName}
                                />
                            </div>

                            {/* Color Picker */}
                            <div className="mt-5">
                                <label className="block text-base font-medium text-gray-900 mb-2">
                                    Color Picker
                                </label>
                                <SketchPicker
                                    color={formData.colorCode}  // value hai ye color = value.
                                    name="colorCode"
                                    onChange={(color) => setColorChange(color)}
                                />
                                {/* Hidden input for backend */}
                            </div>


                            {/* Order */}
                            <div className="mt-5">
                                <label className="block text-base font-medium text-gray-900 mb-2">
                                    Order
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter Order"
                                    name="colorOrder"
                                    value={formData.colorOrder}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                />
                            </div>

                            {/* Add Color Button */}
                            <div className="pt-2 mt-5">
                                <button className="px-6 py-2.5 bg-purple-600 text-white font-medium rounded-md hover:bg-purple-700 transition-colors">
                                    {id ? "Edit Color" : "Add Color"}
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