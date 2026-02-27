import { useEffect, useState } from "react";
import { BreadCrumb } from "../../Comman/BreadCrumb"
import axios from "axios";
import RSelect from 'react-select';
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

export let AddProduct = () => {
    let url = import.meta.env.VITE_API_URL
    let navigate = useNavigate();



    let { id } = useParams();

    let image = "https://i.sstatic.net/Q3vyk.png"
    let [img, setImage] = useState(image);
    let [category, setCategoryData] = useState([]);
    let [subcategory, setSubCategoryData] = useState([]);
    let [subsubcategory, setsubsubCategoryData] = useState([]);
    let [material, setMaterial] = useState([]);
    let [color, setColor] = useState([]);

    // let [change, setcolorChange] = useState([]);
    let [path, setPath] = useState('');
    let [flag, setFlag] = useState(false);
    let [addImage, addmultiImage] = useState([]);
    let [oldImage, setOldImage] = useState([]);
    let [file, setFile] = useState([]);

    let getChange = () => {
        setImage(image);
        setFlag(true);
    }

    let [formData, setFormData] = useState({
        'description': '',
        'isBestselling': '',
        'isToprated': '',
        'isUpselling': '',
        'material': [],
        'color': [],
        'order': '',
        'parentCategory': '',
        'price': '',
        'actualPrice': '',
        'productGallery': [],
        'productImage': [],
        'productName': '',
        'subCategoryId': '',
        'subsubCategoryId': '',
        'totalStocks': ''
    });

    console.log(oldImage)
    let handleSubmit = async (e) => {
        e.preventDefault();
        let data = new FormData(e.target);
        if (id) {

            oldImage.forEach((user) => {
                data.append("existingImage", user);
            })


            let updatedData = await axios.put(`${url}/product/update/${id}`, data);
            if (updatedData.data._status) {
                toast.success(updatedData.data._message);
                navigate('/product/view');
            }
        }
        else {
            let productData = await axios.post(`${url}/product/create`, data);
            // console.log("product data is", productData);
            if (productData.data._status) {
                toast.success(productData.data._message);
                navigate('/product/view');
            }
        }
    }

    let changeImage = (e) => {
        setFlag(true);
        setImage(URL.createObjectURL(e.target.files[0]))
    }

    let setChange = (e) => {

        let obj = { ...formData };
        console.log(e.target.value, e.target.name)
        obj[e.target.name] = e.target.value;
        setFormData(obj);

    }

    let getCategoryData = async () => {
        let data = await axios.get(`${url}/product/category/add`);
        if (data.data._status) {
            setCategoryData(data.data.categoryData);
        }
    }

    let subcategoryChange = async (e) => {

        let obj = { ...formData };
        obj[e.target.name] = e.target.value;
        setFormData(obj);
        let subId = e.target.value;
        if (subId) {
            let data = await axios.get(`${url}/product/subsubcategory/${subId}`);
            if (data.data._status) {
                setsubsubCategoryData(data.data.data);
            }
            // console.log("sub sub category data is", data);
        }
    }

    let getMaterialData = async () => {
        let data = await axios.get(`${url}/product/material`);
        if (data.data._status) {
            setMaterial(data.data.materialData);
        }
    }

    let getColorData = async () => {
        let data = await axios.get(`${url}/product/color`);
        console.log("data is ", data);
        if (data.data._status) {
            setColor(data.data.data);
        }
    }

    let getEditData = async () => {
        if (id) {


            let data = await axios.get(`${url}/product/singleProduct/${id}`);
            setOldImage(data.data.getSingleProduct.productGallery);
            setPath(data.data.path);
            let parentId = data.data.getSingleProduct.parentCategory;
            let subcatId = data.data.getSingleProduct.subCategoryId;

            let subCatData = await axios.get(`${url}/product/subcategory/${parentId}`);
            let subsubCatData = await axios.get(`${url}/product/subsubcategory/${subcatId}`);

            setsubsubCategoryData(subsubCatData.data.data);
            setSubCategoryData(subCatData.data.subCategoryData);

            // console.log("prenet id", parentId)
            if (data.data._status) {
                setFormData(data.data.getSingleProduct);
            }
        } else {
            setFormData({
                'description': '',
                'isBestselling': '',
                'isToprated': '',
                'isUpselling': '',
                'material': [],
                'color': [],
                'order': '',
                'parentCategory': '',
                'price': '',
                'actualPrice': '',
                'productGallery': [],
                'productImage': [],
                'productName': '',
                'subCategoryId': '',
                'subsubCategoryId': '',
                'totalStocks': ''
            })
        }
    }
    // console.log("form data is", formData)

    useEffect(() => {
        getEditData();
    }, [id]);

    useEffect(() => {
        getCategoryData();
        getMaterialData();
        getColorData();
    }, []);


    let allChange = (e) => {
        let obj = { ...formData };
        let arr = [];
        arr.push(e.target.value);
        obj[e.target.name] = arr;
        setFormData(obj);
        arr = [];
        // setColor(arr);
        // console.log("targeted value", e.target.value)
    }


    let categoryChange = async (e) => {
        let obj = { ...formData };
        obj[e.target.name] = e.target.value;
        setFormData(obj);
        let parentId = e.target.value
        if (parentId) {
            let data = await axios.get(`${url}/product/subcategory/${parentId}`);
            if (data.data._status) {
                setSubCategoryData(data.data.subCategoryData)
            }
        } else {
            setSubCategoryData([]);
        }
    }

    let multiImages = id ? [...addImage, ...oldImage] : addImage;

    console.log("multiple images is", multiImages);

    let multiImageChange = (e) => {

        let data = Array.from(e.target.files);
        setFile(data)
        console.log("files", e.target.files);

        let userData = data.map((user) => {
            return URL.createObjectURL(user);
        });

        console.log(userData)
        // if (id) {
        //     let arr = []
        //     for (let i = 0; i < userData.length; i++) {
        //         arr.push(userData[i])
        //     }
        //     setOldImage([...oldImage, ...arr]);
        // }
        addmultiImage(userData);
    }

    let filterData = (data) => {
        console.log(data)
        if (oldImage.length >= 1) {
            setOldImage(oldImage.filter((user) => user != data))
        }
        console.log("yhn paunch kaya", data)
        addmultiImage(addImage.filter((user) => user != data));
    }

    console.log("old image", oldImage)
    console.log("add image", addImage)
    console.log("multiple image", multiImages)
    console.log("file", file)

    return (
        <>
            <BreadCrumb value={"Home"} value1="Product" value2={"/"} value3={"Add"} />

            <form action="" method="post" onSubmit={handleSubmit} className="shadow-sm">
                <div className="max-w-7xl mx-auto grid grid-cols-[30%_auto] gap-[30px] bg-white  p-8">
                    {/* Image Upload Section */}
                    <div className="flex flex-col gap-6 mb-8">
                        {/* Product Image */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Product Image
                            </label>
                            <div className="relative py-2 overflow-hidden border-2 border-dashed border-gray-300 rounded-lg h-40 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 cursor-pointer transition">
                                <input type="file" name="productImage" id="" className="opacity-0 w-[100%] h-[100%] top-0 left-0 absolute z-[999] cursor-pointer" onChange={changeImage} />
                                <img src={flag == true ? img : (id ? path + formData?.productImage : img)} alt="" className="object-contain w-full h-full" />
                                <span className="absolute z-9999 right-0 top-[-5px] text-[20px]" onClick={getChange}>&times;</span>
                            </div>
                        </div>
                        {/* Back Image */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Back Image
                            </label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg h-40 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 cursor-pointer transition">
                                <svg
                                    className="w-12 h-12 text-gray-400 mb-2"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                                    />
                                </svg>
                                <span className="text-sm text-gray-500">Drag and drop</span>
                            </div>
                        </div>
                        {/* Gallery Image */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Gallery Image
                            </label>
                            <div className="border border-gray-300 rounded h-40">
                                <input type="file" name="productGallery" id="" onChange={multiImageChange} className="p-2 w-full h-full border-2 border-dashed border-gray-300 bg-gray-50 top-0 left-0 z-99 " multiple />
                            </div>

                            {/* <div className="relative border-2 border-dashed border-gray-300 rounded-lg h-40 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 cursor-pointer transition">
                                <div className="w-full h-full overflow-hidden py-2">
                                    <img src={img} alt="" className="w-full h-full object-contain" />
                                </div>
                                <span className="text-[20px] absolute right-0 top-[-5px] z-999">&times;</span>
                            </div> */}
                        </div>
                    </div>

                    {/* Form Fields */}
                    <div className="grid grid-cols-2 gap-6 mb-6">
                        {/* Product Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Product Name
                            </label>
                            <input
                                type="text"
                                name="productName"
                                value={formData?.productName}
                                onChange={setChange}
                                placeholder="Product Name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                            />
                        </div>
                        {/* Select Parent Category */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Select Category
                            </label>

                            <select name="parentCategory" value={formData?.parentCategory} onChange={categoryChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white">
                                <option>Nothing Selected</option>
                                {
                                    category.length >= 1 ? category?.map((user, index) => {
                                        return (
                                            <option value={user?._id} key={index}>{user?.categoryName}</option>
                                        )
                                    }) : "No Data found"
                                }
                            </select>
                        </div>

                        {/* Select Sub Category */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Select Sub Category
                            </label>
                            <select name='subCategoryId' value={formData?.subCategoryId} onChange={subcategoryChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white">
                                <option>Select Sub Category</option>
                                {
                                    subcategory.length >= 1 ? subcategory?.map((user, index) => {
                                        return (
                                            <option value={user?._id} key={index}>{user?.subcategoryName}</option>
                                        )
                                    }) : "No Data Found"
                                }
                            </select>
                        </div>
                        {/* Select Sub Sub Category */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Select Sub Sub Category
                            </label>
                            <select name="subsubCategoryId" value={formData?.subsubCategoryId} onChange={setChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white">
                                <option>Nothing Selected</option>
                                {
                                    subsubcategory.length >= 1 ? subsubcategory?.map((user, index) => {
                                        return (
                                            <option value={user._id} key={index}>{user?.subsubCategoryName}</option>
                                        )
                                    }) : "No Data Found"
                                }

                            </select>
                        </div>
                        {/* Select Material */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Select Material
                            </label>
                            <select name="material" value={formData?.material[0] || ''} onChange={allChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white">
                                <option>Nothing Selected</option>
                                {
                                    material.length >= 1 ? material?.map((user, index) => {
                                        return (
                                            <option value={user._id} key={index}>{user?.materialName}</option>
                                        )
                                    }) : "No Data Found"
                                }

                            </select>
                        </div>
                        {/* Select Color */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Select Color
                            </label>
                            <select name="color" value={formData?.color[0] || ''} onChange={allChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white">
                                <option>Nothing Selected</option>
                                {
                                    color.length >= 1 ? color?.map((user, index) => {
                                        return (
                                            <option value={user._id} key={index}>{user?.colorName}</option>
                                        )
                                    }) : "No Data Found"
                                }
                            </select>
                        </div>
                        {/* Select Product Type */}
                        {/* <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Select Product Type
                            </label>
                            <select name="selectprotype" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white">
                                <option>Nothing Selected</option>
                            </select>
                        </div> */}
                        {/* Is Best Selling */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Is Best Selling
                            </label>
                            <select name="isBestselling" onChange={setChange} value={formData?.isBestselling} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white">
                                <option>Nothing Selected</option>
                                <option value='1'>Yes</option>
                                <option value='0'>No</option>
                            </select>
                        </div>
                        {/* Is Top Rated */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Is Top Rated
                            </label>
                            <select name="isToprated" onChange={setChange} value={formData?.isToprated} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white">
                                <option>Nothing Selected</option>
                                <option value='1'>Yes</option>
                                <option value='0'>No</option>
                            </select>
                        </div>
                        {/* Is Upsell */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Is Upsell
                            </label>
                            <select name="isUpselling" value={formData?.isUpselling} onChange={setChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white">
                                <option>Nothing Selected</option>
                                <option value='1'>Yes</option>
                                <option value='0'>No</option>
                            </select>
                        </div>
                        {/* Actual Price */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Price
                            </label>
                            <input
                                type="text"
                                placeholder="Price"
                                name="price"
                                onChange={setChange}
                                value={formData?.price}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                            />
                        </div>
                        {/* Sale Price */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Actual Price
                            </label>
                            <input
                                type="text"
                                name="actualPrice"
                                value={formData?.actualPrice}
                                onChange={setChange}
                                placeholder="Actual Price"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                            />
                        </div>
                        {/* Total In Stocks */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Total In Stocks
                            </label>
                            <input
                                type="text"
                                name="totalStocks"
                                onChange={setChange}
                                value={formData?.totalStocks}
                                placeholder="Total In Stocks"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                            />
                        </div>

                        {/* Order */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Order
                            </label>
                            <input
                                type="text"
                                placeholder="Order"
                                onChange={setChange}
                                value={formData?.order}
                                name='order'
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                            />
                        </div>
                    </div>
                    {/* Description */}

                    {/* Add Product Button */}

                    {/* Footer */}


                </div>

                <div className={`grid grid-cols-4 px-8 ${multiImages.length >= 1 ? "block" : "hidden"} `}>
                    {
                        multiImages.length >= 1 ? multiImages.map((user, index) => {
                            return (
                                <div key={index} className=" relative border-2 border-dashed w-70 border-gray-300 rounded-lg h-40 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 cursor-pointer transition">
                                    <div className="w-full h-full overflow-hidden px-4">
                                        <img src={
                                            user.includes("blob:")
                                                ? user
                                                : path + user
                                        } alt="" className="w-full h-full object-contain" />
                                    </div>
                                    <span className="absolute right-0 top-[-5px] text-[20px] z-999" onClick={() => filterData(user)}>&times;</span>
                                </div>
                            )
                        }) : "No Image found"
                    }
                </div>


                <div className="px-2 py-4">
                    <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                        </label>
                        <textarea
                            rows={6}
                            name="description"
                            onChange={setChange}
                            value={formData?.description}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                            placeholder="Enter product description..."
                        />
                    </div>
                </div>

                <div className="mb-8 ml-2">
                    <button className="px-8 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors">
                        {id ? "Edit" : "Add"}  Product
                    </button>
                </div>


                <div className="border-t pt-4 flex justify-between items-center text-sm text-gray-600">
                    <span>© 2025 WsCube Tech™. All Rights Reserved.</span>
                    <span>
                        Design By{" "}
                        <a href="#" className="text-blue-600 hover:text-blue-700">
                            WsCube Tech
                        </a>
                    </span>
                </div>
            </form>
        </>
    )
}