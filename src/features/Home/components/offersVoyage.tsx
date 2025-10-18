import React from "react";
import { Card } from "react-bootstrap";


import madridImg from "../../../assets/images/travel/madrid.jpg";
import firenzeImg from "../../../assets/images/travel/firenze.jpg";
import parisImg from "../../../assets/images/travel/paris.jpg";
import londonImg from "../../../assets/images/travel/london.jpg";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faArrowLeft, faArrowRight} from "@fortawesome/free-solid-svg-icons";



const OffersVoyage: React.FC = () => {
    const trips = [
        {
            image: madridImg,
            city: "Madrid",
            country: "Spain",
            oldPrice: "$950",
            newPrice: "$850",
            rating: "4.8",
        },
        {
            image: firenzeImg,
            city: "Firenze",
            country: "Italy",
            oldPrice: "$850",
            newPrice: "$750",
            rating: "4.5",
        },
        {
            image: parisImg,
            city: "Paris",
            country: "France",
            oldPrice: "$699",
            newPrice: "$599",
            rating: "4.8",
        },
        {
            image: londonImg,
            city: "London",
            country: "UK",
            oldPrice: "$950",
            newPrice: "$850",
            rating: "4.8",
        },
    ];

    return (
        <section className="voyage-section py-5">
            <div className="container text-center">
                <h2 className="section-title text-center mb-3">
                    Exclusive <span className="text-highlight">deals & discounts</span>
                </h2>
                <p className="section-description  mb-5">
                    Discover our fantastic early booking discounts & start planning your journey.
                </p>

                <div className="row g-4">
                    {trips.map((trip, index) => (
                        <div className="col-12 col-sm-6 col-md-3" key={index}>
                            <Card className="border-0 shadow-sm h-100 rounded-4 ">

                                <div className="image-container">
                                    <Card.Img
                                        variant="top"
                                        src={trip.image}
                                        alt={trip.city}
                                        className="rounded-top-4 w-100"
                                    />
                                    <button className="book-btn">Book Now</button>
                                </div>

                                <Card.Body className="text-start">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <h5 className="mb-0 fw-bold">{trip.city}</h5>
                                        <span className="text-warning fw-semibold">
                                            <i className="bi bi-star-fill"></i> {trip.rating}
                                        </span>
                                    </div>
                                    <p className="text-muted mb-2">
                                        <i className="bi bi-geo-alt"></i> {trip.country}
                                    </p>
                                    <div className="d-flex gap-2">
                                        <span className="text-decoration-line-through text-muted">
                                            {trip.oldPrice}
                                        </span>
                                        <span className="fw-bold px-2 py-1 rounded"
                                              style={{
                                                  backgroundColor: "#fff2ec",
                                                  color: "#FA7436",
                                              }}
                                        >
                                            {trip.newPrice}
                                        </span>

                                    </div>
                                </Card.Body>
                            </Card>
                        </div>
                    ))}

                    <div className="d-flex justify-content-center align-items-center gap-3 mt-5">
                        <button className="btn-nav-circle prev-btn">
                            <FontAwesomeIcon icon={faArrowLeft} />
                        </button>
                        <button className="btn-nav-circle next-btn active">
                            <FontAwesomeIcon icon={faArrowRight} />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default OffersVoyage;
