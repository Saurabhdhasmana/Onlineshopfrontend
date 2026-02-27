import { AiOutlineDashboard } from "react-icons/ai";
import { FaUser } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa6";
import { MdInvertColors } from "react-icons/md";
import { IoChatbox } from "react-icons/io5";
import { BiExpand } from "react-icons/bi";
import { RiMenu3Fill } from "react-icons/ri";
import { HiShoppingBag } from "react-icons/hi2";
import { RxCountdownTimer } from "react-icons/rx";
import { SlNote } from "react-icons/sl";
import { FcFaq } from "react-icons/fc";
import { IoDocumentText } from "react-icons/io5";
import { FaLocationArrow } from "react-icons/fa";
import { FaSliders } from "react-icons/fa6";
import { FaUserEdit } from "react-icons/fa";
import { useState } from "react";
import { FaDotCircle } from "react-icons/fa";
import { Link } from "react-router-dom";


export let Sidebar = () => {
    let [toggle, setToggle] = useState(0);

    return (
        <>

            <div className="px-3 bg-[#1f2937] flex flex-col gap-[25px] sticky top-0 left-0 z-[99] overflow-y-scroll h-screen">
                <figure className="flex justify-center pb-[25px] border-b-1 border-zinc-50">
                    <img src="/images/wscube-tech-logo-2.svg" alt="" />
                </figure>

                <Link to={'/dashboard'}>
                    <div className="flex gap-3 items-center mb-2">
                        <AiOutlineDashboard className="text-white text-[22px]" />
                        <p className="text-white">Dashboard</p>
                    </div>
                </Link>

                <div>
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setToggle(toggle === 1 ? 0 : 1)}>
                        <div className="flex gap-3 items-center">
                            <FaUser className="text-white text-[22px]" />
                            <p className="text-white">Users</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>


                    <Link to={"/view/user"}>
                        <div className={`mt-3 flex gap-3 items-center ${toggle === 1 ? "block" : "hidden"} ml-1`}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <p className="text-white">View User</p>
                        </div>
                    </Link>
                </div>

                <div>
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setToggle(toggle === 2 ? 0 : 2)}>
                        <div className="flex gap-3 items-center">
                            <MdInvertColors className="text-white text-[22px]" />
                            <p className="text-white">Color</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>

                    <div className="ml-1">
                        <div className={`mt-3 flex gap-3 items-center ${toggle === 2 ? "block" : "hidden"}`} >
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={"/color/add"}>
                                <p className="text-white cursor-pointer">Add Color</p>
                            </Link>
                        </div>
                        <div className={`mt-3 flex gap-3 items-center ${toggle === 2 ? "block" : "hidden"}`}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={"/color/view"}>
                                <p className="text-white">View Color</p>
                            </Link>
                        </div>
                    </div>

                </div>


                <div>
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setToggle(toggle === 3 ? 0 : 3)}>
                        <div className="flex gap-3 items-center">
                            <IoChatbox className="text-white text-[22px]" />

                            <p className="text-white cursor-pointer">Enquirys</p>


                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>

                    <div className="ml-1">
                        <div className={`mt-3 flex gap-3 items-center ${toggle === 3 ? "block" : "hidden"}`} >
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={'/enquiry/contact'} className="">
                                <p className="text-white cursor-pointer">Contact Enquirys</p>
                            </Link>

                        </div>
                        <div className={`mt-3 flex gap-3 items-center ${toggle === 3 ? "block" : "hidden"}`}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={"/enquiry/newsletter"}>
                                <p className="text-white cursor-pointer">Newslatters</p>
                            </Link>

                        </div>
                    </div>

                </div>

                <div>
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setToggle(toggle === 4 ? 0 : 4)}>
                        <div className="flex gap-3 items-center">
                            <BiExpand className="text-white text-[22px]" />
                            <p className="text-white">Materials</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>

                    <div className="ml-1">
                        <div className={`mt-3 flex gap-3 items-center ${toggle === 4 ? "block" : "hidden"}`} >
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={"/material/add"}>
                                <p className="text-white cursor-pointer">Add Material</p>
                            </Link>
                        </div>
                        <div className={`mt-3 flex gap-3 items-center ${toggle === 4 ? "block" : "hidden"}`}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={"/material/view"}>
                                <p className="text-white ">View Material</p>
                            </Link>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setToggle(toggle === 5 ? 0 : 5)}>
                        <div className="flex gap-3 items-center">
                            <RiMenu3Fill className="text-white text-[22px]" />
                            <p className="text-white">Category</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>

                    <div className="ml-1">
                        <div className={`mt-3 flex gap-3 items-center ${toggle === 5 ? "block" : "hidden"}`} >
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={"/category/add"}>
                                <p className="text-white cursor-pointer">Add Category</p>
                            </Link>

                        </div>
                        <div className={`mt-3 flex gap-3 items-center ${toggle === 5 ? "block" : "hidden"}`}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={"/category/view"}>
                                <p className="text-white">View Category</p>
                            </Link>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setToggle(toggle === 6 ? 0 : 6)}>
                        <div className="flex gap-3 items-center">
                            <RiMenu3Fill className="text-white text-[22px]" />
                            <p className="text-white">Sub Category</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>

                    <div className="ml-1">
                        <div className={`mt-3 flex gap-3 items-center ${toggle === 6 ? "block" : "hidden"}`} >
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={"/subcategory/add"}>
                                <p className="text-white cursor-pointer">Add Sub Category</p>
                            </Link>
                        </div>

                        <div className={`mt-3 flex gap-3 items-center ${toggle === 6 ? "block" : "hidden"}`}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={"/subcategory/view"}>
                                <p className="text-white">View Sub Category</p>
                            </Link>
                        </div>
                    </div>

                </div>

                <div>
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setToggle(toggle === 7 ? 0 : 7)}>
                        <div className="flex gap-3 items-center">
                            <RiMenu3Fill className="text-white text-[22px]" />
                            <p className="text-white">Sub Sub Category</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>

                    <div className={`ml-1 ${toggle === 7 ? "block" : "hidden"}`}>
                        <div className={`mt-3 flex gap-3 items-center`} >
                            <FaDotCircle className="text-white text-[12px]" />

                            <Link to={"/subsubcategory/add"}>
                                <p className="text-white cursor-pointer">Add Sub Sub Category</p>
                            </Link>
                        </div>
                        <div className={`mt-3 flex gap-3 items-center `}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={'/subsubcategory/view'}>
                                <p className="text-white">View Sub Sub  Category</p>
                            </Link>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setToggle(toggle === 8 ? 0 : 8)}>
                        <div className="flex gap-3 items-center">
                            <HiShoppingBag className="text-white text-[22px]" />
                            <p className="text-white">Products</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>


                    <div className={`ml-1 ${toggle === 8 ? "block" : "hidden"}`}>
                        <div className={`mt-3 flex gap-3 items-center`} >
                            <FaDotCircle className="text-white text-[12px]" />

                            <Link to={"/product/add"}>
                                <p className="text-white cursor-pointer">Add Product</p>
                            </Link>
                        </div>


                        <div className={`mt-3 flex gap-3 items-center `}>

                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={'/product/view'}>
                                <p className="text-white">View Product</p>
                            </Link>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setToggle(toggle === 9 ? 0 : 9)}>
                        <div className="flex gap-3 items-center">
                            <FaUserEdit className="text-white text-[22px]" />
                            <p className="text-white">Testimonials</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>
                    <div className={`ml-1 ${toggle === 9 ? "block" : "hidden"}`}>
                        <div className={`mt-3 flex gap-3 items-center`} >
                            <FaDotCircle className="text-white text-[12px]" />

                            <Link to={"/Testimonial/add"}>
                                <p className="text-white cursor-pointer">Add Testimonials</p>
                            </Link>
                        </div>
                        <div className={`mt-3 flex gap-3 items-center `}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={'/Testimonial/view'}>
                                <p className="text-white">View Testimonials</p>
                            </Link>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setToggle(toggle === 10 ? 0 : 10)}>
                        <div className="flex gap-3 items-center">
                            <FaSliders className="text-white text-[22px]" />
                            <p className="text-white">Sliders</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>
                    <div className={`ml-1 ${toggle === 10 ? "block" : "hidden"}`}>
                        <div className={`mt-3 flex gap-3 items-center`} >
                            <FaDotCircle className="text-white text-[12px]" />

                            <Link to={"/slider/add"}>
                                <p className="text-white cursor-pointer">Add Sliders</p>
                            </Link>
                        </div>
                        <div className={`mt-3 flex gap-3 items-center `}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={'/slider/view'}>
                                <p className="text-white">View Sliders</p>
                            </Link>

                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setToggle(toggle === 11 ? 0 : 11)}>
                        <div className="flex gap-3 items-center">
                            <RxCountdownTimer className="text-white text-[22px]" />
                            <p className="text-white">Why Choose Us</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>
                    <div className={`ml-1 ${toggle === 11 ? "block" : "hidden"}`}>
                        <div className={`mt-3 flex gap-3 items-center`} >
                            <FaDotCircle className="text-white text-[12px]" />

                            <Link to={"/addwhychoose"}>
                                <p className="text-white cursor-pointer">Add Why Choose Us</p>
                            </Link>
                        </div>
                        <div className={`mt-3 flex gap-3 items-center `}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={'/viewwhychoose'}>
                                <p className="text-white">View Why Choose Us</p>
                            </Link>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setToggle(toggle === 12 ? 0 : 12)}>
                        <div className="flex gap-3 items-center">
                            <FcFaq className="text-white text-[22px]" />
                            <p className="text-white">Orders</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>
                    <div className={`ml-1 ${toggle === 12 ? "block" : "hidden"}`}>
                        <div className={`mt-3 flex gap-3 items-center `}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={'/orderlist'}>
                                <p className="text-white">Orders</p>
                            </Link>

                        </div>
                    </div>
                </div>

                <div className="w-full">
                    <div className="flex justify-between items-center w-full cursor-pointer" onClick={() => setToggle(toggle == 13 ? 0 : 13)}>
                        <div className="flex gap-3 items-center">
                            <FaUserEdit className="text-white text-[22px]" />
                            <p className="text-white">Faqs</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>

                    <div className={`ml-1 ${toggle === 13 ? "block" : "hidden"}`}>
                        <div className={`mt-3 flex gap-3 items-center`} >
                            <FaDotCircle className="text-white text-[12px]" />

                            <Link to={"/faq/add"}>
                                <p className="text-white cursor-pointer">Add Faq</p>
                            </Link>
                        </div>
                        <div className={`mt-3 flex gap-3 items-center `}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={'/faq/view'}>
                                <p className="text-white">View Faq</p>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="flex justify-between items-center cursor-pointer">
                    <div className="flex gap-3 items-center">
                        <IoDocumentText className="text-white text-[22px]" />
                        <p className="text-white">Terms & Condition</p>
                    </div>
                    <FaAngleDown className="text-white text-[12px]" />
                </div>


                <div className="w-full">
                    <div className="flex justify-between items-center w-full cursor-pointer" onClick={() => setToggle(toggle == 14 ? 0 : 14)}>
                        <div className="flex gap-3 items-center">
                            <FaLocationArrow className="text-white text-[22px]" />
                            <p className="text-white">Country</p>
                        </div>
                        <FaAngleDown className="text-white text-[12px]" />
                    </div>

                    <div className={`ml-1 ${toggle === 14 ? "block" : "hidden"}`}>
                        <div className={`mt-3 flex gap-3 items-center`} >
                            <FaDotCircle className="text-white text-[12px]" />

                            <Link to={"/country/add"}>
                                <p className="text-white cursor-pointer">Add Country</p>
                            </Link>
                        </div>
                        <div className={`mt-3 flex gap-3 items-center`}>
                            <FaDotCircle className="text-white text-[12px]" />
                            <Link to={'/country/view'}>
                                <p className="text-white">View Country</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}