import { IoFunnel } from "react-icons/io5";
import { BreadCrumb } from "../../Comman/BreadCrumb"
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
export let ViewProduct = () => {

    let [product, setProduct] = useState([]);
    let [path, setPath] = useState('');

    let url = import.meta.env.VITE_API_URL

    let getAllProducts = async () => {
        let data = await axios.get(`${url}/product/add`);
        console.log("data", data)
        if (data.data._status) {
            setPath(data.data.path)
            setProduct(data.data.data);
        }
    }

    useEffect(() => {
        getAllProducts();
    }, []);

    console.log("product", product);

    return (
        <>
            <BreadCrumb value={"Home"} value1="Product" value2={"/"} value3={"Product Items"} />

            <div className="font-bold  mt-[30px]">
                <div className="max-w-[1220px] mx-auto ">
                    <div className="flex justify-between items-center p-4.5 bg-[#f1f5f9] border rounded">
                        <h1 className="text-[30px] font-medium">View Product</h1>

                        <div className="flex items-center gap-3">
                            <span className="p-3.5 bg-blue-600 rounded-xl text-white"><IoFunnel /></span>

                            <button className="px-4 bg-green-600 py-1.5 text-white rounded" >Change Status</button>
                            <button className="px-4 bg-red-600 py-1.5 text-white rounded" >Delete</button>
                        </div>
                    </div>

                    <table className="w-full bg-[#1f2937] table-fixed">
                        <thead className=" w-full bg-[#4b5563] rounded-2xl">
                            <tr className="">
                                {/* checkbox */}
                                <th className="px-4 py-2.5 w-[3%]">
                                    <input type="checkbox" />
                                </th>
                                <th className="px-4 py-2.5 w-[3%] text-white">
                                    S.No
                                </th>

                                {/* name */}
                                <th className=" font-semibold w-[15%] text-white px-4 py-2.5">
                                    Product Name
                                </th>
                                <th className=" text-white py-2.5 text-center w-[16%]">
                                    Description
                                </th>

                                {/* <th className=" text-white py-2.5 text-center w-[15%]">
                                        Sub Sub Category
                                    </th> */}

                                <th className=" text-white py-2.5 text-center w-[10%]">
                                    Image
                                </th>
                                <th className=" text-white py-2.5 text-center w-[5%]">
                                    Order
                                </th>
                                <th className=" text-white py-2.5 text-center w-[8%]">
                                    BestSelling
                                </th>
                                <th className=" text-white py-2.5 text-center w-[8%]">
                                    price
                                </th>
                                <th className=" text-white py-2.5 text-center w-[8%]">
                                    Actual price
                                </th>

                                {/* status */}
                                <th className="px-4 py-2.5 text-white text-center w-[8%]">
                                    Status
                                </th>

                                {/* action */}
                                <th className="px-4 py-2.5 text-white text-center w-[8%]">
                                    Action
                                </th>
                            </tr>

                        </thead>

                        <tbody>
                            {
                                product.length >= 1 ? product?.map((user, index) => {
                                    return (
                                        <tr className="border border-gray-500" key={index}>
                                            {/* checkbox */}
                                            <td className="px-4 py-2.5 w-[5%]">
                                                <input type="checkbox" value='' />
                                            </td>
                                            <td className="px-4 py-2.5 w-[5%] text-white">
                                                {index + 1}
                                            </td>

                                            <td className="p-4 font-semibold w-[10%] text-white text-center">
                                                {user?.productName}
                                            </td>
                                            <td className="p-4 font-semibold w-[15%] text-white text-center">
                                                {user?.description}
                                            </td>
                                            {/* <td className="p-4 font-semibold w-[10%] text-white text-center">
                                        Sub SubCategory Name
                                    </td> */}
                                            <td className="p-4 text-gray-300 text-center">
                                                <div className="flex justify-center">
                                                    <img src={path + user?.productImage} alt="" className="w-10 h-10" />
                                                </div>
                                            </td>
                                            <td className="p-4 text-gray-300 text-center w-[5%]">
                                                {user?.order}
                                            </td>

                                            <td className="p-4 text-gray-300 text-center w-[8%]">
                                                {user?.isBestselling == 1 ? 'Yes' : 'No'}
                                                {/* {user?.parentCategory.categoryName} */}
                                            </td>

                                            <td className="p-4 text-gray-300 text-center w-[8%]">
                                                {user?.price}
                                                {/* {user?.subCategoryId.subcategoryName} */}
                                            </td>
                                            <td className="p-4 text-gray-300 text-center w-[8%]">
                                                {user?.actualPrice}
                                                {/* {user?.subsubCategoryId.subsubCategoryName} */}
                                            </td>

                                            {/* status */}
                                            <td className="p-4 text-center">
                                                <span className="px-4 py-1 rounded-full bg-green-500 text-sm font-medium">
                                                    Active
                                                </span>
                                            </td>

                                            {/* action */}
                                            <td className="p-4">
                                                <div className="flex justify-center">
                                                    <Link to={`/product/edit/${user._id}`}>
                                                        <button className="w-10 h-10 bg-blue-600 cursor-pointer rounded-full flex items-center justify-center text-center">
                                                            ✏️
                                                        </button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                }) : <tr><td className="text-white p-2.5 text-center">No Product Found</td></tr>
                            }


                        </tbody>
                    </table>


                </div>
            </div>

        </>
    )
}