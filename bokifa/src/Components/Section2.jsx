import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./Section2.css";

const books = [
    { id: 1, title: "Midnight in the Garden of Good and Evil", image: "https://demo2.themelexus.com/bokifa/wp-content/uploads/2024/09/product-18-1-360x504.jpg", author: "Laura", price: "$15" },
    { id: 2, title: "Dont forgot the girl", image: "https://demo2.themelexus.com/bokifa/wp-content/uploads/2024/09/product-32-1-360x504.jpg", author: "Camelia", price: "$29.95-$59.95" },
    { id: 3, title: "Book 3", image: "https://demo2.themelexus.com/bokifa/wp-content/uploads/2024/09/product-28-1-360x504.jpg", author: "Camelia", price: "$29.95-$59.95" },
    { id: 4, title: "Book 4", image: "https://demo2.themelexus.com/bokifa/wp-content/uploads/2024/09/product-24-1-360x504.jpg", author: "Camelia", price: "$29.95-$59.95" },
    { id: 5, title: "Book 5", image: "https://demo2.themelexus.com/bokifa/wp-content/uploads/2024/09/product-31-1-360x504.jpg", author: "Camelia", price: "$29.95-$59.95" },
    { id: 6, title: "Book 6", image: "https://demo2.themelexus.com/bokifa/wp-content/uploads/2024/09/product-30-1-360x504.jpg", author: "Camelia", price: "$29.95-$59.95" },
    { id: 7, title: "Book 6", image: "https://demo2.themelexus.com/bokifa/wp-content/uploads/2024/09/product-28-1-360x504.jpg", author: "Camelia", price: "$29.95-$59.95" },
];

function Section2() {
    return (
        <div className="container1 mx-auto section2-main">
            <div className="section2-head d-flex justify-content-between align-items-center mb-3">
                <div className="sec2-left">
                    <h1>Half price books</h1>
                </div>
                <div className="sec2-right">
                    <button>
                        Browse all <i className="ri-arrow-right-s-line ms-1"></i>
                    </button>
                </div>
            </div>
            <Swiper
                modules={[Navigation, Autoplay]}
                spaceBetween={20}
                slidesPerView={6}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                loop={true}
                breakpoints={{
                    0: { slidesPerView: 1 },
                    480: { slidesPerView: 2 },
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: 4 },
                    1280: { slidesPerView: 5 },
                    1440: { slidesPerView: 6 },
                }}
            >
                {books.map((book) => (
                    <SwiperSlide key={book.id}>
                        <div className="book-card">
                            <img src={book.image} alt={book.title} className="w-100" />
                            <h5 className=" text-center sec2-c-text">★★★★★</h5>
                            <h5 className="mt-3 text-center sec2-b-text">{book.title}</h5>
                            <p className="mt-1 text-center">{book.author}</p>
                            <h5 className="mt-1 text-center text-success">{book.price}</h5>
                            <button className="bg-success text-white sec-2-but-custom w-100 rounded-pill">
                                + Add to cart
                            </button>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default Section2;
