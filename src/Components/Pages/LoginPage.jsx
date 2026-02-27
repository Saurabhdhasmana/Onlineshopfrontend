import { Link } from "react-router-dom"

export let Login = () => {
    return (
        <>
            <div className="w-full h-screen flex flex-col justify-center items-center">
                <form action="" method="">
                    <figure className="flex justify-center pb-[25px] border-b border-zinc-50">
                        <img src="/images/wscube-tech-logo-2.svg" alt="" />
                    </figure>

                    <div className="w-[500px] bg-white flex flex-col gap-4 shadow-lg p-[25px]">
                        <h1 className="text-[25px] font-bold">Sign in to your account</h1>
                        <label htmlFor="">Email</label>
                        <div className="w-full border-2 border-gray-300 rounded">
                            <input type="text" placeholder="Enter Email" name="email" className="w-full p-2 " />
                        </div>
                        <label htmlFor="">Password</label>
                        <div className="w-full border-2 border-gray-300 rounded">
                            <input type="text" placeholder="Enter Password" className="w-full p-2 " name="password" />
                        </div>
                        <Link to={"/dashboard"}>
                            <div className="w-full text-center bg-blue-600 rounded text-white">
                                <button className="p-2 ">Login</button>
                            </div>
                        </Link>
                    </div>
                </form>
            </div>
        </>
    )
}