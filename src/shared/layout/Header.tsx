import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/images/logos/trav-logo.png";

const Header: React.FC = () => {
    return (
        <header className="header sticky-top">
            <nav className="navbar navbar-expand-lg py-4">
                <div className="container d-flex justify-content-between align-items-center">

                    <Link to="/" className="navbar-brand d-flex align-items-center">
                        <img
                            src={logo}
                            alt="Trabook logo"
                            width="130"
                            height="24"
                            className="me-2"
                        />
                    </Link>

                    <button
                        className="navbar-toggler border-0"
                        type="button"
                        data-bs-toggle="offcanvas"
                        data-bs-target="#mobileMenu"
                        aria-controls="mobileMenu"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* === Desktop Menu === */}
                    <div className="collapse navbar-collapse justify-content-center d-none d-lg-flex">
                        <ul className="navbar-nav mb-2 mb-lg-0 gap-lg-4 text-center">
                            <li className="nav-item">
                                <Link to="/" className="nav-link fw-medium fs-6">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/about" className="nav-link fw-medium fs-6">About</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/destination" className="nav-link fw-medium fs-6">Destination</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/tour" className="nav-link fw-medium fs-6">Tour</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/blog" className="nav-link fw-medium fs-6">Blog</Link>
                            </li>
                        </ul>
                    </div>

                    {/* === Desktop Buttons === */}
                    <div className="d-none d-lg-flex align-items-center ms-lg-3">
                        <Link to="#" className="btn-login me-3">
                            Login
                        </Link>
                        <Link to="#" className="btn-signup">
                            Sign up
                        </Link>
                    </div>
                </div>
            </nav>

            {/* === Offcanvas Menu (Mobile Slide-In) === */}
            <div
                className="offcanvas offcanvas-end"
                tabIndex={-1}
                id="mobileMenu"
                aria-labelledby="mobileMenuLabel"
            >
                <div className="offcanvas-header justify-content-center position-relative">
                    <img
                        src={logo}
                        alt="Trabook logo"
                        width="120"
                        height="23"
                        className="offcanvas-title"
                        id="mobileMenuLabel"
                    />
                    <button
                        type="button"
                        className="btn-close position-absolute end-0 me-3"
                        data-bs-dismiss="offcanvas"
                        aria-label="Close"
                    ></button>
                </div>


                <div className="offcanvas-body d-flex flex-column align-items-center">
                    <ul className="navbar-nav text-center">
                        <li className="nav-item">
                            <Link to="/" className="nav-link" data-bs-dismiss="offcanvas">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/about" className="nav-link" data-bs-dismiss="offcanvas">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/destination" className="nav-link" data-bs-dismiss="offcanvas">Destination</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/tour" className="nav-link" data-bs-dismiss="offcanvas">Tour</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/blog" className="nav-link" data-bs-dismiss="offcanvas">Blog</Link>
                        </li>
                    </ul>

                    <div className="mt-4 text-center">
                        <Link to="#" className="btn-login me-3">Login</Link>
                        <Link to="#" className="btn-signup">Sign up</Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
