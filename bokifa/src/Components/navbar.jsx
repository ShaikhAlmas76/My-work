import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Navbar.css";

function Navbar() {
  return (
    <>
      <nav className="navbar container1 py-3 navbar-expand-lg bg-white border-bottom">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <img
              src="https://demo2.themelexus.com/bokifa/wp-content/uploads/2024/09/logo.svg"
              alt="Bokifa"
              style={{ height: "35px" }}
            />
          </a>
          <form className="d-none d-lg-flex align-items-center search-bar mx-auto">
            <div className="d-flex align-items-center category-select border-0">
              <select className="form-select border-0 bg-transparent">
                <option>All</option>
                <option>Books</option>
                <option>Stationery</option>
              </select>
            </div>
            <input
              className="form-control border-0"
              type="search"
              placeholder="Search products..."
            />
            <button className="navsearch btn btn-success rounded-pill px-4">
              <i className="bi bi-search me-2"></i>Search
            </button>
          </form>
          <div className="d-none d-lg-flex align-items-center">
            <div className="me-3 small text-muted">
              ENG <i className="bi bi-chevron-down"></i>
            </div>
            <div className="me-3 small text-muted">
              USD <i className="bi bi-chevron-down"></i>
            </div>
            <i className="bi bi-person me-3 fs-5"></i>
            <div className="position-relative me-3">
              <i className="bi bi-heart fs-5"></i>
              <span className="badge bg-danger rounded-circle position-absolute top-0 start-100 translate-middle">
                0
              </span>
            </div>
            <div className="position-relative">
              <i className="bi bi-bag fs-5"></i>
              <span className="badge bg-danger rounded-circle position-absolute top-0 start-100 translate-middle">
                0
              </span>
            </div>
          </div>
          <button
            className="navbar-toggler d-lg-none border-0"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasMenu"
            aria-controls="offcanvasMenu"
          >
            <i className="bi bi-list fs-1"></i>
          </button>
        </div>
      </nav>
      <nav className="navbar navbar-expand-lg px-4 py-2 bg-white d-none d-lg-block">
        <div className="container-fluid">
          <div className="collapse navbar-collapse fs-5" id="mainNavbar">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-4">
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="homeDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Home
                </a>
                <ul className="dropdown-menu" aria-labelledby="homeDropdown">
                  <li><a className="dropdown-item" href="#">Home Style 1</a></li>
                  <li><a className="dropdown-item" href="#">Home Style 2</a></li>
                  <li><a className="dropdown-item" href="#">Home Style 3</a></li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="shopDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Shop
                </a>
                <ul className="dropdown-menu" aria-labelledby="shopDropdown">
                  <li><a className="dropdown-item" href="#">Shop Grid</a></li>
                  <li><a className="dropdown-item" href="#">Shop List</a></li>
                  <li><a className="dropdown-item" href="#">Single Product</a></li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="blogsDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Blogs
                </a>
                <ul className="dropdown-menu" aria-labelledby="blogsDropdown">
                  <li><a className="dropdown-item" href="#">Blog Grid</a></li>
                  <li><a className="dropdown-item" href="#">Blog List</a></li>
                  <li><a className="dropdown-item" href="#">Blog Single</a></li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="pagesDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Pages
                </a>
                <ul className="dropdown-menu" aria-labelledby="pagesDropdown">
                  <li><a className="dropdown-item" href="#">About Us</a></li>
                  <li><a className="dropdown-item" href="#">FAQ</a></li>
                  <li><a className="dropdown-item" href="#">404 Page</a></li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Contact</a>
              </li>
            </ul>
            <div className="help pt-2">
              <p className="m-0">Need help? Call us +84250088833</p>
            </div>
          </div>
        </div>
      </nav>  
      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="offcanvasMenu"
        aria-labelledby="offcanvasMenuLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasMenuLabel">Menu</h5>
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav gap-3">
            <li className="nav-item"><a className="nav-link" href="#">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Shop</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Blogs</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Pages</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Contact</a></li>
          </ul>
          <hr />
          <p className="mt-3">Need help? Call us +84250088833</p>
        </div>
      </div>
    </>
  );
}

export default Navbar;
