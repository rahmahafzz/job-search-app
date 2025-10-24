# Job Search App

The **Job Search App** is a Node.js-based backend system designed to connect job seekers and companies through a structured job application process.  
It provides RESTful APIs for managing **users, companies, and job postings**, along with authentication, email verification, and secure file uploads.

---

## Overview

The project serves as a backend platform for job recruitment and application management.  
It allows users to register, verify their accounts, apply for jobs, and manage profiles, while companies can post and manage job listings.  
The system supports authentication, role-based authorization, and email-based verification.

---

## Core Features

| Module | Description |
|---------|--------------|
| **Authentication** | Secure JWT-based registration, login, and email verification using Nodemailer. |
| **User Management** | CRUD operations for users, profile management, and job application history. |
| **Company Management** | Company registration, authentication, and management of posted jobs. |
| **Job Management** | CRUD operations for jobs, job filtering by category or requirements. |
| **Applications** | Apply to jobs, track status, and export data to Excel. |
| **Email Notifications** | Gmail SMTP integration for verification and password recovery. |
| **Cloud Storage** | Cloudinary integration for profile and company logo uploads. |

---

## Tech Stack

### Backend
- Node.js  
- Express.js  
- MongoDB + Mongoose  
- Joi (validation)  
- JWT (authentication)  
- BcryptJS (password hashing)  
- Multer (file upload)  
- Cloudinary (file storage)  
- Nodemailer (email verification)  
- ExcelJS (data export)

### Architecture
- MVC structure (Model–View–Controller)
- Modularized routing and middleware layers
- Environment-based configuration using dotenv

---

## Project Structure

job-search-app/

│
├── src/------------
│ ├── modules/
│ │ ├── user/
│ │ ├── company/
│ │ └── job/
│ ├── middleware/
│ │ ├── authentication.middleware.js
│ │ └── authorization.middleware.js
│ ├── utils/
│ │ ├── asyncHandler.js
│ │ ├── sendEmail.js
│ │ └── cloudinary.js
│ ├── database/
│ │ └── connection.js
│ └── index.js
│----------
├── .env
├── .gitignore
├── package.json
└── README.md 
---

## Authentication Flow

1. **Registration**
   - User or company registers with email and password.
   - Verification email sent via Nodemailer (Gmail SMTP).

2. **Email Verification**
   - Link includes a signed JWT token for validation.

3. **Login**
   - Generates JWT token signed with a secret key.
   - Token is sent in the Authorization header (`Bearer token`).

4. **Protected Routes**
   - Token is verified via `authentication.middleware.js`.
   - Authorization handled by role-based middleware.

---

## Environment Configuration

Create a `.env` file in the root directory with the following variables:

CONNECTION_URL = mongodb://127.0.0.1:27017/exam
PORT = 3000
SALT_ROUND = 8
TOKEN_SECRET = rahma
PASS = your_app_password_here
EMAIL = your_email_here@gmail.com

BEARER_KEY = rahma__
FOLDER_CLOUD_NAME = Exam
CLOUD_NAME = your_cloudinary_name
API_KEY = your_api_key
API_SECRET = your_api_secret

---

## Getting Started

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/rahmahafzz/job-search-app.git
cd job-search-app
2️⃣ Install Dependencies
npm install
3️⃣ Run the Server
npm run dev
Server will run on:
http://localhost:3000

Example Endpoints

| Method | Endpoint              | Description                     |
| ------ | --------------------- | ------------------------------- |
| POST   | `/api/auth/register`  | Register a new user or company  |
| POST   | `/api/auth/login`     | Authenticate user/company       |
| GET    | `/api/jobs`           | Get all job listings            |
| POST   | `/api/jobs`           | Create a new job (company only) |
| POST   | `/api/jobs/:id/apply` | Apply to a specific job         |
| GET    | `/api/users/profile`  | Get user profile                |
| PUT    | `/api/users/profile`  | Update user profile             |

=>>>> API Testing

You can test all endpoints using the included Postman collection:

- [exam.postman_collection.json](./postman/exam.postman_collection.json)

To use:
1. Import the collection into Postman.
2. (Optional) Import the environment file.
3. Set `{{base_url}}` to your local or deployed server (e.g. `http://localhost:3000`).
4. Send requests directly to explore all API endpoints.

Future Enhancements

Admin dashboard for managing users and companies

Advanced job filtering and search

Integration with external job APIs

Application analytics and reporting

Deployment to Render or Railway

Contributors
| Name            | Role                               |
| --------------- | ---------------------------------- |
| **Rahma Hafez** | Backend Developer & Project Author |

License

This project is licensed under the ISC License.

Contact

Email: rahmahafez861@gmail.com

GitHub: rahmahafzz
