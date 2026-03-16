import React from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "./Newsletter.css";

export default function SubscribeSection() {
    return (
        <div className="subscribe-container">
            <div className="subscribe-left">
                <h2>Stay in the know</h2>
            </div>
            <div className="subscribe-middle">
                <p>
                    Subscribe to our newsletter and stay updated on latest offers,
                    discounts and events near you.
                </p>
            </div>
            <div className="subscribe-center">
                <input type="email" placeholder="Email id" />
                <button>
                    Subscribe <span>→</span>
                </button>
            </div>
            <div className="subscribe-right">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaXTwitter /></a>
                <a href="#"><FaInstagram /></a>
            </div>
        </div>
    );
}
