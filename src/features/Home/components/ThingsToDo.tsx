import React from "react";
import { Card } from "react-bootstrap";

import signupIcon from "../../../assets/images/icons/signup.png";
import walletIcon from "../../../assets/images/icons/money.png";
import travelIcon from "../../../assets/images/icons/location.png";


const ThingsToDo: React.FC = () => {
    const items = [
        {
            image: signupIcon,
            title: "Sign Up",
            text: "Complete all the work associated with planning and processing.",
        },
        {
            image: walletIcon,
            title: "Worth of Money",
            text: "After successful access then book from exclusive deals & pricing.",
        },
        {
            image: travelIcon,
            title: "Exciting Travel",
            text: "Start and explore a wide range of exciting travel experiences.",
        },
    ];

    return (
        <section className="things-to-do py-5">
            <div className="container">
                <h2 className="section-title text-center mb-3">
                    Things you need<span className="text-highlight"> to do</span>
                </h2>
                <p className="section-description text-muted text-center mb-5">
                    We ensure that you'll embark on a perfectly planned, safe vacation at a price you can afford.
                </p>

                <div className="row g-4">
                    {items.map((item, index) => (
                        <div className="col-12 col-md-4" key={index}>
                            <Card className="card-section border-0 h-100 p-4 ">
                                <div className="icon mb-5">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        style={{
                                            width: "60px",
                                            height: "60px",
                                            objectFit: "contain",
                                        }}
                                    />
                                </div>
                                <h5 className="card-title mb-2 text-start">{item.title}</h5>
                                <p className="card-description text-muted text-start">{item.text}</p>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ThingsToDo;
