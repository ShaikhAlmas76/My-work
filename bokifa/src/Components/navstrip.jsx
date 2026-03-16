import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./navstrip.css";

function NavStrip() {
    return (
        <header className="navstrip-header">
            <Swiper
                className="navstripSwiper"
                modules={[Navigation, Autoplay]}
                navigation={{
                    nextEl: ".navstrip-next",
                    prevEl: ".navstrip-prev",
                }}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                loop={true}
            >
                <SwiperSlide>
                    <div className="navstrip-text">
                        All books at least 50% off list prices every day
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="navstrip-text">
                        New arrivals every week – grab yours now!
                    </div>
                </SwiperSlide>
                <div className="navstrip-prev"><i class="ri-arrow-right-s-line"></i></div>
                <div className="navstrip-next"><i class="ri-arrow-left-s-line"></i></div>
            </Swiper>
        </header>
    );
}

export default NavStrip;
