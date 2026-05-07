const router = require("express").Router();
const auth = require("../middleware/auth");
const { Project, Task } = require("../models");

// CREATE PROJECT
router.post("/", auth, async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ message: "Project name is required" });
        }

        const project = await Project.create({
            name,
            UserId: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            project
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// GET ALL PROJECTS
router.get("/", auth, async (req, res) => {
    try {
        const projects = await Project.findAll({
            where: { UserId: req.user.id },
            include: [{ model: Task }]
        });

        res.json({
            success: true,
            count: projects.length,
            projects
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// GET SINGLE PROJECT
router.get("/:id", auth, async (req, res) => {
    try {
        const project = await Project.findOne({
            where: { id: req.params.id, UserId: req.user.id },
            include: [{ model: Task }]
        });

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        res.json({
            success: true,
            project
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// UPDATE PROJECT
router.put("/:id", auth, async (req, res) => {
    try {
        const { name } = req.body;
        const project = await Project.findOne({
            where: { id: req.params.id, UserId: req.user.id }
        });

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        await project.update({ name });

        res.json({
            success: true,
            message: "Project updated successfully",
            project
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// DELETE PROJECT
router.delete("/:id", auth, async (req, res) => {
    try {
        const project = await Project.findOne({
            where: { id: req.params.id, UserId: req.user.id }
        });

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        await project.destroy();

        res.json({
            success: true,
            message: "Project deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

module.exports = router; // ← IMPORTANT: Must have this