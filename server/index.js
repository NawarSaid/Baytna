
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcrypt";

import UserModel from "./Models/UserModel.js";
import ServiceRequestModel from "./Models/ServiceRequestModel.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// Database connection
const connectString = process.env.MONGODB_URI;

mongoose.connect(connectString)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error);
    });

// Home route
app.get("/", (req, res) => {
    res.send("Baytna Server is running!");
});

// Register User API
app.post("/registerUser", async (req, res) => {
    try {
        const name = req.body.name;
        const email = req.body.email;
        const password = req.body.password;

        const hashedpassword = await bcrypt.hash(password, 10);

        const user = new UserModel({
            name: name,
            email: email,
            password: hashedpassword,
        });

        await user.save();

        res.send({
            user: user,
            msg: "Added.",
        });

    } catch (error) {
        res.status(500).json({
            error: "An error occurred",
        });
    }
});


// Login User API
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await UserModel.findOne({ email: email });

        if (!user) {
            return res.status(404).json({
                error: "User not found",
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                error: "Authentication failed",
            });
        }

        res.status(200).json({
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
            },
            message: "Login successful",
        });

    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
});



 // Create Service Request API
app.post("/addServiceRequest", async (req, res) => {
    try {
        const {
            userId,
            service,
            description,
            address,
            date,
            propertyType,
            urgency,
            extraService,
        } = req.body;

        const servicePrices = {
            "Plumbing": 5,
            "Electrical": 6,
            "AC Maintenance": 8,
            "General Repairs": 5,
        };

        if (!userId) {
            return res.status(400).json({
                error: "User ID is required",
            });
        }

        if (!servicePrices[service]) {
            return res.status(400).json({
                error: "Invalid service type",
            });
        }

        const newRequest = new ServiceRequestModel({
            userId,
            service,
            description,
            address,
            date,
            propertyType,
            urgency,
            extraService,
            estimatedCost: servicePrices[service],
        });

        await newRequest.save();

        res.status(201).json({
            request: newRequest,
            message: "Service request added successfully",
        });

    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
});




 // Get User Service Requests API
app.get("/getServiceRequests/:userId", async (req, res) => {
    try {
        const requests = await ServiceRequestModel.find({
            userId: req.params.userId
        });

        res.status(200).json({
            requests: requests,
        });

    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
});



// Update Service Request API
app.put("/updateServiceRequest/:id", async (req, res) => {
    try {
        const {
            service,
            description,
            address,
            date,
            propertyType,
            urgency,
            extraService,
        } = req.body;

        const servicePrices = {
            "Plumbing": 5,
            "Electrical": 6,
            "AC Maintenance": 8,
            "General Repairs": 5,
        };

        if (!servicePrices[service]) {
            return res.status(400).json({
                error: "Invalid service type",
            });
        }

        const updatedRequest = await ServiceRequestModel.findByIdAndUpdate(
            req.params.id,
            {
                service,
                description,
                address,
                date,
                propertyType,
                urgency,
                extraService,
                estimatedCost: servicePrices[service],
            },
            { new: true, runValidators: true }
        );

        if (!updatedRequest) {
            return res.status(404).json({
                message: "Service request not found",
            });
        }

        res.status(200).json({
            request: updatedRequest,
            message: "Service request updated successfully",
        });

    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
});


// Delete Service Request API
app.delete("/deleteServiceRequest/:id", async (req, res) => {
    try {
        const deletedRequest = await ServiceRequestModel.findByIdAndDelete(
            req.params.id
        );

        if (!deletedRequest) {
            return res.status(404).json({
                message: "Service request not found",
            });
        }

        res.status(200).json({
            message: "Service request deleted successfully",
        });

    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, "0.0.0.0", () => {
    console.log("You are connected");
});
