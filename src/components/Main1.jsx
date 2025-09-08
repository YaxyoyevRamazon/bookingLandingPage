import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import rasm1 from "../img/595550862.jpg";



function Main1() {
    return (
        <div className="mt-[50px]">
            <h1 className="text-2xl font-bold mb-4">Browse by property type</h1>

            <Swiper
                slidesPerView={4}
                spaceBetween={20}
                navigation={true}
                modules={[Navigation]}
                className="mySwiper"
                breakpoints={{
                    // 550:{ slidesPerView: 1 },
                    0: { slidesPerView: 1 },      // Telefon (<=640px)
                    640: { slidesPerView: 2 },    // Planshet (>=640px va <=1023px)
                    1024: { slidesPerView: 3 },
                }}
            >
                <SwiperSlide>
                    <div className="cursor-pointer sm:h-[10px]">
                        <img
                            src={rasm1}
                            alt="Hotels"
                            className="w-full h-48 object-cover rounded-lg"
                        />
                        <h2 className="mt-2 font-semibold">Hotels</h2>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cursor-pointer">
                        <img
                            src={rasm1}
                            alt="Apartments"
                            className="w-full h-48 object-cover rounded-lg"
                        />
                        <h2 className="mt-2 font-semibold">Apartments</h2>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cursor-pointer">
                        <img
                            src={rasm1}
                            alt="Resorts"
                            className="w-full h-48 object-cover rounded-lg"
                        />
                        <h2 className="mt-2 font-semibold">Resorts</h2>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cursor-pointer">
                        <img
                            src={rasm1}
                            alt="Villas"
                            className="w-full h-48 object-cover rounded-lg"
                        />
                        <h2 className="mt-2 font-semibold">Villas</h2>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cursor-pointer">
                        <img
                            src={rasm1}
                            alt="Cabins"
                            className="w-full h-48 object-cover rounded-lg"
                        />
                        <h2 className="mt-2 font-semibold">Cabins</h2>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="cursor-pointer">
                        <img
                            src={rasm1}
                            alt="Guest houses"
                            className="w-full h-48 object-cover rounded-lg"
                        />
                        <h2 className="mt-2 font-semibold">Guest houses</h2>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
}

export default Main1;
