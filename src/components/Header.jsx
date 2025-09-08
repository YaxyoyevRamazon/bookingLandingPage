import {FaBed, FaPlane, FaCar, FaTree, FaTaxi, FaCalendarAlt, FaUser} from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";

function Header() {
    return (
        <div className="px-0 py-4 min-h-[700px] sm:h-[100px] md:min-h-[150px] lg:min-h-[150px] xl:min-h-[380px]">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl text-white font-bold">Booking.com</h1>
                <div className="hidden lg:flex items-center gap-4">
                    <h5 className="text-lg text-white">UZS</h5>
                    <h3 className="text-lg text-white cursor-pointer hover:underline">
                        List your property
                    </h3>

                    <button
                        type="button"
                        className="py-2 px-5 text-sm font-medium text-blue-600 bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:ring-2 focus:ring-blue-300"
                    >
                        Register
                    </button>

                    <button
                        type="button"
                        className="py-2 px-5 text-sm font-medium text-blue-600 bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:ring-2 focus:ring-blue-300"
                    >
                        Sign in
                    </button>
                </div>

                <div className="flex lg:hidden">
                    <GiHamburgerMenu className="text-white text-3xl cursor-pointer" />
                </div>
            </div>

            <div className="flex gap-10 mt-9 text-white text-lg overflow-x-auto lg:overflow-x-visible flex-nowrap hide-scrollbar">
                <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 flex-shrink-0">
                    <FaBed /> <span>Stays</span>
                </div>
                <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 flex-shrink-0">
                    <FaPlane /> <span>Flights</span>
                </div>
                <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 flex-shrink-0">
                    <FaCar /> <span>Car rental</span>
                </div>
                <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 flex-shrink-0">
                    <FaTree /> <span>Attractions</span>
                </div>
                <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 flex-shrink-0">
                    <FaTaxi /> <span>Airport taxis</span>
                </div>
            </div>


            <div>
                <h1 className="text-5xl text-white font-bold mt-[100px]">
                    Find your next stay
                </h1>
                <h1 className="text-2xl text-white font-bold mt-[10px]">
                    Search deals on hotels, homes, and much more...
                </h1>
            </div>
            <div className="relative mt-[50px]">
                <div className="absolute left-1/2 translate-x-[-50%] translate-y-[-10%]  w-full max-w-5xl">
                    <div className="bg-white rounded-md border-2 border-yellow-400 flex flex-col sm:flex-row items-stretch overflow-hidden shadow-lg">
                        <div className="flex items-center gap-2 px-4 py-3 border-b sm:border-b-0 sm:border-r border-gray-300 flex-1">
                            <FaBed className="text-gray-500 text-xl" />
                            <input
                                type="text"
                                placeholder="Where are you going?"
                                className="w-full outline-none text-gray-700 placeholder-gray-500"
                            />
                        </div>

                        {/* Date Input */}
                        <div className="flex items-center gap-2 px-4 py-3 border-b sm:border-b-0 sm:border-r border-gray-300 flex-1">
                            <FaCalendarAlt className="text-gray-500 text-xl" />
                            <input
                                type="text"
                                placeholder="Check-in date — Check-out date"
                                className="w-full outline-none text-gray-700 placeholder-gray-500"
                            />
                        </div>

                        <div className="flex items-center gap-2 px-4 py-3 border-b sm:border-b-0 sm:border-r border-gray-300 flex-1">
                            <FaUser className="text-gray-500 text-xl" />
                            <input
                                type="text"
                                placeholder="2 adults · 0 children · 1 room"
                                className="w-full outline-none text-gray-700 placeholder-gray-500"
                            />
                        </div>

                        <button className="bg-blue-600 text-white font-semibold px-6 py-3 hover:bg-blue-700 transition">
                            Search
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Header;
