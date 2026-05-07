const router = require("express").Router();

const auth = require("../middleware/auth");
const role = require("../middleware/role");

const { Project, Task, User } = require("../models");


// ============================
// CREATE PROJECT (ADMIN ONLY)
// ============================
router.post("/", auth, role(["admin"]), async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ message: "Project name is required" });
        }

        const project = await Project.create({
            name,
            createdBy: req.user.id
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


// ============================
// GET ALL PROJECTS
// Admin → all projects
// Member → only own projects
// ============================
router.get("/", auth, async (req, res) => {
    try {
        let projects;

        if (req.user.role === "admin") {
            projects = await Project.findAll({
                include: [{ model: Task }]
            });
        } else {
            projects = await Project.findAll({
                where: { createdBy: req.user.id },
                include: [{ model: Task }]
            });
        }

        res.json({
            success: true,
            count: projects.length,
            projects
        });

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});


// ============================
// GET SINGLE PROJECT
// Admin → any project
// Member → only own project
// ============================
router.get("/:id", auth, async (req, res) => {
    try {
        const whereCondition =
            req.user.role === "admin"
                ? { id: req.params.id }
                : { id: req.params.id, createdBy: req.user.id };

        const project = await Project.findOne({
            where: whereCondition,
            include: [
                {
                    model: Task,
                    include: [
                        {
                            model: User,
                            attributes: ["id", "name", "email"]
                        }
                    ]
                }
            ]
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


// ============================
// UPDATE PROJECT
// Only owner OR admin
// ============================
router.put("/:id", auth, async (req, res) => {
    try {
        const { name } = req.body;

        const project = await Project.findOne({
            where: { id: req.params.id }
        });

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        if (req.user.role !== "admin" && project.createdBy !== req.user.id) {
            return res.status(403).json({ message: "Access denied" });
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


// ============================
// DELETE PROJECT
// Only owner OR admin
// ============================
router.delete("/:id", auth, async (req, res) => {
    try {
        const project = await Project.findOne({
            where: { id: req.params.id }
        });

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        if (req.user.role !== "admin" && project.createdBy !== req.user.id) {
            return res.status(403).json({ message: "Access denied" });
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

module.exports = router;