import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import rasm from "../img/595550862.jpg";

function Main5() {
    return (
        <div className="mt-12 px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Explore Uzbekistan</h2>
            <p className="text-gray-600 mb-6">
                These popular destinations have a lot to offer
            </p>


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

export default Main5;
