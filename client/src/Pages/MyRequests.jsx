
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";

import {
    setRequests,
    updateRequest,
    deleteRequest
} from "../Features/RequestSlice";

import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Badge,
    Button,
    Form,
    FormGroup,
    Label,
    Input
} from "reactstrap";

const MyRequests = () => {

    const dispatch = useDispatch();

    const requests = useSelector(
        (state) => state.requests.requests
    );

    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [saving, setSaving] = useState(false);

    const getRequests = async () => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user || !user._id) {
            setLoading(false);
            return;
        }

        try {
            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/getServiceRequests/${user._id}`
            );

            dispatch(setRequests(response.data.requests));

        } catch (error) {
            alert("Unable to load your requests.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getRequests();
    }, []);

    const handleEdit = (request) => {
        setEditingId(request._id);

        setEditForm({
            service: request.service,
            description: request.description,
            address: request.address,
            date: new Date(request.date).toISOString().split("T")[0],
            propertyType: request.propertyType,
            urgency: request.urgency,
            extraService: request.extraService
        });
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setEditForm({
            ...editForm,
            [name]: type === "checkbox" ? checked : value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            const response = await axios.put(
                `${process.env.REACT_APP_API_URL}/updateServiceRequest/${editingId}`,
                editForm
            );

            dispatch(updateRequest(response.data.request));

            setEditingId(null);
            alert("Request updated successfully!");

        } catch (error) {
            alert(
                error.response?.data?.error ||
                "Unable to update your request."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this request?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await axios.delete(
                `${process.env.REACT_APP_API_URL}/deleteServiceRequest/${id}`
            );

            dispatch(deleteRequest(id));

            alert("Request deleted successfully!");

        } catch (error) {
            alert(
                error.response?.data?.error ||
                "Unable to delete your request."
            );
        }
    };

    return (
        <Container className="mt-5 mb-5">

            <h2
                className="text-center mb-3"
                style={{ color: "#102c4c" }}
            >
                My Requests
            </h2>

            <p className="text-center mb-5">
                View and manage your home maintenance requests.
            </p>

            {loading ? (
                <p className="text-center">Loading requests...</p>
            ) : !localStorage.getItem("user") ? (
                <p className="text-center">
                    Please login to view your requests.
                </p>
            ) : requests.length === 0 ? (
                <p className="text-center">
                    You have not submitted any service requests yet.
                </p>
            ) : (

                <Row>

                    {requests.map((request) => (

                        <Col md={6} className="mb-4" key={request._id}>

                            <Card
                                className="h-100"
                                style={{
                                    border: "none",
                                    borderRadius: "12px",
                                    boxShadow: "0 4px 15px rgba(0,0,0,0.07)"
                                }}
                            >

                                <CardBody className="p-4">

                                    {editingId === request._id ? (

                                        <Form onSubmit={handleUpdate}>

                                            <h5 className="mb-4" style={{ color: "#102c4c" }}>
                                                Edit Request
                                            </h5>

                                            <FormGroup>
                                                <Label>Service Type</Label>
                                                <Input
                                                    type="select"
                                                    name="service"
                                                    value={editForm.service}
                                                    onChange={handleChange}
                                                    required
                                                >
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
                                                    name="description"
                                                    value={editForm.description}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </FormGroup>

                                            <FormGroup>
                                                <Label>Address</Label>
                                                <Input
                                                    type="text"
                                                    name="address"
                                                    value={editForm.address}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </FormGroup>

                                            <FormGroup>
                                                <Label>Preferred Date</Label>
                                                <Input
                                                    type="date"
                                                    name="date"
                                                    value={editForm.date}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </FormGroup>

                                            <FormGroup>
                                                <Label>Property Type</Label>
                                                <Input
                                                    type="select"
                                                    name="propertyType"
                                                    value={editForm.propertyType}
                                                    onChange={handleChange}
                                                    required
                                                >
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
                                                        checked={editForm.urgency === "Normal"}
                                                        onChange={handleChange}
                                                    />
                                                    {" "}Normal
                                                </div>

                                                <div>
                                                    <Input
                                                        type="radio"
                                                        name="urgency"
                                                        value="Urgent"
                                                        checked={editForm.urgency === "Urgent"}
                                                        onChange={handleChange}
                                                    />
                                                    {" "}Urgent
                                                </div>
                                            </FormGroup>

                                            <FormGroup check className="mb-4">
                                                <Input
                                                    type="checkbox"
                                                    name="extraService"
                                                    checked={editForm.extraService}
                                                    onChange={handleChange}
                                                />
                                                <Label check>
                                                    I would like to request additional services.
                                                </Label>
                                            </FormGroup>

                                            <Button
                                                color="primary"
                                                type="submit"
                                                disabled={saving}
                                                className="me-2"
                                            >
                                                {saving ? "Saving..." : "Save Changes"}
                                            </Button>

                                            <Button
                                                color="secondary"
                                                type="button"
                                                onClick={() => setEditingId(null)}
                                            >
                                                Cancel
                                            </Button>

                                        </Form>

                                    ) : (

                                        <>

                                            <h5 style={{ color: "#102c4c" }}>
                                                {request.service}
                                            </h5>

                                            <p>{request.description}</p>

                                            <p>
                                                <strong>Address:</strong>{" "}
                                                {request.address}
                                            </p>

                                            <p>
                                                <strong>Preferred Date:</strong>{" "}
                                                {new Date(request.date).toLocaleDateString()}
                                            </p>

                                            <p>
                                                <strong>Property Type:</strong>{" "}
                                                {request.propertyType}
                                            </p>

                                            <p>
                                                <strong>Urgency:</strong>{" "}
                                                {request.urgency}
                                            </p>

                                            <p>
                                                <strong>Additional Service:</strong>{" "}
                                                {request.extraService ? "Yes" : "No"}
                                            </p>

                                            <p>
                                                <strong>Estimated Cost:</strong>{" "}
                                                {request.estimatedCost.toFixed(3)} OMR
                                            </p>

                                            <p>
                                                <strong>Status:</strong>{" "}
                                                {request.status === "Pending" ? (
                                                    <Badge color="warning">
                                                        Pending
                                                    </Badge>
                                                ) : (
                                                    <Badge color="success">
                                                        {request.status}
                                                    </Badge>
                                                )}
                                            </p>

                                            <Button
                                                color="primary"
                                                size="sm"
                                                className="me-2"
                                                onClick={() => handleEdit(request)}
                                            >
                                                Edit
                                            </Button>

                                            <Button
                                                color="danger"
                                                size="sm"
                                                onClick={() => handleDelete(request._id)}
                                            >
                                                Delete
                                            </Button>

                                        </>

                                    )}

                                </CardBody>

                            </Card>

                        </Col>

                    ))}

                </Row>

            )}

        </Container>
    );
};

export default MyRequests;
