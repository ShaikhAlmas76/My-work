import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Section11.css";

const posts = [
    {
        img: "src/assets/image/news-1.jpg",
        category: "ALL POST, UNCATEGORIZED",
        date: "SEP 27, 2024",
        author: "ADMIN",
        title: "Activities Of The Frankfurt Book Fair International",
    },
    {
        img: "src/assets/image/news-2.jpg",
        category: "UNCATEGORIZED",
        date: "SEP 30, 2024",
        author: "ADMIN",
        title: "Top 10 Books To Make It A Great Year",
    },
    {
        img: "src/assets/image/news-3.jpg",
        category: "TIPS & TRICKS",
        date: "SEP 30, 2024",
        author: "ADMIN",
        title: "Explore Classes And Amenities At Other Clubs In Your Area.",
    },
    {
        img: "src/assets/image/news-4.jpg",
        category: "UNCATEGORIZED",
        date: "SEP 30, 2024",
        author: "ADMIN",
        title: "Reading Books Improves Your Thinking Power",
    },
    {
        img: "src/assets/image/news-5.jpg",
        category: "TIPS & TRICKS",
        date: "SEP 30, 2024",
        author: "ADMIN",
        title: "How To Find The Best Books For You",
    },
];

export default function Section11() {
    const settings = {
        dots: false,
        infinite: true,
        speed: 600,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 2 } },
            { breakpoint: 768, settings: { slidesToShow: 1 } },
        ],
    };

    return (
        <>


            <div className="container1 py-5">
                <div className="section11-header">
                    <h2>News & events</h2>
                    <button className="view-btn">View All Post →</button>
                </div>

                <Slider {...settings}>
                    {posts.map((post, index) => (
                        <div key={index} className="news-card">
                            <div className="news-img">
                                <img src={post.img} alt={post.title} />
                                <div className="news-meta">
                                    <span className="category">IN {post.category}</span>
                                    <span> / {post.date} / </span>
                                    <span className="author">BY {post.author}</span>
                                </div>
                            </div>
                            <h3 className="news-title">{post.title}</h3>
                        </div>
                    ))}
                </Slider>
            </div>

        </>
    );
}
