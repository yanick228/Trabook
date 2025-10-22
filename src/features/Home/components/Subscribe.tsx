import React from "react";
import "./GetUpdate.css";

const Subscribe: React.FC = () => {
    return (
        <section className="subscribe-section">
            <div className="container">
                <div className="subscribe-wrapper">
                    <div className="subscribe-content text-center">
                        <h2 className="subscribe-title">Subscribe and get exclusive deals & offer</h2>
                        <div className="subscribe-form">
                            <input type="email" placeholder="Enter your mail" className="subscribe-input" />
                            <button className="subscribe-button">Subscribe</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Subscribe;