import React, { useContext } from 'react';
import { FaTrash, FaEye } from 'react-icons/fa';
import { GlobalContext } from '../Context/MainContext';


export default function OrdersList() {

    let { modal, openModal } = useContext(GlobalContext);

    return (
        <>

            <div className="min-h-screen bg-gray-50 p-8">
                <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-sm">
                    {/* Header */}
                    <div className="border-b border-gray-200 p-6">
                        <h1 className="text-3xl font-bold text-gray-900">Order's List</h1>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4 text-left">
                                        <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors duration-200 flex items-center gap-2">
                                            <FaTrash className="text-sm" />
                                            Delete
                                        </button>
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                        S. NO.
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                        ORDER ID
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                        NAME
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                        QUANTITY
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                        PRICE
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                        DATE
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                        STATUS
                                    </th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                                        VIEW
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr className="hover:bg-gray-50 transition-colors duration-150">
                                    <td className="px-6 py-4">
                                        <input
                                            type="checkbox"
                                            className="w-5 h-5 rounded border-gray-300 text-blue-500 focus:ring-blue-500 cursor-pointer"
                                        />
                                    </td>
                                    <td className="px-6 py-4 text-gray-900 font-medium">1</td>
                                    <td className="px-6 py-4 text-gray-700">Frank01</td>
                                    <td className="px-6 py-4 text-gray-700">Roshan Chaurasia</td>
                                    <td className="px-6 py-4 text-gray-700">2</td>
                                    <td className="px-6 py-4 text-gray-700">₹ 3500</td>
                                    <td className="px-6 py-4 text-gray-700">10/06/2024</td>
                                    <td className="px-6 py-4 text-gray-700">Processing...</td>
                                    <td className="px-6 py-4">


                                        <button className="text-gray-900 hover:text-blue-600 font-medium transition-colors duration-150 flex items-center gap-2" onClick={() => openModal(true)}>
                                            <FaEye className="text-lg" />
                                            View
                                        </button>

                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}