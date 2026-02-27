import { useState, useEffect } from "react"
import './AddCategory.css'
import { useNavigate } from "react-router";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export let AddCategory = () => {
    let navigate = useNavigate();
    let image = 'https://i.sstatic.net/Q3vyk.png'
    let [img, setImage] = useState(image);
    let [flag, setFlag] = useState(false);
    let getImage = () => {
        setFlag(true);
        setImage(image);
    }


    let [formData, setFormData] = useState({
        categoryName: '',
        categoryOrder: '',
        categoryImage: ''
    })
    // let [flag, setFlag] = useState(false);
    // let [RURL, serUrl] = useState('');
    let url = import.meta.env.VITE_API_URL
    console.log("url is", url);


    let { id } = useParams();

    let getChangeImage = (e) => {
        console.log("hii", e.target.files[0], "e", e);
        setFlag(true);
        console.log("URL is kya hai", URL.createObjectURL(e.target.files[0]));
        setImage(URL.createObjectURL(e.target.files[0]));
    }

    let handleSubmit = async (e) => {
        e.preventDefault();

        if (id) {
            let data = new FormData(e.target);
            let updatedData = await axios.put(`${url}/category/edit/${id}`, data);
            if (updatedData.data._status) {
                toast.success(updatedData.data._message)
            }
            console.log("updated data is", updatedData.data._status);
            navigate('/category/view');
        }
        else {
            let formData = new FormData(e.target);
            let createdData = await axios.post(`${url}/category/create`, formData);
            if (createdData.data._status) {
                toast.success(createdData.data._message);
            }
            console.log("created data is", createdData);
            navigate('/category/view');
        }
    }

    let getEditData = async () => {
        if (id) {
            let singleData = await axios.get(`${url}/category/get-single/${id}`);
            console.log("single data is id found", singleData);
            setFormData({
                categoryName: singleData.data.data.categoryName,
                categoryOrder: singleData.data.data.categoryOrder,
                categoryImage: singleData.data.path + singleData.data.data.categoryImage
            });
        } else {
            setFormData({
                categoryName: '',
                categoryOrder: '',
                categoryImage: ''
            })
        }
    }

    console.log("form data is after edited", formData)

    useEffect(() => {
        getEditData();
    }, [id])

    return (
        <>
            <div className=" bg-gray-50 p-6">
                <div className="mx-auto bg-white rounded-lg shadow-sm border border-gray-200" style={{ maxWidth: '1220px' }}>
                    {/* Header */}
                    <div className="border-b border-gray-200 px-8 py-6">
                        <h1 className="text-3xl font-semibold text-gray-900">{id ? "Edit" : "Add"} Category</h1>
                    </div>

                    {/* Form Content */}
                    <form action="" onSubmit={handleSubmit} method="post">
                        <div className="p-8">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Left Column - Image Upload */}
                                <div>
                                    <label className="block text-base font-medium text-gray-900 mb-3">
                                        Category Image
                                    </label>
                                    <div className="relative border-2 border-dashed border-gray-300 bg-gray-50 rounded-lg p-4 text-center transition-colors hover:border-purple-500 hover:bg-purple-50 overflow-hidden divhide">
                                        <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" onChange={getChangeImage} name="categoryImage" />
                                        <div className="w-[525px] h-[200px] overflow-hidden">
                                            <img src={flag == true ? img : (id ? formData.categoryImage : img)} className="w-full h-full object-contain" />
                                        </div>

                                        {/* <p className="text-gray-400 text-lg pointer-events-none">Drag and drop</p> */}
                                        <span className="absolute -top-3 text-[25px] text-black font-bold right-0 cursor-pointer" onClick={getImage}>&times;</span>
                                    </div>
                                </div>

                                {/* Right Column - Form Fields */}
                                <div className="space-y-6">
                                    {/* Parent Category Name */}
                                    {/* <div>
                                    <label className="block text-base font-medium text-gray-900 mb-3">
                                        Parent Category Name
                                    </label>
                                    <select
                                        name="parentCategory" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900"
                                    >
                                        <option value="">Select Category</option>
                                        <option value="electronics">Electronics</option>
                                        <option value="clothing">Clothing</option>
                                        <option value="food">Food</option>
                                    </select>
                                </div> */}

                                    {/* Category Name */}
                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Category Name
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Category Name"
                                            name="categoryName"
                                            defaultValue={id ? formData.categoryName : ''}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400" />
                                    </div>

                                    {/* Order */}
                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Order
                                        </label>
                                        <input
                                            type="number"
                                            placeholder="Order"
                                            name="categoryOrder"
                                            defaultValue={id ? formData.categoryOrder : ''}
                                            // onChange={setChange}
                                            // value={formData?.categoryOrder}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="mt-8">
                                <button
                                    className="px-8 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors"
                                >
                                    Add Sub Category
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div >
        </>
    )
}