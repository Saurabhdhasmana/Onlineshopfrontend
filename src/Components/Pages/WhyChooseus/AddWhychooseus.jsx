import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export let AddWhyChooseus = () => {

    let url = import.meta.env.VITE_API_URL
    let nevigate = useNavigate();
    let image = 'https://i.sstatic.net/Q3vyk.png'
    let [img, setImage] = useState(image);

    let getImage = (e) => {
        setImage(URL.createObjectURL(e.target.files[0]));
        // console.log(URL.createObjectURL(e.target.files[0]));
    }


    let handleSubmit = async (e) => {
        e.preventDefault();
        let getFormData = new FormData(e.target);
        let data = await axios.post(`${url}/whychoose/create`, getFormData);
        console.log("data", data)
        if (data.data._status) {
            toast.success(data.data._message);
            nevigate('/viewwhychoose')
        }
    }

    return (
        <>
            <div className=" bg-gray-50 p-6">
                <div className="mx-auto bg-white rounded-lg shadow-sm border border-gray-200" style={{ maxWidth: '1220px' }}>
                    {/* Header */}
                    <div className="border-b border-gray-200 px-8 py-6">
                        <h1 className="text-3xl font-semibold text-gray-900">Add Category</h1>
                    </div>

                    {/* Form Content */}
                    <form action="" method="post" onSubmit={handleSubmit}>
                        <div className="p-8">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Left Column - Image Upload */}
                                <div>
                                    <label className="block text-base font-medium text-gray-900 mb-3">
                                        Category Image
                                    </label>
                                    <div className="relative border-2 border-dashed border-gray-300 bg-gray-50 rounded-lg p-12 flex flex-col items-center justify-center transition-colors hover:border-purple-500 hover:bg-purple-50">

                                        <input
                                            type="file"
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            accept="image/*"
                                            onChange={getImage}
                                            name="whychooseImage"
                                        />

                                        <div className="w-[525px] h-[200px] overflow-hidden flex items-center justify-center">
                                            <img src={img} alt="" className="max-w-full max-h-full object-contain" />
                                        </div>

                                        <p className="text-gray-400 text-lg pointer-events-none mt-4">
                                            Drag and drop
                                        </p>
                                    </div>

                                </div>

                                {/* Right Column - Form Fields */}
                                <div className="space-y-6">
                                    {/* Parent Category Name */}
                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            name="Title"
                                            placeholder="Title"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400" />
                                    </div>

                                    {/* Category Name */}
                                    {/* <div>
                                    <label className="block text-base font-medium text-gray-900 mb-3">
                                        Category Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Category Name"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400" />
                                </div> */}

                                    {/* Order */}
                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Order
                                        </label>
                                        <input
                                            type="number"
                                            placeholder="Order"
                                            name="whychooseOrder"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Description
                                        </label>
                                        <textarea name="whychooseDescription" id="" className="w-full border border-gray-300 rounded p-2 outline-none" rows={7}>

                                        </textarea>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="mt-8">
                                <button
                                    className="px-8 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors"
                                >
                                    Add
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}