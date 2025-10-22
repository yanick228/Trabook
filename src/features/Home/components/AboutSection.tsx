import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

import { Container, Row, Col, Card, Image } from "react-bootstrap";
import avatarImg from "../../../assets/images/logos/avatar-1.jpg";



const AboutSection: React.FC = () => {
    return (
        <section className=" about-section">
            <Container>
                <Row className="align-items-center">

                    <Col md={6} className="mb-4 mb-md-0">
                        <h2 className="section-title">
                            What people say <br/> <span className="text-highlight">about US.</span>
                        </h2>
                        <p className="about-description">
                            Our Clients send us bunch of smiles with our services and we love them.
                        </p>

                        <div className="d-flex align-items-center gap-3">
                            <button className="btn-nav-circle">
                                <BsArrowLeft />
                            </button>
                            <button className="btn-nav-circle active">
                                <BsArrowRight />
                            </button>
                        </div>
                    </Col>

                    <Col md={6} className="position-relative">
                        <Card className="border-0 shadow-sm p-4 rounded-2" style={{ maxWidth: "500px" }}>
                            <div className=" d-flex align-items-start mb-3 ">
                                <Image
                                    src={avatarImg}
                                    roundedCircle
                                    width="50"
                                    height="50"
                                    className="me-3"
                                />
                                <div className="desc">
                                    <p className="text-muted mb-4 fst-italic">
                                        “On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”                                    </p>
                                    <h6 className="fw-bold mb-0">Mike Taylor</h6>
                                    <small className="text-muted">Lahore, Pakistan</small>
                                </div>
                            </div>
                        </Card>

                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default AboutSection;
