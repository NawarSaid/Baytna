
import React from "react";
import {
    Container,
    Row,
    Col,
    Button,
    Card,
    CardBody
} from "reactstrap";
import { Link } from "react-router-dom";
import {
    FaTools,
    FaBolt,
    FaSnowflake,
    FaWrench,
    FaArrowRight
} from "react-icons/fa";

import background from "../assets/background.png";
import Location from "./Location";

const Home = () => {
    const services = [
        {
            name: "Plumbing",
            description: "Water pipes and plumbing repairs.",
            icon: <FaWrench />
        },
        {
            name: "Electrical",
            description: "Electrical repairs and installations.",
            icon: <FaBolt />
        },
        {
            name: "AC Maintenance",
            description: "Air conditioning repair and maintenance.",
            icon: <FaSnowflake />
        },
        {
            name: "General Repairs",
            description: "Different home repair services.",
            icon: <FaTools />
        }
    ];

    return (
        <div style={{ backgroundColor: "#f8f7f3" }}>

            {/* Hero Section */}
            <div
                style={{
                    backgroundImage: `linear-gradient(rgba(5, 25, 48, 0.48), rgba(5, 25, 48, 0.48)), url("${background}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minHeight: "520px",
                    display: "flex",
                    alignItems: "center",
                    color: "white"
                }}
            >
                <Container>
                    <Row>
                        <Col md={7} lg={6}>
                            <h1
                                style={{
                                    fontSize: "48px",
                                    fontWeight: "bold",
                                    marginBottom: "20px"
                                }}
                            >
                                Welcome to Baytna
                            </h1>

                            <h3
                                style={{
                                    color: "#e6bd78",
                                    marginBottom: "20px"
                                }}
                            >
                                Home Maintenance Made Easy
                            </h3>

                            <p
                                style={{
                                    fontSize: "18px",
                                    lineHeight: "1.8",
                                    marginBottom: "30px"
                                }}
                            >
                                Find reliable home maintenance services in
                                one place. Book your service easily and
                                keep your home in perfect condition.
                            </p>

                            <Link to="/services">
                                <Button
                                    style={{
                                        backgroundColor: "#c99b55",
                                        border: "none",
                                        color: "#102c4c",
                                        padding: "12px 22px",
                                        fontWeight: "bold",
                                        marginRight: "10px"
                                    }}
                                >
                                    Explore Services
                                </Button>
                            </Link>

                            <Link to="/request-service">
                                <Button
                                    outline
                                    color="light"
                                    style={{
                                        padding: "12px 22px"
                                    }}
                                >
                                    Request a Service
                                </Button>
                            </Link>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Services Section */}
            <Container className="py-5">

                <div className="text-center mb-5">
                    <h2
                        style={{
                            color: "#102c4c",
                            fontWeight: "bold"
                        }}
                    >
                        Our Services
                    </h2>

                    <p style={{ color: "#777" }}>
                        Everything your home needs, all in one place.
                    </p>

                    <div
                        style={{
                            width: "65px",
                            height: "3px",
                            backgroundColor: "#c99b55",
                            margin: "15px auto"
                        }}
                    />
                </div>

                <Row>
                    {services.map((service, index) => (
                        <Col
                            md={6}
                            lg={3}
                            className="mb-4"
                            key={index}
                        >
                            <Card
                                className="h-100 text-center"
                                style={{
                                    border: "none",
                                    borderRadius: "12px",
                                    boxShadow: "0 4px 15px rgba(0,0,0,0.07)"
                                }}
                            >
                                <CardBody className="p-4">
                                    <div
                                        style={{
                                            fontSize: "38px",
                                            color: "#c99b55",
                                            marginBottom: "18px"
                                        }}
                                    >
                                        {service.icon}
                                    </div>

                                    <h5
                                        style={{
                                            color: "#102c4c",
                                            fontWeight: "bold"
                                        }}
                                    >
                                        {service.name}
                                    </h5>

                                    <p style={{ color: "#777" }}>
                                        {service.description}
                                    </p>

                                    <Link
                                        to="/request-service"
                                        style={{
                                            color: "#102c4c",
                                            textDecoration: "none",
                                            fontWeight: "bold"
                                        }}
                                    >
                                        Request Now <FaArrowRight size={12} />
                                    </Link>
                                </CardBody>
                            </Card>
                        </Col>
                    ))}
                </Row>

            </Container>

            {/* Location Section */}
            <Container className="pb-5">
                <Location />
            </Container>

        </div>
    );
};

export default Home;
