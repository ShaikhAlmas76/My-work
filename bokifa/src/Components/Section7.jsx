import React from "react";
import "./Section7.css";
import { FaHeart, FaSyncAlt, FaEye } from "react-icons/fa";

export default function SectionPicks() {
    const bigProduct = {
        img: "src/assets/image/product-21-1.jpg",
        discount: "-15%",
        title: "The Unbearable Lightness Of Being",
        author: "Ron Chernow",
        rating: 4,
        price: 15.99,
        oldPrice: 18.87,
        desc: "Embodying the raw, wayward spirit of rock ’n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the..."
    };

    const smallProducts = [
        { img: "src/assets/image/product-29-1-520x728.jpg", title: "Don Quixote", author: "Camelia Doe", rating: 4, price: 14.13 },
        { img: "src/assets/image/product-6-1-360x504.jpg", title: "The Adventures Of Huckleberry Finn", author: "Jeannette Walls", rating: 4, price: 11.35 },
        { img: "src/assets/image/product-11-1.jpg", title: "Harry Potter And The Sorcerer’s Stone", author: "Dana Chambers", rating: 4, price: 13.90 },
        { img: "src/assets/image/product-15-1.jpg", title: "Memoirs Of A Geisha", author: "Jon Krakauer", rating: 4, price: 18.65 },
        { img: "src/assets/image/product-31-1.jpg", title: "Pride And Prejudice", author: "Melany Rodriguez", rating: 5, priceRange: "$14.13–$17.29" },
        { img: "src/assets/image/product-18-18.jpg", title: "The Old Man And The Sea", author: "Jessica Munoz", rating: 4, price: 15.05 },
    ];

    return (
        <div className="container1 sectionpicks">
            <div className="row">
                <div className="col-lg-6 col-md-12 mb-4">
                    <div className="sp-bigcard d-flex flex-column flex-sm-row">
                        <div className="sp-img-wrapper">
                            <span className="sp-discount">{bigProduct.discount}</span>
                            <img src={bigProduct.img} alt={bigProduct.title} className="img-fluid" />
                            <div className="sp-icons">
                                <FaHeart />
                                <FaEye />
                                <FaSyncAlt />
                            </div>
                            <button className="sp-addcart">+ Add To Cart</button>
                        </div>
                        <div className="sp-info mt-3 mt-sm-0">
                            <div className="sp-rating">{"★".repeat(bigProduct.rating)}</div>
                            <h3>{bigProduct.title}</h3>
                            <p className="sp-author">{bigProduct.author}</p>
                            <p className="sp-desc">{bigProduct.desc}</p>
                            <p className="sp-price">
                                ${bigProduct.price}{" "}
                                <span className="sp-oldprice">${bigProduct.oldPrice}</span>
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 col-md-12">
                    <div className="row">
                        {smallProducts.map((p, i) => (
                            <div className="col-12 col-sm-6 mb-4" key={i}>
                                <div className="sp-smallcard d-flex">
                                    <img src={p.img} alt={p.title} className="me-2 img-fluid sp-smallimg" />
                                    <div className="sp-smallinfo">
                                        <div className="sp-rating">{"★".repeat(p.rating)}</div>
                                        <h5>{p.title}</h5>
                                        <p className="sp-author">{p.author}</p>
                                        <p className="sp-price">{p.price ? `$${p.price}` : p.priceRange}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
