const router = require("express").Router();
const auth = require("../middleware/auth");
const { Project, Task } = require("../models");
const { Op } = require("sequelize");

router.get("/", auth, async (req, res) => {
    try {
        const userId = req.user.id;

        const totalProjects = await Project.count({
            where: { UserId: userId }
        });

        const totalTasks = await Task.count({
            where: { UserId: userId }
        });

        const pendingTasks = await Task.count({
            where: { UserId: userId, status: "pending" }
        });

        const inProgressTasks = await Task.count({
            where: { UserId: userId, status: "in-progress" }
        });

        const completedTasks = await Task.count({
            where: { UserId: userId, status: "done" }
        });

        const overdueTasks = await Task.count({
            where: {
                UserId: userId,
                dueDate: { [Op.lt]: new Date() },
                status: { [Op.ne]: "done" }
            }
        });

        res.json({
            success: true,
            dashboard: {
                totalProjects,
                totalTasks,
                pendingTasks,
                inProgressTasks,
                completedTasks,
                overdueTasks
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router; // ← IMPORTANT: Must have this