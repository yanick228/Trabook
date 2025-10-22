import React from "react";
import home from "../../assets/images/home/hero-explore.png";
import ThingsToDo from "./components/ThingsToDo.tsx";
import OffersVoyage from "./components/offersVoyage.tsx";
import BestVacationPlan from "./components/BestVacationPlan.tsx";
import AboutSection from "./components/AboutSection.tsx";
import GetUpdate from "./components/GetUpdate.tsx";
import Subscribe from "./components/Subscribe.tsx";

const HomePage: React.FC = () => {

    return (

        <div className="home-section">

            <div className="container home-container">
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <h1 className="hero-left fw-bold mb-3">
                            Get started your <br />
                            exciting <span className="hero-left-red">journey</span> <br />
                            with us.
                        </h1>
                        <p className="hero-description text-muted mb-4">
                            A Team of experienced tourism professionals will provide you with the best advice and tips for your desire place.
                        </p>
                        <button className="btn-discover btn mb-4">
                            Discover Now
                        </button>
                    </div>

                    <div className="col-md-6 text-center mt-5 mt-md-0">
                        <div className="position-relative d-inline-block">
                            <img
                                src={home}
                                alt="Traveler"
                                className="img-fluid"
                                style={{ maxHeight: "450px" }}
                            />
                        </div>
                    </div>

                    <div className="search-section shadow-sm rounded-4 p-4 mt-5 mb-5">
                        <div className="row align-items-center text-center text-md-start gy-3 gy-md-0">

                            <div className="input-section col-12 col-md-3">
                                <h6 className="fw-bold mb-1">Location</h6>
                                <input
                                    type="text"
                                    id="location"
                                    placeholder="Where are you going"
                                    className="form-input w-100"
                                />
                            </div>

                            <div className="input-section col-12 col-md-3">
                                <h6 className="fw-bold mb-1">Date</h6>
                                <input
                                    type="text"
                                    id="date"
                                    placeholder="When you will go"
                                    className="form-input w-100"
                                />
                            </div>

                            <div className="input-section col-12 col-md-3">
                                <h6 className="fw-bold mb-1">Guest</h6>
                                <input
                                    type="number"
                                    min="1"
                                    max="6"
                                    id="guest"
                                    placeholder="Number of guests"
                                    className="form-input w-100"
                                />
                            </div>

                            <div className="col-12 col-md-3 text-center text-md-end">
                                <button className="btn explore-btn btn-lg text-white w-100 w-md-auto">
                                    Explore Now
                                </button>
                            </div>

                        </div>
                    </div>

                </div>

            </div>

            <ThingsToDo />

            <OffersVoyage />

            <BestVacationPlan />

            <AboutSection />

            <GetUpdate />
            
            <Subscribe />

        </div>


    );
};

export default HomePage;
