import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaCloudUploadAlt } from 'react-icons/fa'
export let UserProfile = () => {
    let [Change, SetChange] = useState(false);
    return (
        <>
            <div className="min-h-screen bg-gray-100 p-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Sidebar - Profile Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <div className="flex flex-col items-center">
                                <div className="w-32 h-32 rounded-full overflow-hidden mb-4">
                                    <img
                                        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"
                                        alt="Admin"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h2 className="text-2xl font-semibold text-gray-800 mb-8">Admin</h2>

                                <div className="w-full">
                                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Contact Information</h3>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <FaPhone className="text-gray-600" />
                                            <span>1234567890</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <FaEnvelope className="text-gray-600" />
                                            <span>xyz@gmail.com</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Edit Profile Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-md p-8">
                            {/* Tabs */}
                            <div className="flex gap-8 border-b border-gray-200 mb-8">
                                <button className={`pb-3 border-b-4 ${Change == false ? "border-purple-600 text-purple-600 font-semibold" : "border-none text-black font-semibold"} `} onClick={() => SetChange(false)}>
                                    Edit Profile
                                </button>
                                <button className={`pb-3 font-semibold border-b-4 ${Change == true ? "border-purple-600 text-purple-600 font-semibold" : "border-none text-black font-semibold"}`} onClick={() => SetChange(true)}>
                                    Change Password
                                </button>
                            </div>

                            {/* Form Content */}
                            <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${Change === true ? "hidden" : "block"}`}>
                                {/* Left Column - Image Upload */}
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-3">
                                        Choose Image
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
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Name"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="Email"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            Mobile Number
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Number"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        />
                                    </div>


                                </div>

                                <div className="mt-8">
                                    <button className="bg-purple-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors">
                                        Update Profile
                                    </button>
                                </div>
                            </div>


                            {/* Left Column - Image Upload */}
                            <div className={`mx-auto p-2 w-full ${Change == true ? 'block' : 'hidden'}`}>
                                <div className="space-y-6 w-full">
                                    {/* Current Password */}
                                    <div>
                                        <label className="block text-gray-800 font-semibold mb-2 w-full">
                                            Current Password
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="Current Password"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-400"
                                        />
                                    </div>

                                    {/* New Password */}
                                    <div>
                                        <label className="block text-gray-800 font-semibold mb-2">
                                            New Password
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="New Password"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-400"
                                        />
                                    </div>

                                    {/* Confirm Password */}
                                    <div>
                                        <label className="block text-gray-800 font-semibold mb-2">
                                            Confirm Password
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="Confirm Password"
                                            className="w-full px-4 py-3 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-400"
                                        />
                                    </div>

                                    {/* Change Password Button */}
                                    <div className="pt-4">
                                        <button className="bg-purple-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors">
                                            Change Password
                                        </button>
                                    </div>
                                </div>
                            </div>



                            {/* Update Button */}

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}