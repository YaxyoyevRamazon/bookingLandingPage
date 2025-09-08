import React from "react";
import img from "../img/GeniusGenericGiftBox@2x.png";

function Main9() {
    return (
        <div>
            {/* Title */}
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Travel more, spend less
            </h2>

            {/* Box */}
            <div style={{border:"1px solid gray"}} className="bg-white border rounded-xl p-6 flex items-center justify-between gap-4 w-full overflow-hidden">
                {/* Text */}
                <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold mb-1">Sign in, save money</h3>
                    <p className="text-gray-700 mb-4 text-sm md:text-base">
                        Save 10% or more at participating properties – just look for the blue Genius label
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-4 flex-wrap">
                        <button className="bg-blue-600 text-white font-medium px-5 py-2 rounded-md hover:bg-blue-700 transition">
                            Sign in
                        </button>
                        <button className="text-blue-600 font-medium hover:underline">
                            Register
                        </button>
                    </div>
                </div>

                {/* Image */}
                <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0">
                    <img
                        src={img}
                        alt="Genius Gift"
                        className="w-full h-full object-contain"
                    />
                </div>
            </div>
        </div>
    );
}

export default Main9;
