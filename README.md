# Library Management System

A modern, production-ready full-stack Library Management System built with Next.js App Router, React, Tailwind CSS, MongoDB, and JWT authentication.

## Features

*   **Authentication:** JWT-based login, registration, and protected routes.
*   **Roles:** Role-based authorization with two roles: \`librarian\` and \`user\`.
*   **Librarian Dashboard:** Manage books (Add, Edit, Delete, Search), view overall statistics, and approve borrow requests.
*   **User Dashboard:** Browse books, request to borrow, view borrowed books, and track borrow history.
*   **Modern UI:** Responsive, clean, and beginner-friendly design using Tailwind CSS.

## Tech Stack

*   **Frontend:** Next.js, React, Tailwind CSS, Axios, React Hot Toast
*   **Backend:** Next.js Route Handlers (API), MongoDB Atlas, Mongoose, JWT, bcryptjs

## Getting Started

### Prerequisites

*   Node.js installed on your machine
*   MongoDB Atlas account and cluster

### Installation

1.  Clone the repository and navigate into the project directory.
2.  Install the dependencies:

    \`\`\`bash
    npm install
    \`\`\`

3.  Create a \`.env.local\` file in the root directory based on the \`.env.example\` file and add your MongoDB URI and a JWT secret.

    \`\`\`env
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_super_secret_key
    NEXT_PUBLIC_API_URL=http://localhost:3000/api
    \`\`\`

4.  Start the development server:

    \`\`\`bash
    npm run dev
    \`\`\`

5.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Sample Credentials

You can create an account via the Register page, but you'll need to manually set one user's role to \`librarian\` directly in MongoDB to access the Librarian features, or select it during registration if you are testing locally. 
(By default, the registration page has a dropdown to select the role for testing purposes).

## Vercel Deployment

This project is fully optimized for deployment on Vercel.

1.  Push your code to a GitHub repository.
2.  Go to Vercel and create a new project.
3.  Import your GitHub repository.
4.  In the Environment Variables section, add:
    *   \`MONGO_URI\`
    *   \`JWT_SECRET\`
5.  Click Deploy!
