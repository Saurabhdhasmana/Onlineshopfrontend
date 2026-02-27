import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router";


export let SubSubCategory = () => {

    let image = 'https://i.sstatic.net/Q3vyk.png'

    let { id } = useParams();
    let url = import.meta.env.VITE_API_URL

    let [img, setImage] = useState(image);
    let [flag, setFlag] = useState(false);
    let [path, setPath] = useState('');
    let [formData, setFormData] = useState({
        "subsubCategoryName": '',
        "subsubCategoryOrder": '',
        "subCategoryId": '',
        "categoryId": '',
        'subsubCategoryImage': ''
    })

    let [category, setCategory] = useState([]);
    let [subcategory, setsubCategory] = useState([]);
    let navigate = useNavigate();

    let handleImage = (e) => {
        console.log("url is", URL.createObjectURL(e.target.files[0]))
        setImage(URL.createObjectURL(e.target.files[0]));
        setFlag(true)
    }

    let getCatData = async () => {
        let data = await axios.get(`${url}/subsubcategory/category`);
        if (data.data._status) {
            setCategory(data.data.data)
        }
    }

    let categoryChange = async (e) => {


        let obj = { ...formData };
        console.log("object is", obj);
        obj['categoryId'] = e.target.value;
        setFormData(obj);

        // let data = await axios.get(`${url}/subsubcategory/subcategory/${subid}`);
        // console.log("subcategory data is", data.data);

        let ids = e.target.value;
        console.log(e.target.value)

        let data = await axios.get(`${url}/subsubcategory/parent-category/${ids}`);

        if (data.data._status) {
            setsubCategory(data.data.data);
        }
    }

    let handleSubmit = async (e) => {
        e.preventDefault();
        if (id) {
            let data = new FormData(e.target);
            let updatedData = await axios.put(`${url}/subsubcategory/update/${id}`, data);
            console.log("updated data atattatata", updatedData.data)
            if (updatedData.data._status) {
                toast.success(updatedData.data._message)
            }
            navigate('/subsubcategory/view');
            // getCatData()
            console.log(updatedData);
        }

        else {
            let getdata = new FormData(e.target);
            let data = await axios.post(`${url}/subsubcategory/create`, getdata);
            // console.log("data is", data)
            if (data.data._status) {
                console.log("data is", data);
                toast.success(data.data._message)
                navigate('/subsubcategory/view');
            }
        }
    }

    let getEditData = async () => {
        if (id) {
            let data = await axios.get(`${url}/subsubcategory/edit/${id}`);
            setPath(data.data.path)
            // setFormData({ ...data.data.subcatData, );
            let ids = data.data.subcatData.categoryId;

            setFormData({ ...data.data.subcatData, 'subCategoryId': data.data.subcatData.subCategoryId._id, 'subsubCategoryImage': data.data.subcatData.subsubCategoryImage });

            let datas = await axios.get(`${url}/subsubcategory/parent-category/${ids}`);
            console.log("datas", datas);

            if (datas.data._status) {
                setsubCategory(datas.data.data);
            }
            // let subdata = await axios.get(`${url}/subsubcategory/subcategory/${subid}`);
            // console.log("subcategory data is", data.data);
        }
        else {
            setFormData({
                "subsubCategoryName": '',
                "subsubCategoryOrder": '',
                "subCategoryId": '',
                "categoryId": ''
            })
        }
    }
    console.log("from season", formData);

    let setChange = (e) => {
        let obj = { ...formData };
        console.log("data is", obj);
        obj[e.target.name] = e.target.value;
        setFormData(obj);
    }
    console.log("cat data is", category)

    useEffect(() => {
        getCatData()
    }, []);

    useEffect(() => {
        getEditData();
        // categoryChange();
    }, [id])


    console.log("form data is", formData);

    return (
        <>

            <div className="bg-gray-50 p-6">
                <div className="mx-auto bg-white rounded-lg shadow-sm border border-gray-200" style={{ maxWidth: '1220px' }}>
                    {/* Header */}
                    <div className="border-b border-gray-200 px-8 py-6">
                        <h1 className="text-3xl font-semibold text-gray-900">{id ? "Edit" : "Add"} Sub Sub Category</h1>
                    </div>

                    {/* Form Content */}
                    <form action='' method="post" onSubmit={handleSubmit}>
                        <div className="p-8">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Left Column - Image Upload */}
                                <div>
                                    <label className="block text-base font-medium text-gray-900 mb-3">
                                        Sub Sub Category Image
                                    </label>
                                    <div className=" relative flex justify-center border-2 border-dashed border-gray-300 bg-gray-50 rounded-lg p-12 text-center transition-colors hover:border-purple-500 hover:bg-purple-50">
                                        <input type="file" name="subsubCategoryImage" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" onChange={handleImage} />
                                        <div className="w-[525px] h-[200px] overflow-hidden">
                                            <img src={flag == true ? img : (id ? path + formData.subsubCategoryImage : img)} alt="" className="w-[100%] h-[100%] object-contain" />
                                        </div>
                                        <span className="absolute right-3 top-0 text-[22px] font-bold" onClick={() => setImage(image)}>&times;</span>
                                    </div>
                                </div>

                                {/* Right Column - Form Fields */}
                                <div className="space-y-6">
                                    {/* Parent Category Name */}
                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Category Name
                                        </label>
                                        <select
                                            value={formData?.categoryId} onChange={categoryChange} name="categoryId" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900"
                                        >
                                            <option value="">Select Category</option>
                                            {
                                                category?.length >= 1 ? category?.map((user, index) => {
                                                    return (
                                                        <option value={user?._id} key={index}>{user?.categoryName}</option>
                                                    )
                                                }) : <option value="">No Data Found</option>
                                            }
                                        </select>
                                    </div>

                                    {/* Sub Category Name */}
                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Sub Category Name
                                        </label>
                                        <select value={formData?.subCategoryId} name="subCategoryId" onChange={setChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900"
                                        >
                                            <option value="">Select subCategory</option>
                                            {
                                                subcategory?.length >= 1 ? subcategory?.map((user, index) => {
                                                    return (
                                                        <option value={user?._id} key={index}>{user?.subcategoryName}</option>
                                                    )
                                                }) : <option value="">No subact data found</option>
                                            }
                                        </select>
                                    </div>

                                    {/* Category Name */}
                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Sub Sub Category Name
                                        </label>
                                        <input
                                            type="text"
                                            name="subsubCategoryName"
                                            placeholder="Category Name"
                                            onChange={setChange}
                                            value={formData?.subsubCategoryName}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400"
                                        />
                                    </div>

                                    {/* Order */}
                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Order
                                        </label>
                                        <input
                                            name="subsubCategoryOrder"
                                            type="number"
                                            value={formData?.subsubCategoryOrder}
                                            onChange={setChange}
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
            </div>
        </>
    )
}