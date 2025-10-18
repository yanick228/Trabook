import React from "react";
import { BsArrowLeft, BsArrowRight, BsStarFill } from "react-icons/bs";

import romeImg from "../../../assets/images/travel/rome.jpg";
import londonImg from "../../../assets/images/travel/london.jpg";
import osakaImg from "../../../assets/images/travel/osaka.jpg";

const BestVacationPlan: React.FC = () => {
    const plans = [
        {
            image: romeImg,
            title: "Rome, Italy",
            price: "$5,42k",
            days: "10 Days Trip",
            rating: 4.8,
        },
        {
            image: londonImg,
            title: "London, UK",
            price: "$2,42k",
            days: "07 Days Trip",
            rating: 4.7,
        },
        {
            image: osakaImg,
            title: "Osaka, Japan",
            price: "$5,42k",
            days: "10 Days Trip",
            rating: 4.8,
        },
    ];

    return (
        <section className="vacation-section py-5 text-center">
            <div className="container">

                {/* Ligne avec titre au centre et navigation à droite */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="flex-grow-1">
                        <h2 className="section-title fw-bold mb-2 text-center">
                            Best <span className="text-highlight">vacation plan</span>
                        </h2>
                        <p className="section-description ">
                            Plan your perfect vacation with our travel agency. Choose among
                            hundreds of all-inclusive offers!
                        </p>
                    </div>

                    <div className="d-flex justify-content-end align-items-center gap-3 ms-3">
                        <button className="btn-nav-circle">
                            <BsArrowLeft />
                        </button>
                        <button className="btn-nav-circle active">
                            <BsArrowRight />
                        </button>
                    </div>
                </div>

                {/* Cartes */}
                <div className="row justify-content-center g-4">
                    {plans.map((plan, index) => (
                        <div className="col-12 col-sm-6 col-md-3" key={index}>
                            <div className="plan-card shadow-sm rounded-4 overflow-hidden position-relative">
                                <img
                                    src={plan.image}
                                    alt={plan.title}
                                    className="w-100 plan-image"
                                />
                                <div className="p-3 text-start bg-white">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <h6 className="fw-bold mb-0">{plan.title}</h6>
                                        <span className="text-orange fw-bold">{plan.price}</span>
                                    </div>
                                    <div className="d-flex justify-content-between text-muted small">
                                        <span>{plan.days}</span>
                                        <span className="text-orange fw-semibold d-flex align-items-center gap-1">
                                            <BsStarFill />
                                            {plan.rating}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default BestVacationPlan;
