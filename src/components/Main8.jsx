import React from "react";
import img from "../img/bh_aw_cpg_main_image.b4347622.png";

function Main8() {
    return (
        <div style={{border:"1px solid gray"}} className="rounded-xl  overflow-hidden my-10">
            <div className="flex flex-col md:flex-row items-center">
                {/* Chap tarafdagi yarim yumaloq div */}
                <div className="relative flex-1 bg-[#0071c2] text-white flex items-center justify-center px-12 py-14 rounded-[30%] sm:w-full md:w-full ">
                    <div className="absolute inset-0 hidden md:block w-[100px]">
                        {/*<svg*/}
                        {/*    className="w-full h-full"*/}
                        {/*    viewBox="0 0 600 400"*/}
                        {/*    preserveAspectRatio="none"*/}
                        {/*>*/}
                        {/*    <path*/}
                        {/*        d="M0,0 Q300,200 0,400 Z"*/}
                        {/*        fill="#0071c2"*/}
                        {/*    />*/}
                        {/*</svg>*/}
                    </div>

                    {/* Matn */}
                    <div className="relative z-10 text-center md:text-left max-w-md">
                        <h2 className="text-2xl md:text-3xl font-bold mb-4 leading-snug">
                            Want to feel at home on your next adventure?
                        </h2>
                        <button className="bg-white text-[#0071c2] font-medium px-6 py-2 rounded-md hover:bg-gray-100 transition">
                            Discover vacation rentals
                        </button>
                    </div>
                </div>

                {/* O‘ng tomonda rasm */}
                <div className="flex-1 w-full">
                    <img
                        src={img}
                        alt="Vacation Rentals"
                        className="w-[700px] h-[250px] object-contain"
                    />
                </div>
            </div>
        </div>
    );
}

export default Main8;
