
import React, { useState } from "react";
import axios from "axios";

import {
    Container,
    Row,
    Col,
    Form,
    FormGroup,
    Label,
    Input,
    Button
} from "reactstrap";

import { Link } from "react-router-dom";

const Register = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/registerUser`,
                {
                    name: name,
                    email: email,
                    password: password
                }
            );

            alert(response.data.msg);

            setName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");

        } catch (error) {
            if (error.response) {
                alert(error.response.data.error);
            } else {
                alert("Unable to connect to the server.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container className="mt-5 mb-5">

            <Row className="justify-content-center">

                <Col md={5}>

                    <h2
                        className="text-center mb-4"
                        style={{ color: "#102c4c" }}
                    >
                        Create an Account
                    </h2>

                    <Form onSubmit={handleSubmit}>

                        <FormGroup>
                            <Label>Full Name</Label>
                            <Input
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </FormGroup>

                        <FormGroup>
                            <Label>Email</Label>
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </FormGroup>

                        <FormGroup>
                            <Label>Password</Label>
                            <Input
                                type="password"
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </FormGroup>

                        <FormGroup>
                            <Label>Confirm Password</Label>
                            <Input
                                type="password"
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </FormGroup>

                        <Button
                            block
                            type="submit"
                            disabled={loading}
                            style={{
                                backgroundColor: "#102c4c",
                                borderColor: "#102c4c"
                            }}
                        >
                            {loading ? "Registering..." : "Register"}
                        </Button>

                    </Form>

                    <p className="text-center mt-3">
                        Already have an account?{" "}
                        <Link to="/login">Login here</Link>
                    </p>

                </Col>

            </Row>

        </Container>
    );
};

export default Register;
