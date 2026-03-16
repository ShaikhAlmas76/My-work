import React from "react";
import "./Footer.css";
import logo from "../assets/image/logo.svg";
import pay from "../assets/image/footer-pay.png";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="footer-col logo-col">
                    <div className="footer-logo">
                        <img src={logo} alt="Bokifa Logo" />
                    </div>
                    <p className="footer-desc">
                        Bokifa draws book lovers of all ages into a community, engage with
                        booklovers and meet their favourite literary personalities.
                    </p>
                    <p className="footer-phone">+(84) – 1800 – 4635</p>
                    <p className="footer-email">contact@example.com</p>
                </div>
                <div className="footer-col">
                    <h4>Category</h4>
                    <ul>
                        <li>Action Books</li>
                        <li>Comedy</li>
                        <li>Drama</li>
                        <li>Horror</li>
                        <li>Kids Books</li>
                        <li>Top 50 Books</li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Useful links</h4>
                    <ul>
                        <li>Secure Shopping</li>
                        <li>Privacy Policy</li>
                        <li>Terms of Use</li>
                        <li>Shipping Policy</li>
                        <li>Returns Policy</li>
                        <li>Payment Option</li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Explore</h4>
                    <ul>
                        <li>About us</li>
                        <li>Store Locator</li>
                        <li>Kids Club</li>
                        <li>Blogs</li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Get in touch</h4>
                    <ul>
                        <li>Careers</li>
                        <li>Become a Franchisee</li>
                        <li>Contact Us</li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>
                    Copyright © 2024{" "}
                    <span className="brand">Bokifa</span>. All rights reserved
                </p>
                <div className="payment-icons">
                    <img src={pay} alt="Payment Options" />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
