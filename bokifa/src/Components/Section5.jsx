import React from "react";
import "./Section5.css";
import book1 from "../assets/image/h3-banner-6.png";

function ThrillerSection() {
    return (
        <div className="container-sec mx-auto">
            <div className="thriller-container py-3">
                <div className="thriller-content">
                    <div className="thriller-text">
                        <span className="collection-label">Best Collection.</span>
                        <h1>TOP FAVOURITE <br /> THRILLER STORIES</h1>
                        <p>Find our take on the best books of all time.</p>
                        <button className="discover-btn">
                            Discover Now <span>›</span>
                        </button>
                    </div>
                    <div className="thriller-books">
                        {[book1].map((book, index) => (
                            <div key={index} className="book-card1">
                                <img src={book} alt={`Book ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ThrillerSection;
