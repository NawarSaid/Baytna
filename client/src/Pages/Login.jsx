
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

import { Link, useNavigate } from "react-router-dom";

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/login`,
                {
                    email: email,
                    password: password
                }
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            alert("Login successful!");

            navigate("/");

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
                        Login
                    </h2>

                    <Form onSubmit={handleSubmit}>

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
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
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
                            {loading ? "Logging in..." : "Login"}
                        </Button>

                    </Form>

                    <p className="text-center mt-3">
                        Don't have an account?{" "}
                        <Link to="/register">Register here</Link>
                    </p>

                </Col>

            </Row>

        </Container>
    );
};

export default Login;
