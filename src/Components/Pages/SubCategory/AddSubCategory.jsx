import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-toastify"



export let SubCategory = () => {

    let url = import.meta.env.VITE_API_URL
    let image = "https://i.sstatic.net/Q3vyk.png"

    let { id } = useParams();
    let navigate = useNavigate();

    const [data, setData] = useState([]);
    let [flag, setFlag] = useState(false);
    const [img, setImage] = useState(image);
    const [formData, setFormData] = useState({
        subcategoryName: '',
        subcategoryOrder: '',
        parentCategory: '',
        subcategoryImage: ''
    });
    const [path, setPath] = useState('');



    let getParentCategory = async () => {
        let data = await axios.get(`${url}/subcategory/parent-category`);
        console.log(data.data)
        setData(data.data.data);
    }

    let getImage = (e) => {
        // let obj = { ...formData };
        let file = (e.target.files[0]);
        let objUrl = URL.createObjectURL(file);
        console.log("object url", objUrl);
        setImage(objUrl);
        setFlag(true);
        // obj['subcategoryImage'] = objUrl;
        // setFormData(obj);
    }

    let handleSubmit = async (e) => {
        e.preventDefault();
        if (id) {
            let data = new FormData(e.target);
            let updatedData = await axios.put(`${url}/subcategory/update-subcategory/${id}`, data);
            console.log("updated data", updatedData.data.data);
            if (updatedData.data._status) {
                toast.success(updatedData.data._message)
                navigate('/subcategory/view')
            } else {
                for (let obj of updatedData.data.data) {
                    for (let element in obj) {
                        toast.error(obj[element]);
                    }
                    console.log("kya hai", obj)
                    toast.error(updatedData.data.data[obj]);
                }
            }
        }
        else {
            let data = new FormData(e.target);
            let getData = await axios.post(`${url}/subcategory/create`, data);
            console.log("add data is", getData);
            if (getData.data._status) {
                toast.success(getData.data._message);
                navigate('/subcategory/view');
            }
        }
    }

    let getEditData = async () => {
        if (id) {
            console.log("yahn pahunche bhi", id)
            let data = await axios.get(`${url}/subcategory/edit/${id}`);
            console.log("path is path", data.data.data)
            setPath(data.data.path);
            setFlag(false);  
            setFormData({ ...data.data.data, 'parentCategory': data.data.data.parentCategory._id })
        }
        else {
            setFormData({
                subcategoryName: '',
                subcategoryOrder: '',
                parentCategory: '',
                subcategoryImage: ''
            })
        }
    }

    let setChange = (e) => {
        let obj = { ...formData };
        obj[e.target.name] = e.target.value;
        setFormData(obj);
    }

    console.log("form Data is", formData);

    useEffect(() => {
        getEditData();
    }, [id]);

    useEffect(() => {
        getParentCategory()
    }, []);

    console.log("formdata", formData);


    return (
        <>
            <div className="bg-gray-50 p-6">
                <div className="mx-auto bg-white rounded-lg shadow-sm border border-gray-200" style={{ maxWidth: '1220px' }}>
                    {/* Header */}
                    <div className="border-b border-gray-200 px-8 py-6">
                        <h1 className="text-3xl font-semibold text-gray-900" > {id ? "Edit" : "Add"} Sub Category</h1>
                    </div>

                    {/* Form Content */}
                    <form action="" method="post" onSubmit={handleSubmit}>
                        <div className="p-8">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Left Column - Image Upload */}
                                <div>
                                    <label className="block text-base font-medium text-gray-900 mb-3">
                                        SubCategory Image
                                    </label>
                                    <div className="relative flex justify-center border-2 border-dashed border-gray-300 bg-gray-50 rounded-lg p-12 text-center transition-colors hover:border-purple-500 hover:bg-purple-50">
                                        <input type="file" name="subcategoryImage" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" onChange={getImage} />
                                        <div className="w-[525px] h-[200px] overflow-hidden">
                                            <img src={flag == true ? img : (id ? path + formData.subcategoryImage : img)} alt="" className="w-full h-full object-contain" />
                                        </div>
                                        <span className="text-[22px] font-bold absolute top-1 right-3 cursor-pointer" onClick={() => setImage(image)}>&times;</span>
                                    </div>
                                </div>

                                {/* Right Column - Form Fields */}
                                <div className="space-y-6">
                                    {/* Parent Category Name */}
                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Parent Category Name
                                        </label>
                                        <select name="parentCategory" value={formData?.parentCategory} onChange={setChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900"
                                        >
                                            <option className=" border-b-2 border-gray-400">Select Category</option>
                                            {
                                                data?.map((user, index) => {
                                                    return (
                                                        <option value={user?._id} key={index}>{user?.categoryName}</option>
                                                    )
                                                })
                                            }
                                        </select>
                                    </div>

                                    {/* Sub Category Name */}


                                    {/* Category Name */}
                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Sub Category Name
                                        </label>
                                        <input
                                            type="text"
                                            value={formData?.subcategoryName}
                                            name="subcategoryName"
                                            placeholder="Sub Category Name"
                                            onChange={setChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400"
                                        />
                                    </div>

                                    {/* Order */}
                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Order
                                        </label>
                                        <input
                                            name="subcategoryOrder"
                                            type="number"
                                            value={formData?.subcategoryOrder}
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
                </div >
            </div >
        </>
    )
}