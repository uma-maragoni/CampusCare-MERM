# CampusCare – Campus Issue Reporting and Tracking System

## 1. Project Overview

CampusCare is a MERN stack web application that helps students report campus-related issues and track their progress. It provides an admin dashboard where administrators can view complaints, update their status, and add notes.

The goal is to make campus issue reporting and management easier, more organized, and transparent.

## 2. Features

### Student Features
- Student registration and login.
- Secure authentication using JWT and bcrypt.
- Submit complaints with title, description, category, and location.
- View and track personal complaints.
- View complaint status and admin notes.
- Track complaint status history through a timeline.

### Admin Features
- Admin login.
- View all student complaints.
- Update complaint status: Pending, In Progress, or Resolved.
- Add administrative notes.
- Track complaint status updates.

### Other Features
- MongoDB database integration using Mongoose.
- Protected backend routes.
- Input validation and error handling.
- Responsive React interface.

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Development Tools | VS Code, Git, GitHub, Code0 |

## 4. System Architecture

CampusCare follows the MERN architecture:

1. React provides the user interface for students and administrators.
2. The frontend communicates with the backend through REST APIs.
3. Express.js handles API requests and Node.js runs the backend.
4. JWT middleware protects authenticated routes.
5. MongoDB stores user accounts and complaint information.
6. Mongoose manages database models and relationships.

## 5. Project Structure

```text
CampusCare/
├── backend/
│   └── src/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── server.js
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       ├── main.jsx
│       └── styles.css
├── README.md
└── .gitignore
```

## 6. Requirements

- Node.js and npm
- MongoDB running locally or a MongoDB Atlas connection
- Visual Studio Code

## 7. Installation and Setup

### Step 1: Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CampusCare
```

Replace the repository URL with your actual GitHub repository URL.

### Step 2: Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Example configuration:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/campuscare
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=replace_with_a_strong_password
```

Use your own strong secret and admin credentials. Never upload your actual `.env` file to GitHub.

Start the backend:

```bash
npm run dev
```

### Step 3: Configure the frontend

Open a second terminal in the project folder:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, normally:

http://localhost:5173

## 8. Application Workflows

### Student Workflow
1. Register a student account.
2. Log in to CampusCare.
3. Submit a campus complaint.
4. View submitted complaints.
5. Track status changes and administrator notes.

### Admin Workflow
1. Log in using the configured admin credentials.
2. Open the Admin Dashboard.
3. View all submitted complaints.
4. Update complaint status.
5. Add notes and review complaint history.

## 9. Testing

The main application workflows were manually tested:

- Student registration and login.
- Admin login.
- Complaint submission.
- Student complaint viewing.
- Admin complaint management.
- Status changes between Pending, In Progress, and Resolved.
- Admin notes and complaint timeline.
- Logout.

Code0 also provided static code reviews and additional recommended test scenarios. Automated test execution was not performed as part of that review.

## 10. Code0 Development Experience

Code0 was used through the VS Code extension to understand, review, and improve the project during development.

### Activity 1 – Project Architecture Analysis

- **Task:** Analyze the MERN project architecture.
- **Code0 contribution:** Explained the frontend, backend, database structure, authentication, and application workflow.
- **Independent verification:** Reviewed the actual React components, API files, backend routes, middleware, and models.
- **Outcome:** Understood the project architecture and identified an issue for further verification.

### Activity 2 – Backend API and Security Review

- **Task:** Review authentication, complaint APIs, authorization, and validation.
- **Code0 contribution:** Identified potential improvements involving input validation, password security, role verification, and rate limiting.
- **Independent verification:** Checked the existing complaint status route and confirmed its missing-complaint handling.
- **Outcome:** Identified additional backend security and validation improvements.

### Activity 3 – Frontend Code Review

- **Task:** Review React components, API integration, and styling.
- **Code0 contribution:** Identified possible improvements involving loading states, error handling, API timeouts, and maintainability.
- **Independent verification:** Reviewed the findings against the existing frontend implementation.
- **Outcome:** Identified usability and maintainability improvements.

### Activity 4 – MongoDB Database Review

- **Task:** Review MongoDB models and complaint history.
- **Code0 contribution:** Identified potential improvements involving database indexes, password hashing, and database connection monitoring.
- **Independent verification:** Inspected the complaint model and corrected a duplicate history field.
- **Outcome:** Corrected the duplicate field and identified further database improvements.

### Activity 5 – Testing and Debugging Review

- **Task:** Review application workflows and prepare test scenarios.
- **Code0 contribution:** Suggested 12 test scenarios covering authentication, complaints, authorization, and error handling.
- **Independent verification:** Manually tested the main student and admin workflows and reviewed the additional scenarios.
- **Outcome:** Identified further testing opportunities.
- **Limitation:** Code0 performed static analysis and did not execute automated tests.

## 11. Future Enhancements

- Email notifications for complaint updates.
- Advanced input validation.
- API rate limiting.
- Improved audit logging.
- Production deployment and secure authentication configuration.

## 12. Security Notes

- Never commit `.env` files or real credentials.
- Use strong JWT secrets and passwords.
- Configure secure production settings before deployment.

## 13. Author

Developed as a MERN stack project for a software development assessment.
