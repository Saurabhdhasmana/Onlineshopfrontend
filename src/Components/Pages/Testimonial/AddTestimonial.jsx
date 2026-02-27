export let AddTestimonial = () => {
    return (
        <>
            <div className=" bg-gray-50 p-6">
                <div className="mx-auto bg-white rounded-lg shadow-sm border border-gray-200" style={{ maxWidth: '1220px' }}>
                    {/* Header */}
                    <div className="border-b border-gray-200 px-8 py-6">
                        <h1 className="text-3xl font-semibold text-gray-900">Add Testimonial</h1>
                    </div>

                    {/* Form Content */}
                    <div className="p-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Left Column - Image Upload */}
                            <div>
                                <label className="block text-base font-medium text-gray-900 mb-3">
                                    Category Image
                                </label>
                                <div class="relative border-2 border-dashed border-gray-300 bg-gray-50 rounded-lg p-12 text-center transition-colors hover:border-purple-500 hover:bg-purple-50">
                                    <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" />
                                    <svg className="mx-auto h-12 w-12 text-gray-400 mb-3 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                                    </svg>
                                    <p className="text-gray-400 text-lg pointer-events-none">Drag and drop</p>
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
                                        placeholder="Category Name"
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
                                        Designation
                                    </label>
                                    <input
                                        type="number"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900"
                                    />
                                </div>
                                <div>
                                    <label className="block text-base font-medium text-gray-900 mb-3">
                                        Rating
                                    </label>
                                    <input
                                        type="number"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900"
                                    />
                                </div>
                                <div>
                                    <label className="block text-base font-medium text-gray-900 mb-3">
                                        Order
                                    </label>
                                    <input
                                        type="number"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900"
                                    />
                                </div>

                                <div>
                                    <label className="block text-base font-medium text-gray-900 mb-3">
                                        Description
                                    </label>
                                    <textarea name="" id="" className="w-full border border-gray-300 rounded p-2 outline-none" rows={7}>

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
                </div>
            </div>
        </>
    )
}