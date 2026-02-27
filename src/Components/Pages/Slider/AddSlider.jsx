import { useEffect, useState } from "react"
import '../../Pages/Category/AddCategory.css'
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export let AddSlider = () => {
    let image = 'https://i.sstatic.net/Q3vyk.png'
    let [img, setImage] = useState(image);
    let [path, setPath] = useState('');
    let url = import.meta.env.VITE_API_URL
    let navigate = useNavigate();
    let { id } = useParams();
    let [flag, setFlag] = useState(false);
    let [formData, setFormData] = useState({
        sliderTitle: '',
        sliderOrder: '',
        sliderImage: ''
    });



    let getChangeImage = (e) => {

        let obj = { ...formData };
        console.log("objects is", obj);
        console.log("hii", e.target.files[0], URL.createObjectURL(e.target.files[0]));
        setImage(URL.createObjectURL(e.target.files[0]));
        obj['sliderImage'] = URL.createObjectURL(e.target.files[0]);
        setFormData(obj)
        setFlag(true);

    }

    let setAllData = (e) => {
        let obj = { ...formData };
        obj[e.target.name] = e.target.value;
        setFormData(obj);
    }

    let handleSubmit = async (e) => {
        e.preventDefault();
        if (id) {
            let data = new FormData(e.target);
            let updatedData = await axios.put(`${url}/slider/update/${id}`, data);
            console.log("updated adat", updatedData)
            if (updatedData.data._status) {
                toast.success(updatedData.data._message);
                navigate('/slider/view');
            }
        }

        else {
            let Data = new FormData(e.target)
            let data = await axios.post(`${url}/slider/create`, Data);
            if (data.data._status) {
                toast.success(data.data._message);
                navigate('/slider/view');
            }
            else {
                for (let element of data.data.data) {
                    for (let obj in element) {
                        toast.error(element[obj])
                    }
                }
            }
        }

        // console.log("form data", data);
    }

    let getEditData = async () => {
        if (id) {
            let data = await axios.get(`${url}/slider/edit/${id}`);
            setPath(data.data.path)
            setFlag(false);
            if (data.data._status) {
                setFormData(data.data.find);
            }
        } else {
            setFormData({
                sliderTitle: '',
                sliderOrder: '',
                sliderImage: ''
            })
        }
    }

    useEffect(() => {
        getEditData();
    }, [id]);

    console.log("form data is", formData);

    return (
        <>
            <div className=" bg-gray-50 p-6">
                <div className="mx-auto bg-white rounded-lg shadow-sm border border-gray-200" style={{ maxWidth: '1220px' }}>
                    {/* Header */}
                    <div className="border-b border-gray-200 px-8 py-6">
                        <h1 className="text-3xl font-semibold text-gray-900">{id ? "Edit" : "Add"} Slider</h1>
                    </div>

                    {/* Form Content */}
                    <form action="" method="post" onSubmit={handleSubmit}>
                        <div className="p-8">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Left Column - Image Upload */}
                                <div>
                                    <label className="block text-base font-medium text-gray-900 mb-3">
                                        Slider Image
                                    </label>
                                    <div className="relative border-2 border-dashed border-gray-300 bg-gray-50 rounded-lg p-4 text-center transition-colors hover:border-purple-500 hover:bg-purple-50 overflow-hidden divhide">
                                        <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" onChange={getChangeImage} name="sliderImage" />
                                        <div className="w-[525px] h-[200px] overflow-hidden">
                                            <img src={flag == true ? img : (id ? path + formData.sliderImage : img)} className="w-full h-full object-contain" />
                                        </div>

                                        <p className="text-gray-400 text-lg pointer-events-none">Drag and drop</p>

                                        <span className="absolute -top-3 text-[25px] text-black font-bold right-0 cursor-pointer" onClick={() => setImage(image)}>&times;</span>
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
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            name="sliderTitle"
                                            value={formData?.sliderTitle}
                                            placeholder="Title"
                                            onChange={setAllData}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400" />
                                    </div>

                                    {/* Order */}
                                    <div>
                                        <label className="block text-base font-medium text-gray-900 mb-3">
                                            Order
                                        </label>
                                        <input
                                            type="number"
                                            name="sliderOrder"
                                            value={formData.sliderOrder}
                                            onChange={setAllData}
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