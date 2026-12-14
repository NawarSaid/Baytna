
import React from "react";
import { Container, Row, Col, Card, CardBody, Button } from "reactstrap";
import { Link } from "react-router-dom";
import { FaWrench, FaBolt, FaSnowflake, FaTools } from "react-icons/fa";

const Services = () => {
    return (
        <Container className="mt-5">

            <h2 className="text-center mb-3">Our Services</h2>

            <p className="text-center mb-5">
                Choose the home maintenance service you need.
            </p>

            <Row>

                <Col md={3} className="mb-4">
                    <Card className="text-center h-100">
                        <CardBody>
                            <FaWrench size={45} color="#52658c" />
                            <h5 className="mt-3">Plumbing</h5>
                            <p>Repair water pipes, taps and leaks.</p>
                            <Link to="/request-service">
                                <Button color="primary">Request Service</Button>
                            </Link>
                        </CardBody>
                    </Card>
                </Col>

                <Col md={3} className="mb-4">
                    <Card className="text-center h-100">
                        <CardBody>
                            <FaBolt size={45} color="#52658c" />
                            <h5 className="mt-3">Electrical</h5>
                            <p>Electrical repairs and installations.</p>
                            <Link to="/request-service">
                                <Button color="primary">Request Service</Button>
                            </Link>
                        </CardBody>
                    </Card>
                </Col>

                <Col md={3} className="mb-4">
                    <Card className="text-center h-100">
                        <CardBody>
                            <FaSnowflake size={45} color="#52658c" />
                            <h5 className="mt-3">AC Maintenance</h5>
                            <p>Air conditioning repair and cleaning.</p>
                            <Link to="/request-service">
                                <Button color="primary">Request Service</Button>
                            </Link>
                        </CardBody>
                    </Card>
                </Col>

                <Col md={3} className="mb-4">
                    <Card className="text-center h-100">
                        <CardBody>
                            <FaTools size={45} color="#52658c" />
                            <h5 className="mt-3">General Repairs</h5>
                            <p>Different home maintenance repairs.</p>
                            <Link to="/request-service">
                                <Button color="primary">Request Service</Button>
                            </Link>
                        </CardBody>
                    </Card>
                </Col>

            </Row>

        </Container>
    );
};

export default Services;
