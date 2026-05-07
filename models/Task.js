const router = require("express").Router();

const auth = require("../middleware/auth");
const role = require("../middleware/role");

const { Task, Project } = require("../models");


// CREATE TASK (ADMIN ONLY)
router.post("/", auth, role(["admin"]), async (req, res) => {
    try {
        const { title, projectId, status } = req.body;

        const project = await Project.findByPk(projectId);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        const task = await Task.create({
            title,
            status: status || "todo",
            ProjectId: projectId,
            UserId: req.user.id
        });

        res.status(201).json({
            success: true,
            task
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// GET TASKS
router.get("/", auth, async (req, res) => {
    try {
        const tasks = await Task.findAll({
            where: { UserId: req.user.id }
        });

        res.json({
            success: true,
            tasks
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// UPDATE STATUS
router.put("/:id", auth, async (req, res) => {
    try {
        const { status } = req.body;

        const task = await Task.findByPk(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        if (task.UserId !== req.user.id && req.user.role !== "admin") {
            return res.status(403).json({ message: "Access denied" });
        }

        await task.update({ status });

        res.json({
            success: true,
            task
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;