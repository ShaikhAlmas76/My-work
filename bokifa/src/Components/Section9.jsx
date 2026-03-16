import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./Section9.css";

const testimonials = [
    {
        name: "Chloe H.",
        date: "Oct 1, 2024",
        title: "A Haven for Book Lovers",
        review:
            "Every visit is an immersion into the world of knowledge. Quality books and attentive customer service.",
    },
    {
        name: "Joanne H.",
        date: "Oct 2, 2024",
        title: "A Paradise of Knowledge",
        review:
            "An amazing space for book lovers, offering the latest and most high-quality titles across genres.",
    },
    {
        name: "Viorel M.",
        date: "Oct 10, 2024",
        title: "Quick and easy",
        review:
            "Costs are low, there’s always promotions or discounts, the website is easy to navigate, and knowing that the impact of purchasing makes me feel like I’m doing something good.",
    },
    {
        name: "Ciaren R.",
        date: "Oct 4, 2024",
        title: "Excellent service",
        review:
            "The books were wrapped securely and arrived in pristine condition. I sent an email after to ask about the author, and I received a prompt reply.",
    },
];

const slides = [...testimonials, ...testimonials];

export default function Testimonials() {
    return (
        <div className="testimonial-section container1 pt-5">
            <h2 className="testimonial-title">What client says</h2>

            <div className="testimonial-wrapper">
                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={20}
                    slidesPerView={4}
                    loop={true}
                    speed={900}
                    autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1200: { slidesPerView: 4 },
                    }}
                >
                    {slides.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="testimonial-card">
                                <h5>{item.name}</h5>
                                <div className="stars stars-green">★★★★★</div>
                                <span className="date">{item.date}</span>
                                <hr />
                                <div className="testimonial-body">
                                    <h4>{item.title}</h4>
                                    <p>{item.review}</p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className="rating-circle">
                    <h2>
                        4.8<span>/5</span>
                    </h2>
                    <div className="stars">★★★★★</div>
                    <p>12,598 Verified Reviews</p>
                </div>
            </div>
        </div>
    );
}
