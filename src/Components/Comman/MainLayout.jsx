import { Outlet } from "react-router-dom"
import { Header } from "./Header"
import { Sidebar } from "./Sidebar"
import { GlobalContext } from "../Context/MainContext"
import { useContext } from "react"
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'

export let MainLayout = () => {

    let { modal, openModal } = useContext(GlobalContext);

    return (
        <>
            <ToastContainer position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                style={{ zIndex: 999999 }}
            />
            <div className={`fixed top-0 h-full bg-[#00000054] w-full z-999 ${modal === true ? 'block' : 'hidden'}`}>
                <div className="absolute w-[90%] bg-white top-[2%] left-[50%] h-[55%] -translate-x-1/2 rounded-xl py-2 ">

                    <h2 className="absolute top-[2%] left-[2%] font-medium text-[22px]">Product Image's & Price</h2>
                    <span className="absolute text-[30px] font-bold right-2 cursor-pointer" onClick={() => openModal(false)}>&times;</span>
                    <div className="mt-[3%] border-b border-b-gray-300"></div>

                    <div className="ml-[2%] mt-[2%] grid grid-cols-[70%_auto] gap-5 ">
                        <div className="flex flex-col gap-5">
                            <div className="flex gap-4">
                                <figure className="w-[125px] h-[150px]">
                                    <img src="https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/19796322/2022/9/15/e17ac111-a42a-48be-b5ef-c627ae91db811663233930653-Roadster-Mens--Printed-Navy-Blue-Round-Neck-Short-Sleeves-T--1.jpg" className="w-[100%] h-[100%]" />
                                </figure>

                                <div className="flex flex-col gap-2">
                                    <h2 className="text-red-800">Men Navy Blue & Off White Typography Printed Pure Cotton T-shirt</h2>
                                    <p>Price: ₹ 1500</p>
                                    <p>Quantity : 1</p>
                                    <p>Size : Xl</p>
                                    <p>Color : Red</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <figure className="w-[125px] h-[150px]">
                                    <img src="https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/19796322/2022/9/15/e17ac111-a42a-48be-b5ef-c627ae91db811663233930653-Roadster-Mens--Printed-Navy-Blue-Round-Neck-Short-Sleeves-T--1.jpg" className="w-[100%] h-[100%]" />
                                </figure>

                                <div className="flex flex-col gap-2">
                                    <h2 className="text-red-800">Men Navy Blue & Off White Typography Printed Pure Cotton T-shirt</h2>
                                    <p>Price: ₹ 1500</p>
                                    <p>Quantity : 1</p>
                                    <p>Size : Xl</p>
                                    <p>Color : Red</p>
                                </div>
                            </div>
                        </div>

                        <div className="shadow-xl mr-[5%] p-4 border border-gray-400 rounded-xl">
                            <h2 className="font-medium text-[21px]">Product Details</h2>
                            <p className="mt-1">Roshan Chaurasia, First Floor , Laxmi Tower, Bhaskar Circle, Ratanada, PRAYAGRAJ, UTTAR PRADESH 211003 India</p>
                            <div className="mt-3 flex flex-col gap-1.5">
                                <h2 className="font-medium text-[21px]">Order Summary</h2>
                                <h2 className="font-medium">Item(s) Subtotal : <span>₹ 3500</span></h2>
                                <h2 className="font-medium">Cash / Pay on Delivery : <span>₹ 0 </span></h2>
                                <h2 className="font-medium">Shipping : <span>₹ 0 </span></h2>
                                <h2 className="font-medium">Grand Total: <span>₹ 3500</span></h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="grid grid-cols-[17%_auto]">
                <div>
                    <Sidebar />
                </div>

                <div>
                    <Header />
                    <div className="mb-[20px]">
                        <Outlet />
                    </div>
                </div>
            </section>
        </>
    )
}