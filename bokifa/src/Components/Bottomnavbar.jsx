import React from "react";
import { FaSearch, FaUser, FaShoppingBag } from "react-icons/fa";
import "./BottomNavbar.css";

export default function BottomNavbar() {
    return (
        <div className="bottom-navbar">
            <a href="#">
                <FaSearch />
            </a>
            <a href="#">
                <FaUser />
            </a>
            <a href="#">
                <FaShoppingBag />
            </a>
        </div>
    );
}
