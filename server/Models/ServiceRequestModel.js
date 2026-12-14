
import mongoose from "mongoose";

const ServiceRequestSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "userInfos",
        required: true,
    },
    service: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    propertyType: {
        type: String,
        required: true,
    },
    urgency: {
        type: String,
        required: true,
    },
    extraService: {
        type: Boolean,
        required: true,
    },
    estimatedCost: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        default: "Pending",
    },
});

const ServiceRequestModel = mongoose.model(
    "serviceRequests",
    ServiceRequestSchema
);

export default ServiceRequestModel;
