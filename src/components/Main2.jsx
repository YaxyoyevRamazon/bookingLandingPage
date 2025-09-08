import React from "react";
import rasm from "../img/595550862.jpg";

function Main2() {
    return (
        <div className="mt-9">
            <h2 className="text-2xl md:text-3xl font-semibold mb-8">
                Travelers interested in Uzbekistan also visited
            </h2>

            {/* 1-Qator: 2 ta wide card */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Kokand */}
                <div className="relative rounded-lg overflow-hidden shadow-lg group h-64">
                    <img
                        src={rasm}
                        alt="Kokand"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0  flex items-start justify-start p-4">
                        <h3 className="text-white text-xl font-bold">
                            Kokand <span className="ml-1">🇺🇿</span>
                        </h3>
                    </div>
                </div>

                {/* Khujand */}
                <div className="relative rounded-lg overflow-hidden shadow-lg group h-64">
                    <img
                        src={rasm}
                        alt="Khujand"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0  flex items-start justify-start p-4">
                        <h3 className="text-white text-xl font-bold">
                            Khujand <span className="ml-1">🇹🇯</span>
                        </h3>
                    </div>
                </div>
            </div>

            {/* 2-Qator: 3 ta oddiy card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {/* Khiva */}
                <div className="relative rounded-lg overflow-hidden shadow-lg group h-48">
                    <img
                        src={rasm}
                        alt="Khiva"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0  flex items-start justify-start p-4">
                        <h3 className="text-white text-lg font-bold">
                            Khiva <span className="ml-1">🇺🇿</span>
                        </h3>
                    </div>
                </div>

                {/* Bukhara */}
                <div className="relative rounded-lg overflow-hidden shadow-lg group h-48">
                    <img
                        src={rasm}
                        alt="Bukhara"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0  flex items-start justify-start p-4">
                        <h3 className="text-white text-lg font-bold">
                            Bukhara <span className="ml-1">🇺🇿</span>
                        </h3>
                    </div>
                </div>

                {/* Bishkek */}
                <div className="relative rounded-lg overflow-hidden shadow-lg group h-48 ">
                    <img
                        src={rasm}
                        alt="Bishkek"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0  flex items-start justify-start p-4">
                        <h3 className="text-white text-lg font-bold">
                            Bishkek <span className="ml-1">🇰🇬</span>
                        </h3>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Main2;
