
import React from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody
} from "reactstrap";
import { FaUser } from "react-icons/fa";

const Developers = () => {

    return (
        <Container className="mt-5 mb-5">

            <h2 className="text-center mb-3">
                Developers
            </h2>

            <p className="text-center mb-5">
                The developer behind Baytna.
            </p>

            <Row className="justify-content-center">

                <Col md={5}>

                    <Card className="text-center">

                        <CardBody>

                            <FaUser size={70} color="#52658c" />

                            <h4 className="mt-3">
                                Nawar Said Sulaiyam Al Sheheimi
                            </h4>

                            <p>
                                Software Engineering Student
                            </p>

                            <p>
                                Project Developer
                            </p>

                            <p>
                                Responsible for the design and development
                                of the Baytna home maintenance platform.
                            </p>

                            <p>
                                Contributions include frontend development,
                                backend development, database management,
                                and project testing.
                            </p>

                        </CardBody>

                    </Card>

                </Col>

            </Row>

            {/* References Section */}
            <Row className="mt-5">

                <Col md={8} className="mx-auto">

                    <h3 className="text-center mb-4">
                        References
                    </h3>

                    <Card>
                        <CardBody>

                            <ul>
                                <li>
                                    <a href="https://react.dev/"
                                        target="_blank"
                                        rel="noreferrer">
                                        React Documentation
                                    </a>
                                </li>

                                <li>
                                    <a href="https://react-bootstrap.github.io/"
                                        target="_blank"
                                        rel="noreferrer">
                                        Reactstrap Documentation
                                    </a>
                                </li>

                                <li>
                                    <a href="https://redux-toolkit.js.org/"
                                        target="_blank"
                                        rel="noreferrer">
                                        Redux Toolkit Documentation
                                    </a>
                                </li>

                                <li>
                                    <a href="https://expressjs.com/"
                                        target="_blank"
                                        rel="noreferrer">
                                        Express.js Documentation
                                    </a>
                                </li>

                                <li>
                                    <a href="https://mongoosejs.com/"
                                        target="_blank"
                                        rel="noreferrer">
                                        Mongoose Documentation
                                    </a>
                                </li>

                                <li>
                                    <a href="https://www.mongodb.com/docs/"
                                        target="_blank"
                                        rel="noreferrer">
                                        MongoDB Documentation
                                    </a>
                                </li>

                                <li>
                                    <a href="https://nodejs.org/docs/"
                                        target="_blank"
                                        rel="noreferrer">
                                        Node.js Documentation
                                    </a>
                                </li>
                            </ul>

                        </CardBody>
                    </Card>

                </Col>

            </Row>

        </Container>
    );
};

export default Developers;
