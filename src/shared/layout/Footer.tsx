import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import logo from "../../assets/images/logos/trav-logo.png";

const Footer: React.FC = () => {
    return (
        <footer className="footer_bg" style={{ backgroundColor: '#F7F8FC', paddingTop: '120px' }}>
            <div className="container pb-4">
                <div className="row gy-4 text-center text-md-start">

                    <div className="col-md-6">
                        <div className="d-flex justify-content-center justify-content-md-start align-items-center mb-3">
                            <img
                                src={logo}
                                alt="Trabook Logo"
                                width="130"
                                height="24"
                                className="me-2"
                            />
                        </div>
                        <p className="text-muted mb-4 small">
                            Book your trip in minutes, get full control for much longer.
                        </p>

                        <div className="d-flex justify-content-center justify-content-md-start gap-3">
                            <Link to="#" className="text-dark icons-circle d-flex align-items-center justify-content-center">
                                <FaFacebookF size={18} />
                            </Link>
                            <Link to="#" className="text-dark icons-circle d-flex align-items-center justify-content-center">
                                <FaInstagram size={18} />
                            </Link>
                            <Link to="#" className="text-dark icons-circle d-flex align-items-center justify-content-center">
                                <FaTwitter size={18} />
                            </Link>
                        </div>
                    </div>

                    {/* === Col 2: Company === */}
                    <div className="col-md-2">
                        <h6 className="fw-bold fs-6 mb-3">Company</h6>
                        <ul className="list-unstyled text-muted small">
                            <li className="mb-3"><Link to="/about" className="text-decoration-none text-muted">About</Link></li>
                            <li className="mb-3"><Link to="#" className="text-decoration-none text-muted">Careers</Link></li>
                            <li className="mb-3"><Link to="#" className="text-decoration-none text-muted">Logistic</Link></li>
                            <li><Link to="#" className="text-decoration-none text-muted">Privacy & Policy</Link></li>
                        </ul>
                    </div>

                    {/* === Col 3: Contact === */}
                    <div className="col-md-2">
                        <h6 className="fw-bold fs-6 mb-3">Contact</h6>
                        <ul className="list-unstyled text-muted small">
                            <li className="mb-3"><Link to="#" className="text-decoration-none text-muted">Help / FAQ</Link></li>
                            <li className="mb-3"><Link to="#" className="text-decoration-none text-muted">Press</Link></li>
                            <li><Link to="#" className="text-decoration-none text-muted">Affiliates</Link></li>
                        </ul>
                    </div>

                    {/* === Col 4: More === */}
                    <div className="col-md-2">
                        <h6 className="fw-bold fs-6 mb-3">More</h6>
                        <ul className="list-unstyled text-muted small">
                            <li className="mb-3"><Link to="#" className="text-decoration-none text-muted">Press Centre</Link></li>
                            <li className="mb-3"><Link to="/blog" className="text-decoration-none text-muted">Our Blog</Link></li>
                            <li><Link to="#" className="text-decoration-none text-muted">Low Fare Tips</Link></li>
                        </ul>
                    </div>
                </div>

                {/* === Bottom Line === */}
                <hr className="my-4" />
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center text-muted small text-center text-md-start">
                    <p className="mb-2 mb-md-0">
                        © {new Date().getFullYear()} Trabook. All rights reserved.
                    </p>
                    <Link to="#" className="text-decoration-none text-muted">
                        Terms & Conditions
                    </Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
