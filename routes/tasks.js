const router = require("express").Router();
const auth = require("../middleware/auth");
const { Task, Project } = require("../models");

// CREATE TASK
router.post("/", auth, async (req, res) => {
    try {
        const { title, status, dueDate, projectId } = req.body;

        if (!title || !projectId) {
            return res.status(400).json({ message: "Title and projectId are required" });
        }

        // Verify project belongs to user
        const project = await Project.findOne({
            where: { id: projectId, UserId: req.user.id }
        });

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        const task = await Task.create({
            title,
            status: status || "pending",
            dueDate,
            ProjectId: projectId,
            UserId: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// GET ALL TASKS (for logged-in user)
router.get("/", auth, async (req, res) => {
    try {
        const tasks = await Task.findAll({
            where: { UserId: req.user.id },
            include: [{
                model: Project,
                attributes: ['id', 'name']
            }],
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            count: tasks.length,
            tasks
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// GET TASKS BY PROJECT
router.get("/project/:projectId", auth, async (req, res) => {
    try {
        const tasks = await Task.findAll({
            where: {
                ProjectId: req.params.projectId,
                UserId: req.user.id
            },
            order: [['dueDate', 'ASC']]
        });

        res.json({
            success: true,
            count: tasks.length,
            tasks
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// GET SINGLE TASK
router.get("/:id", auth, async (req, res) => {
    try {
        const task = await Task.findOne({
            where: { id: req.params.id, UserId: req.user.id },
            include: [{
                model: Project,
                attributes: ['id', 'name']
            }]
        });

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.json({
            success: true,
            task
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// UPDATE TASK
router.put("/:id", auth, async (req, res) => {
    try {
        const { title, status, dueDate } = req.body;

        const task = await Task.findOne({
            where: { id: req.params.id, UserId: req.user.id }
        });

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        await task.update({ title, status, dueDate });

        res.json({
            success: true,
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// DELETE TASK
router.delete("/:id", auth, async (req, res) => {
    try {
        const task = await Task.findOne({
            where: { id: req.params.id, UserId: req.user.id }
        });

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        await task.destroy();

        res.json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

module.exports = router;