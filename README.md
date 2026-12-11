# CivicFoodRescue

CivicFoodRescue is a full-stack food rescue platform designed to connect food donors, recipient organizations, and volunteers to help reduce food waste and improve access to surplus food.

The platform allows donors to list surplus food, recipient organizations to claim available donations, and volunteers to coordinate pickups. It also includes an AI-powered assistant called **GreenLink** to help users navigate the platform and learn about food rescue.

## Application Preview
<img width="1525" height="682" alt="civicfooddonor" src="https://github.com/user-attachments/assets/122493d7-c65d-416f-886e-2accd107d2c2" />


## Features

### User Roles

- **Donors:** Create, manage, edit, and delete food donations.
- **Recipients:** Browse available donations, accept donations, and confirm receipt.
- **Volunteers:** View pickup opportunities, accept assignments, and update pickup status.
- **Administrators:** View platform statistics, manage users, and control account status.

### Donation Management

- Create and manage food donation listings.
- Track donation availability and status.
- Support recipient acceptance and volunteer pickup assignments.
- Confirm completed deliveries.
- Record food-related information such as ingredients, allergens, storage requirements, and expiry details.

### GreenLink AI Assistant

GreenLink is an integrated AI assistant powered by **Ollama and Gemma 3 (4B)**.

- Answers general food rescue and platform-related questions.
- Supports conversational follow-up questions.
- Uses locally hosted AI inference through the backend.
- Displays formatted responses using Markdown.

GreenLink currently provides informational assistance and does not independently verify food safety or perform platform transactions.

## Technology Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router

**Backend**
- Node.js
- Express
- REST APIs
- JWT Authentication
- bcrypt

**Database**
- PostgreSQL
- Prisma ORM

**AI Integration**
- Ollama
- Gemma 3 (4B)
- React Markdown

**Development Tools**
- Git and GitHub
- ESLint
- Visual Studio Code

## Application Architecture

React frontend communicates with the Express backend through REST APIs.

The backend handles authentication, authorization, donation workflows, and database operations using Prisma and PostgreSQL.

GreenLink sends chat requests to the backend, which communicates with the locally running Ollama service to generate AI responses.

## Getting Started

### Prerequisites

Install the following before running the application:

- Node.js
- npm
- PostgreSQL
- Ollama

For the AI assistant, download the Gemma 3 model:

```bash
ollama pull gemma3:4b
```

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CivicFoodRescue
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using the following placeholders:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secure_secret"
PORT=5000
```

Configure the database connection and environment variables for your local PostgreSQL installation.

### 4. Set Up the Database

Run the Prisma migrations:

```bash
npx prisma migrate deploy
```

Generate the Prisma client using the project's configured Prisma setup:

```bash
npx prisma generate
```

### 5. Start the Backend

From the `server` directory:

```bash
npm run dev
```

### 6. Start the AI Service

Make sure Ollama is running and the Gemma 3 model is available locally.

### 7. Start the Frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Security Notes

- Environment variables and secrets should never be committed to GitHub.
- Authentication uses JWT and password hashing.
- Protected routes require authentication and role-based access.
- GreenLink communicates with the locally hosted Ollama service through the backend.

## Future Improvements

- Donation location and map integration.
- Notifications and pickup reminders.
- Enhanced reporting and analytics.
- Food rescue impact tracking.
- AI-assisted donation descriptions and guidance.
- Deployment to a cloud hosting environment.

## Project Status

CivicFoodRescue is a working full-stack portfolio project with role-based dashboards, donation management, volunteer coordination, and a locally integrated AI assistant.
