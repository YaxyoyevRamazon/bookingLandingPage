import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import rasm from "../img/595550862.jpg";

function Main4() {
    return (
        <div className="mt-12 px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Quick and easy trip planner</h2>
            <p className="text-gray-600 mb-6">
                Pick a vibe and explore the top destinations in Uzbekistan
            </p>

            <div className="flex gap-4  mb-6 text-gray-700 font-medium text-sm overflow-x-auto lg:overflow-x-visible flex-nowrap hide-scrollbar">
                <button className="border border-blue-500 text-blue-600 px-4 py-1 rounded-full whitespace-nowrap shrink-0">
                    Festivals
                </button>
                <button className="hover:text-blue-600 whitespace-nowrap shrink-0">Shopping & Souvenirs</button>
                <button className="hover:text-blue-600 whitespace-nowrap shrink-0">Cultural Exploration</button>
                <button className="hover:text-blue-600 whitespace-nowrap shrink-0">Romantic Getaways</button>
                <button className="hover:text-blue-600 whitespace-nowrap shrink-0">Photography</button>
                <button className="hover:text-blue-600 whitespace-nowrap shrink-0">Culinary Tours</button>
            </div>

            {/* Carousel */}
            <Swiper
                modules={[Navigation]}
                navigation={true}
                spaceBetween={20}
                slidesPerView={6}
                breakpoints={{
                    0: { slidesPerView: 1 },      // Telefon (<=640px)
                    640: { slidesPerView: 2 },    // Planshet (>=640px va <=1023px)
                    1024: { slidesPerView: 3 },   // Desktop (>=1024px)
                }}
            >
                <SwiperSlide>
                    <div className="w-full">
                        <img src={rasm} alt="Fergana" className="w-full h-40 object-cover rounded-lg" />
                        <h3 className="font-semibold mt-2">Fergana</h3>
                        <p className="text-sm text-gray-500">73 km from Kokand</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="w-full">
                        <img src={rasm} alt="Tashkent" className="w-full h-40 object-cover rounded-lg" />
                        <h3 className="font-semibold mt-2">Tashkent</h3>
                        <p className="text-sm text-gray-500">167 km from Kokand</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="w-full">
                        <img src={rasm} alt="Samarkand" className="w-full h-40 object-cover rounded-lg" />
                        <h3 className="font-semibold mt-2">Samarkand</h3>
                        <p className="text-sm text-gray-500">353 km from Kokand</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="w-full">
                        <img src={rasm} alt="Bukhara" className="w-full h-40 object-cover rounded-lg" />
                        <h3 className="font-semibold mt-2">Bukhara</h3>
                        <p className="text-sm text-gray-500">561 km from Kokand</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="w-full">
                        <img src={rasm} alt="Khiva" className="w-full h-40 object-cover rounded-lg" />
                        <h3 className="font-semibold mt-2">Khiva</h3>
                        <p className="text-sm text-gray-500">893 km from Kokand</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="w-full">
                        <img src={rasm} alt="Nukus" className="w-full h-40 object-cover rounded-lg" />
                        <h3 className="font-semibold mt-2">Nukus</h3>
                        <p className="text-sm text-gray-500">967 km from Kokand</p>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="w-full">
                        <img src={rasm} alt="Nukus" className="w-full h-40 object-cover rounded-lg" />
                        <h3 className="font-semibold mt-2">Nukus</h3>
                        <p className="text-sm text-gray-500">967 km from Kokand</p>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="w-full">
                        <img src={rasm} alt="Nukus" className="w-full h-40 object-cover rounded-lg" />
                        <h3 className="font-semibold mt-2">Nukus</h3>
                        <p className="text-sm text-gray-500">967 km from Kokand</p>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="w-full">
                        <img src={rasm} alt="Nukus" className="w-full h-40 object-cover rounded-lg" />
                        <h3 className="font-semibold mt-2">Nukus</h3>
                        <p className="text-sm text-gray-500">967 km from Kokand</p>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="w-full">
                        <img src={rasm} alt="Nukus" className="w-full h-40 object-cover rounded-lg" />
                        <h3 className="font-semibold mt-2">Nukus</h3>
                        <p className="text-sm text-gray-500">967 km from Kokand</p>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="w-full">
                        <img src={rasm} alt="Nukus" className="w-full h-40 object-cover rounded-lg" />
                        <h3 className="font-semibold mt-2">Nukus</h3>
                        <p className="text-sm text-gray-500">967 km from Kokand</p>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="w-full">
                        <img src={rasm} alt="Nukus" className="w-full h-40 object-cover rounded-lg" />
                        <h3 className="font-semibold mt-2">Nukus</h3>
                        <p className="text-sm text-gray-500">967 km from Kokand</p>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
}

export default Main4;
