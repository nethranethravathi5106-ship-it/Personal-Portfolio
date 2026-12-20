const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Contact Form Model
const Contact = mongoose.model("Contact", {
    name: String,
    email: String,
    subject: String,
    message: String,
    date: {
        type: Date,
        default: Date.now
    }
});

// Project Model
const Project = mongoose.model("Project", {
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
});

// Portfolio project details
const portfolioProjects = [
    {
        title: "Easy Marga",
        description: "A project focused on simplifying bus management and travel-related processes."
    },
    {
        title: "Helping Key",
        description: "A platform designed to connect people with useful assistance and support."
    },
    {
        title: "Global Trade Complaints Platform",
        description: "A platform developed to manage and handle trade-related complaints."
    },
    {
        title: "SkyHealth AI",
        description: "An AI-based healthcare project focused on health monitoring and alerts."
    }
];

// Test route
app.get("/", (req, res) => {
    res.send("Nethravathi Portfolio Backend is Running!");
});

// Contact Form API
app.post("/api/contact", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        const newContact = new Contact({
            name,
            email,
            subject,
            message
        });

        await newContact.save();

        res.status(201).json({
            success: true,
            message: "Message saved successfully!"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Something went wrong."
        });
    }
});

// Get portfolio projects from MongoDB
app.get("/api/projects", async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve projects."
        });
    }
});

// Connect to MongoDB and save projects
mongoose.connect(process.env.MONGODB_URI)
    .then(async () => {
        console.log("MongoDB Connected Successfully!");

        const projectCount = await Project.countDocuments();

        if (projectCount === 0) {
            await Project.insertMany(portfolioProjects);
            console.log("Portfolio projects saved successfully!");
        } else {
            console.log("Portfolio projects already exist.");
        }
    })
    .catch((error) => {
        console.error("MongoDB Connection Error:", error.message);
    });

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});