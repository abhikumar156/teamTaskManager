const router = require("express").Router();
const auth = require("../middleware/auth");
const { Project, Task } = require("../models");
const { Op } = require("sequelize");


// ======================
// DASHBOARD API
// ======================
router.get("/", auth, async (req, res) => {
    try {
        const userId = req.user.id;

        // Total Projects
        const totalProjects = await Project.count({
            where: { UserId: userId }
        });

        // Total Tasks
        const totalTasks = await Task.count({
            where: { UserId: userId }
        });

        // Pending (todo)
        const pendingTasks = await Task.count({
            where: {
                UserId: userId,
                status: "todo"
            }
        });

        // In Progress
        const inProgressTasks = await Task.count({
            where: {
                UserId: userId,
                status: "in-progress"
            }
        });

        // Completed
        const completedTasks = await Task.count({
            where: {
                UserId: userId,
                status: "done"
            }
        });

        // Overdue Tasks (IMPORTANT FOR ASSIGNMENT)
        const overdueTasks = await Task.count({
            where: {
                UserId: userId,
                dueDate: {
                    [Op.lt]: new Date()
                },
                status: {
                    [Op.ne]: "done"
                }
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
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

module.exports = router;