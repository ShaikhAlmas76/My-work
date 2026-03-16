import React from "react";
import "./Section1.css";

function Section1() {
    return (
        <>
            {/* <div className="container1"> */}
            <div className="section1-main d-flex ">
                <div className="container">
                    <div className="container1">
                        <p className="subtitle">A brand new series.</p>
                        <h1 className="title">THE WORLD OF YOUNG ADULT BOOKS</h1>
                        <p className="desc">Save up to 15% on new releases.</p>
                        <button className="discover-btn">Discover Now →</button>
                    </div>
                </div>
                <div className="offer-circle">
                    <p>15% off</p>
                </div>

                <div className="main_sec d-flex justify-content-between ms-auto align-items-center ">
                    <div className="books">
                        <img
                            src="src/assets/image/h1-slider4.png"
                            alt="Book 1"
                            className="book book1"
                        />
                        <img
                            src="src/assets/image/h1-slider2.png"
                            alt="Book 2"
                            className="book book2"
                        />
                        <img
                            src="src/assets/image/h1-slider4.png"
                            alt="Book 3"
                            className="book book3"
                        />
                    </div>
                </div>
            </div>

            <div className="stats-marquee">
                <marquee behavior="scroll" direction="left" scrollamount="6">
                    <span className="stat-item">
                        <span className="star">✻</span>{" "}
                        <span className="number">20,898</span> books sold{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="number">97%</span> happy customer{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="number">15,254</span> total books{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="number">1,258</span> authors{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="star">✻</span>{" "}
                        <span className="number">20,898</span> books sold{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="number">97%</span> happy customer{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="number">15,254</span> total books{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="star">✻</span>{" "}
                        <span className="number">20,898</span> books sold{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="number">97%</span> happy customer{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="number">15,254</span> total books{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="star">✻</span>{" "}
                        <span className="number">20,898</span> books sold{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="number">97%</span> happy customer{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="number">15,254</span> total books{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="star">✻</span>{" "}
                        <span className="number">20,898</span> books sold{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="number">97%</span> happy customer{" "}
                        <span className="star">✻</span>
                    </span>
                    <span className="stat-item">
                        <span className="number">15,254</span> total books{" "}
                        <span className="star">✻</span>
                    </span>
                </marquee>
            </div>
            {/* </div> */}
        </>
    );
}

export default Section1;
