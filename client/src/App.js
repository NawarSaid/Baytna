
import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from "react-router-dom";

import {
    Navbar,
    NavbarBrand,
    Nav,
    NavItem,
    Container,
    Input,
    Button
} from "reactstrap";

import "bootstrap/dist/css/bootstrap.min.css";

import Home from "./Pages/Home";
import Services from "./Pages/Services";
import RequestService from "./Pages/RequestService";
import MyRequests from "./Pages/MyRequests";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Developers from "./Pages/Developers";

import logo from "./assets/logo2.png";

const App = () => {
    return (
        <BrowserRouter>

            <Navbar
                light
                expand="xl"
                sticky="top"
                style={{
                    backgroundColor: "#ffffff",
                    borderBottom: "2px solid #c99b55",
                    padding: "8px 0",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.06)"
                }}
            >
                <Container
                    fluid
                    className="d-flex align-items-center flex-nowrap"
                >

                    <NavbarBrand
                        tag={Link}
                        to="/"
                        className="me-4 flex-shrink-0"
                    >
                        <img
                            src={logo}
                            alt="Baytna Logo"
                            style={{
                                width: "125px",
                                height: "auto"
                            }}
                        />
                    </NavbarBrand>

                    <Nav
                        navbar
                        className="d-flex flex-row flex-nowrap align-items-center ms-auto"
                    >

                        <NavItem>
                            <Link className="nav-link px-2" to="/">Home</Link>
                        </NavItem>

                        <NavItem>
                            <Link className="nav-link px-2" to="/services">Services</Link>
                        </NavItem>

                        <NavItem>
                            <Link className="nav-link px-2" to="/request-service">Request Service</Link>
                        </NavItem>

                        <NavItem>
                            <Link className="nav-link px-2" to="/my-requests">My Requests</Link>
                        </NavItem>

                        <NavItem>
                            <Link className="nav-link px-2" to="/login">Login</Link>
                        </NavItem>

                        <NavItem>
                            <Link className="nav-link px-2" to="/register">Register</Link>
                        </NavItem>

                        <NavItem>
                            <Link className="nav-link px-2" to="/developers">Developers</Link>
                        </NavItem>

                    </Nav>

                    <div
                        className="d-flex align-items-center ms-3 flex-shrink-0"
                        style={{ width: "280px" }}
                    >
                        <Input
                            type="search"
                            placeholder="Search..."
                            className="me-2"
                        />

                        <Button
                            style={{
                                backgroundColor: "#102c4c",
                                borderColor: "#102c4c",
                                color: "white"
                            }}
                        >
                            Search
                        </Button>
                    </div>

                </Container>
            </Navbar>

            <Routes>

                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/request-service" element={<RequestService />} />
                <Route path="/my-requests" element={<MyRequests />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/developers" element={<Developers />} />

            </Routes>

        </BrowserRouter>
    );
};

export default App;
