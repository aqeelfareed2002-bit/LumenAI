// controllers/projectController.js
const Project = require('../models/Project');
const cloudinary = require('../config/cloudinary');
const fs = require('fs');

// CREATE PROJECT
exports.createProject = async (req, res) => {
    try {
        const { projectName, projectUrl, description } = req.body;

        if (!projectName || !projectUrl || !description || !req.file) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Upload image to cloudinary
        const result = await cloudinary.uploader.upload(req.file.path);

        const newProject = new Project({
            projectName,
            projectUrl,
            description,
            imageUrl: result.secure_url
        });

        await newProject.save();

        // remove local file
        fs.unlinkSync(req.file.path);

        res.status(201).json({ message: "Project created", project: newProject });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// GET ALL PROJECTS
exports.getProjects = async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};

// DELETE PROJECT
exports.deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        await Project.findByIdAndDelete(req.params.id);

        res.json({ message: "Project deleted" });

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};

// UPDATE PROJECT
exports.updateProject = async (req, res) => {
    try {
        const { projectName, projectUrl, description } = req.body;

        const existingProject = await Project.findById(req.params.id);

        if (!existingProject) {
            return res.status(404).json({ message: "Project not found" });
        }

        let imageUrl = existingProject.imageUrl;

        // if new image uploaded
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            imageUrl = result.secure_url;
            fs.unlinkSync(req.file.path);
        }

        const updatedProject = await Project.findByIdAndUpdate(
            req.params.id,
            { projectName, projectUrl, description, imageUrl },
            { returnDocument: "after", runValidators: true }
        );

        res.json({ message: "Project updated", project: updatedProject });

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};