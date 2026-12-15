
import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addRequest } from "../Features/RequestSlice";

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

const RequestService = () => {

    const dispatch = useDispatch();

    const [service, setService] = useState("");
    const [description, setDescription] = useState("");
    const [address, setAddress] = useState("");
    const [date, setDate] = useState("");
    const [propertyType, setPropertyType] = useState("");
    const [urgency, setUrgency] = useState("");
    const [extraService, setExtraService] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const user = JSON.parse(localStorage.getItem("user"));

        if (!user || !user._id) {
            alert("Please login before requesting a service.");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/addServiceRequest`,
                {
                    userId: user._id,
                    service: service,
                    description: description,
                    address: address,
                    date: date,
                    propertyType: propertyType,
                    urgency: urgency,
                    extraService: extraService
                }
            );

            dispatch(addRequest(response.data.request));

            const cost = response.data.request.estimatedCost;

            alert(
                "Your service request has been submitted successfully!\n" +
                "Estimated Cost: " + cost.toFixed(3) + " OMR"
            );

            setService("");
            setDescription("");
            setAddress("");
            setDate("");
            setPropertyType("");
            setUrgency("");
            setExtraService(false);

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

                <Col md={8}>

                    <h2
                        className="text-center mb-3"
                        style={{ color: "#102c4c" }}
                    >
                        Request a Service
                    </h2>

                    <p className="text-center mb-4">
                        Tell us what your home needs and we will help you.
                    </p>

                    <Form onSubmit={handleSubmit}>

                        <FormGroup>
                            <Label>Service Type</Label>

                            <Input
                                type="select"
                                value={service}
                                onChange={(e) => setService(e.target.value)}
                                required
                            >
                                <option value="">Select a service</option>
                                <option value="Plumbing">Plumbing</option>
                                <option value="Electrical">Electrical</option>
                                <option value="AC Maintenance">AC Maintenance</option>
                                <option value="General Repairs">General Repairs</option>
                            </Input>
                        </FormGroup>

                        <FormGroup>
                            <Label>Problem Description</Label>

                            <Input
                                type="textarea"
                                placeholder="Describe the problem..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />
                        </FormGroup>

                        <FormGroup>
                            <Label>Service Address</Label>

                            <Input
                                type="text"
                                placeholder="Enter your address"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                required
                            />
                        </FormGroup>

                        <FormGroup>
                            <Label>Preferred Date</Label>

                            <Input
                                type="date"
                                value={date}
                                min={new Date().toISOString().split("T")[0]}
                                onChange={(e) => setDate(e.target.value)}
                                required
                            />
                        </FormGroup>

                        <FormGroup>
                            <Label>Property Type</Label>

                            <Input
                                type="select"
                                value={propertyType}
                                onChange={(e) => setPropertyType(e.target.value)}
                                required
                            >
                                <option value="">Select property type</option>
                                <option value="Apartment">Apartment</option>
                                <option value="Villa">Villa</option>
                                <option value="House">House</option>
                            </Input>
                        </FormGroup>

                        <FormGroup>
                            <Label>Urgency Level</Label>

                            <div>
                                <Input
                                    type="radio"
                                    name="urgency"
                                    value="Normal"
                                    checked={urgency === "Normal"}
                                    onChange={(e) => setUrgency(e.target.value)}
                                    required
                                />
                                {" "}Normal
                            </div>

                            <div>
                                <Input
                                    type="radio"
                                    name="urgency"
                                    value="Urgent"
                                    checked={urgency === "Urgent"}
                                    onChange={(e) => setUrgency(e.target.value)}
                                />
                                {" "}Urgent
                            </div>
                        </FormGroup>

                        <FormGroup check className="mb-4">
                            <Input
                                type="checkbox"
                                checked={extraService}
                                onChange={(e) => setExtraService(e.target.checked)}
                            />

                            <Label check>
                                I would like to request additional services.
                            </Label>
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
                            {loading ? "Submitting..." : "Submit Request"}
                        </Button>

                    </Form>

                </Col>

            </Row>

        </Container>
    );
};

export default RequestService;
