// Section3.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./Section3.css";

const cards = [
    { id: 1, title: "Horror", image: "src/assets/image/icon-1.png" },
    { id: 2, title: "Familly", image: "src/assets/image/icon-2.png" },
    { id: 3, title: "Fiction", image: "src/assets/image/icon-3.png" },
    { id: 4, title: "Romance", image: "src/assets/image/icon-4.png" },
    { id: 5, title: "Kids", image: "src/assets/image/icon-5.png" },
    { id: 6, title: "History", image: "src/assets/image/icon-6.png" },
    { id: 7, title: "Biograohy", image: "src/assets/image/icon-7.png" },
    { id: 8, title: "Fantasy", image: "src/assets/image/icon-8.png" },

];

function Section3() {
    return (
        <>
            <div className="sec3-main mx-auto">
                <div className="container1 mx-auto section2-head">
                    <div className="sec3-left">
                        <h1>Top categories</h1>
                    </div>
                    <div className="sec2-right">
                        <button>
                            Browse all <i className="ri-arrow-right-s-line ms-1"></i>
                        </button>
                    </div>
                </div>
                <div className="container1 section3-main">
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={20}
                        slidesPerView={8}
                        breakpoints={{
                            0: { slidesPerView: 2 },
                            480: { slidesPerView: 3 },
                            768: { slidesPerView: 4 },
                            1024: { slidesPerView: 6 },
                            1440: { slidesPerView: 8 }
                        }}
                    >
                        {cards.map((card) => (
                            <SwiperSlide key={card.id}>
                                <div className="card-item">
                                    <img src={card.image} alt={card.title} />
                                    <h5 className="text-center mt-2">{card.title}</h5>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

        </>
    );
}

export default Section3;
