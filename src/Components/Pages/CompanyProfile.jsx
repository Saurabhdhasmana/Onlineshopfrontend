import { useState } from "react"
import '../Pages/Category/AddCategory'

export let CompanyProfile = () => {
    let image = 'https://i.sstatic.net/Q3vyk.png'
    let [img, setImage] = useState(image);

    let getChangeImage = (e) => {
        console.log("hii", e.target.files[0]);
        setImage(URL.createObjectURL(e.target.files[0]));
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
                    <div className="p-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Left Column - Image Upload */}
                            <div>
                                <label className="block text-base font-medium text-gray-900 mb-3">
                                    Category Image
                                </label>
                                <div className="relative border-2 border-dashed border-gray-300 bg-gray-50 rounded-lg p-4 text-center transition-colors hover:border-purple-500 hover:bg-purple-50 overflow-hidden divhide">
                                    <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" onChange={getChangeImage} name="cimage" />
                                    <img src={img} className="w-full h-full" />
                                    <p className="text-gray-400 text-lg pointer-events-none">Drag and drop</p>

                                    <span className="absolute -top-3 text-[25px] text-black font-bold right-0 cursor-pointer" onClick={() => setImage(image)}>&times;</span>

                                </div>
                            </div>

                            {/* Right Column - Form Fields */}
                            <div className="space-y-6">
                                {/* Parent Category Name */}
                                <div>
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
                                </div>

                                {/* Category Name */}
                                <div>
                                    <label className="block text-base font-medium text-gray-900 mb-3">
                                        Category Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Category Name"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400" />
                                </div>

                                {/* Order */}
                                <div>
                                    <label className="block text-base font-medium text-gray-900 mb-3">
                                        Order
                                    </label>
                                    <input
                                        type="number"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900"
                                    />
                                </div>


                            </div>
                        </div>
                        <div className="mt-5">
                            <label htmlFor="" className="">Address</label>
                            <textarea name="" id="" className="border border-gray-400 w-full h-35 mt-2 resize-none">

                            </textarea>
                        </div>
                        <div className="mt-5">
                            <label htmlFor="" className="">Address</label>
                            <textarea name="" id="" className="border border-gray-400 w-full h-35 mt-2 resize-none">

                            </textarea>
                        </div>

                        <div className="mt-2">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d13832.935253345564!2d78.71360734999999!3d29.915170250000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1766994021536!5m2!1sen!2sin"

                                className="w-full"
                                height="200"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>

                        <div className="mt-8">
                            <button

                                className="px-8 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors cursor-pointer"
                            >
                                Update Company Profile
                            </button>
                        </div>


                    </div>
                </div>
            </div >
        </>
    )
}