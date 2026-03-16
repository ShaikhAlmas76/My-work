import React from "react";
import "./Section6.css";

function Section6() {
    const books = [
        {
            id: 1,
            title: "COLLECT SHOP",
            subtitle: "Game. Anime. Life",
            image: "src/assets/image/h1-banner02-2.png",
            button: "Shop Now",
            bgColor: "linear-gradient(135deg, #163248, #204b67)"
        },
        {
            id: 2,
            title: "THE TRUTH LIES HERE",
            subtitle: "New this week.",
            image: "src/assets/image/h1-banner03-2.png",
            button: "Shop Now",
            bgColor: "linear-gradient(135deg, #5c2a3f, #8c3d4b)"
        },
        {
            id: 3,
            title: "WOMAN IN THE WATER",
            subtitle: "Fiction bestsellers.",
            image: "src/assets/image/h1-banner04-2.png",
            button: "Shop Now",
            bgColor: "linear-gradient(135deg, #1c4d3d, #3c7b61)"
        }
    ];

    return (
        <section className="section6">
            <div className="container1">
                <div className="featured-books-container">
                    {books.map((book) => (
                        <div
                            key={book.id}
                            className="book-card-feature"
                            style={{ background: book.bgColor }}
                        >
                            <div className="book-image">
                                <img src={book.image} alt={book.title} />
                            </div>
                            <div className="book-info">
                                <p className="book-subtitle">{book.subtitle}</p>
                                <h2 className="book-title">{book.title}</h2>
                            </div>
                            <button className="shop-btn">{book.button} →</button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Section6;