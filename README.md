Team Task Manager (Full Stack Backend)

A RESTful backend system for managing teams, projects, and tasks with authentication, role-based access control, and dashboard analytics.
🧠 Features
🔐 Authentication
User Registration
User Login
JWT Token-based authentication
Password hashing using bcrypt
👮 Role-Based Access
Admin
Member
Middleware protection for secure routes
📁 Project Management
Create projects
View projects
Update projects
Delete projects
User-based project ownership
📌 Task Management
Create tasks
Assign tasks to projects
Update task status (todo / in-progress / done)
Track task progress
📊 Dashboard
Total projects
Total tasks
Completed tasks
Pending tasks
In-progress tasks
Overdue tasks
⚙️ Tech Stack
Node.js
Express.js
MySQL
Sequelize ORM
JWT Authentication
bcryptjs
Railway (Deployment)
🗄️ Database Structure
Entities:
User
Project
Task
Relationships:
User → Projects (1:M)
User → Tasks (1:M)
Project → Tasks (1:M)
🔗 API Routes
Auth Routes
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/users
Project Routes
POST   /api/projects
GET    /api/projects
GET    /api/projects/:id
PUT    /api/projects/:id
DELETE /api/projects/:id
Task Routes
POST   /api/tasks
GET    /api/tasks
PUT    /api/tasks/:id
Dashboard Route
GET    /api/dashboard
🔐 Authentication Header
For protected routes:
Authorization: Bearer <your_token>
📦 Installation (Local Setup)
git clone https://github.com/your-username/team-task-manager.git
cd team-task-manager
npm install
⚙️ Environment Variables
Create .env file:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=team_task_manager
JWT_SECRET=secretkey
▶️ Run Project
npm start
Server runs on:
http://localhost:3000
🧪 Testing (Postman)
Register user → /api/auth/register
Login → get JWT token
Use token in Authorization header
Test projects & tasks APIs
View dashboard stats
🚀 Deployment
Deployed using Railway
MySQL Database connected via Railway
Environment variables configured
Auto deployment from GitHub
👨‍💻 Author
Abhishek Kumar
📌 Status

✔ Backend Completed
✔ REST APIs Implemented
✔ Database Connected
✔ Role-Based Access Done
✔ Deployed on Railway
