import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import rasm from "../img/595550862.jpg";

function Main3() {
    return (
        <div className="mt-12">
            <h2 className="text-2xl md:text-3xl font-semibold mb-2">
                Stay at our top unique properties
            </h2>
            <p className="text-gray-600 mb-6">
                From castles and villas to boats and igloos, we have it all
            </p>

            <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={20}
                navigation
                pagination={{ clickable: true }}
                breakpoints={{
                    500: { slidesPerView: 1 },       // eng kichkina ekran
                    640: { slidesPerView: 2 },     // o‘rta ekranlar (tablet)
                    1024: { slidesPerView: 3 },    // katta ekran (desktop)
                }}
                className="py-4"
            >
                {/* Card 1 */}
                <SwiperSlide>
                    <div className="bg-white rounded-xl shadow-md overflow-hidden">
                        <div className="relative">
                            <img src={rasm} alt="Qafqaz" className="w-full h-48 object-cover" />

                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-lg">Qafqaz Tufandag Mountain Resort</h3>
                            <p className="text-gray-600 text-sm">Azerbaijan, Gabala</p>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="bg-blue-700 text-white text-sm font-bold px-2 py-1 rounded">9.4</span>
                                <span className="text-sm text-gray-700">Wonderful · 2,192 reviews</span>
                            </div>
                            <p className="mt-3 text-sm text-gray-600 flex justify-end">
                                Starting from <span className="font-bold">UZS 2,532,625</span>
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Card 2 */}
                <SwiperSlide>
                    <div className="bg-white rounded-xl shadow-md overflow-hidden ">
                        <div className="relative">
                            <img src={rasm} alt="Serena" className="w-full h-48 object-cover" />

                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-lg">Islamabad Serena Hotel</h3>
                            <p className="text-gray-600 text-sm">Pakistan, Islamabad</p>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="bg-blue-700 text-white text-sm font-bold px-2 py-1 rounded">8.4</span>
                                <span className="text-sm text-gray-700">Very Good · 768 reviews</span>
                            </div>
                            <p className="mt-3 text-sm text-gray-600 flex justify-end">
                                Starting from <span className="font-bold">UZS 1,986,103</span>
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Card 3 */}
                <SwiperSlide>
                    <div className="bg-white rounded-xl shadow-md overflow-hidden ">
                        <div className="relative">
                            <img src={rasm} alt="Khyber" className="w-full h-48 object-cover" />

                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-lg">The Khyber Himalayan Resort</h3>
                            <p className="text-gray-600 text-sm">India, Gulmarg</p>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="bg-blue-700 text-white text-sm font-bold px-2 py-1 rounded">8.9</span>
                                <span className="text-sm text-gray-700">Excellent · 355 reviews</span>
                            </div>
                            <p className="mt-3 text-sm text-gray-600 flex justify-end">
                                Starting from <span className="font-bold">UZS 4,802,465</span>
                            </p>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Card 4 */}
                <SwiperSlide>
                    <div className="bg-white rounded-xl shadow-md overflow-hidden ">
                        <div className="relative">
                            <img src={rasm} alt="LaLit" className="w-full h-48 object-cover" />
                            <button className="absolute top-2 right-2 bg-white p-2 rounded-full shadow">
                                ❤️
                            </button>
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-lg">The LaLit Grand Palace</h3>
                            <p className="text-gray-600 text-sm">India, Srinagar</p>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="bg-blue-700 text-white text-sm font-bold px-2 py-1 rounded">8.1</span>
                                <span className="text-sm text-gray-700 ">Very Good · 187 reviews</span>
                            </div>
                            <p className="mt-3 text-sm text-gray-600 flex justify-end">
                                Starting from <span className="font-bold">UZS 2,831,225</span>
                            </p>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
}

export default Main3;
