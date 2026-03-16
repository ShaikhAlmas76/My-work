import React from "react";
import Slider from "react-slick";
import "./Section8.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const authors = [
    { name: "Camelia Doe", img: "src/assets/image/author-11.jpg" },
    { name: "Dana Chambers", img: "src/assets/image/author-9.jpg" },
    { name: "Enrique Wallace", img: "src/assets/image/author-8.jpg" },
    { name: "Ernesto Wade", img: "src/assets/image/author-6.jpg" },
    { name: "Gilberto Mills", img: "src/assets/image/author-1.png" },
    { name: "Jeannette Walls", img: "src/assets/image/author-8.jpg" },
    { name: "Jessica Munoz", img: "src/assets/image/author-11.jpg" },
    { name: "Johan Sanford", img: "src/assets/image/author-9.jpg" },
];

export default function Section8() {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 8,
        slidesToScroll: 1,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true,
        responsive: [
            { breakpoint: 1200, settings: { slidesToShow: 8 } },
            { breakpoint: 992, settings: { slidesToShow: 4 } },
            { breakpoint: 768, settings: { slidesToShow: 3 } },
            { breakpoint: 576, settings: { slidesToShow: 2 } },
            { breakpoint: 400, settings: { slidesToShow: 1 } },
        ],
    };

    return (
        <div className="section8-container">
            <h2 className="section8-title">Featured Authors</h2>
            <Slider {...settings} className="section8-slider">
                {authors.map((author, index) => (
                    <div className="section8-item" key={index}>
                        <img src={author.img} alt={author.name} className="section8-img" />
                        <p className="section8-name">{author.name}</p>
                    </div>
                ))}
            </Slider>
        </div>
    );
}
