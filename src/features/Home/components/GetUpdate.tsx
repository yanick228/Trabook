import React from "react";
import { Card } from "react-bootstrap";


import madridImg from "../../../assets/images/travel/madrid.jpg";
import firenzeImg from "../../../assets/images/travel/firenze.jpg";
import parisImg from "../../../assets/images/travel/paris.jpg";
import londonImg from "../../../assets/images/travel/london.jpg";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faArrowLeft, faArrowRight} from "@fortawesome/free-solid-svg-icons";



const GetUpdate: React.FC = () => {
    const trips = [
        {
            image: madridImg,
            description :"The Amazing Difference a Year of Travelling .",
            date :"July 27, 2021"

        },
        {
            image: firenzeImg,
            description : "Travel far enough, you meet yourself.",
            date :"July 27, 2021"


        },
        {
            image: parisImg,
            description: "How to Save Money While Visiting Africa .",
            date :"July 27, 2021"

        },
        {
            image: londonImg,
            description: "Reflections on 5 Months of Travel: Time to Hang",
            date :"July 27, 2021"


        },
    ];

    return (
        <section className="py-5">
            <div className="container text-center">
                <h2 className="section-title text-center mb-3">
                    Get update with <span className="text-highlight">latest blog</span>
                </h2>

                <div className="row mt-5 g-4">
                    {trips.map((trip, index) => (
                        <div className="col-12 col-sm-6 col-md-3" key={index}>
                            <Card className="border-0 shadow-sm h-100 rounded-4 ">

                                <div className="">
                                    <Card.Img
                                        variant="top"
                                        src={trip.image}
                                        className="rounded-top-4 w-100"
                                    />
                                </div>

                                <Card.Body className="text-start">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <div className="update-description mb-2">{trip.description}</div>
                                    </div>
                                    <p className=" date-style mb-2">
                                        <i className="bi bi-geo-alt"></i> {trip.date}
                                    </p>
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

export default GetUpdate
