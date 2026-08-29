# Campusly

## Campus Event Management System

Campusly is a beginner-to-intermediate MERN Stack project for managing college events. Students can discover events, register for them, and manage their passes. Admins can publish events, edit or remove them, view registered students, and inspect basic statistics.

The project is intentionally small enough for a BCA fresher to understand and explain in an interview, while still demonstrating authentication, authorization, relationships, CRUD APIs, validation, search, and aggregation.

## Features

### Students

- Create an account and sign in with JWT authentication
- Search events by title, category, or venue
- View event details, schedule, venue, and capacity
- Register for an event once
- View and cancel personal registrations

### Admins

- Create, update, and delete events
- View registered students for an event
- View total event and registration counts
- View event counts grouped by category

## Technology

- **Frontend:** React, React Router, Bootstrap, Lucide React, Vite
- **Backend:** Node.js, Express.js, REST APIs
- **Database:** MongoDB with Mongoose
- **Security:** JWT tokens, bcrypt password hashing, role-based middleware
- **Development:** Git and GitHub

## Project Structure

```text
campus-event-management/
├── client/
│   └── src/
│       ├── components/       Shared UI such as the navigation bar
│       ├── context/          Client-side authentication state
│       ├── pages/            Home, auth, event, registration, and admin screens
│       ├── services/api.js   Fetch wrapper and API functions
│       └── styles.css        Application styling and responsive layout
├── server/
│   ├── .env.example          Environment variable template
│   └── src/
│       ├── config/            MongoDB connection
│       ├── controllers/       Request and business logic
│       ├── middleware/        JWT protection and role authorization
│       ├── models/             Mongoose schemas
│       ├── routes/             REST endpoint definitions
│       └── server.js           Express application entry point
├── package.json               Root development scripts
└── README.md
```

## Prerequisites

- Node.js 18 or later
- npm
- MongoDB running locally, or a MongoDB Atlas connection string

## Installation

1. Install root dependencies:

	```bash
	npm install
	```

2. Install the server and client dependencies:

	```bash
	npm run install-all
	```

3. Create the server environment file:

	**Windows PowerShell:**

	```powershell
	Copy-Item server\.env.example server\.env
	```

	**macOS/Linux:**

	```bash
	cp server/.env.example server/.env
	```

4. Update `server/.env`:

	```env
	PORT=5000
	MONGO_URI=mongodb://127.0.0.1:27017/campus_events
	JWT_SECRET=use-a-long-random-secret-here
	```

5. Start both applications:

	```bash
	npm run dev
	```

The React client runs at `http://localhost:5173` and the API runs at `http://localhost:5000`.

To run them separately:

```bash
npm run dev --prefix server
npm run dev --prefix client
```

To create a production client build:

```bash
npm run build --prefix client
```

## Authentication and Roles

Signup lets the user choose `student` or `admin`. Login returns a JWT containing the user id, name, and role. The frontend stores the token and sends it as:

```http
Authorization: Bearer <token>
```

For a real deployment, public admin signup should be disabled and an existing administrator or protected seed script should assign admin roles. The role selector is included here to make the role-based authorization flow easy to demonstrate locally.

## REST API

Base URL: `http://localhost:5000/api`

Protected endpoints require a valid Bearer token. Admin and student access is shown in the table.

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/health` | Public | Check API status |
| `POST` | `/auth/register` | Public | Create a student account |
| `POST` | `/auth/login` | Public | Authenticate and receive a JWT |
| `GET` | `/events` | Public | List events; accepts `search` and `category` |
| `GET` | `/events/:id` | Public | Get one event |
| `POST` | `/events` | Admin | Create an event |
| `PUT` | `/events/:id` | Admin | Update an event |
| `DELETE` | `/events/:id` | Admin | Delete an event and its registrations |
| `GET` | `/events/stats` | Admin | Get totals and category aggregation |
| `POST` | `/registrations/:eventId` | Student | Register for an event |
| `GET` | `/registrations/mine` | Student | List the logged-in student's registrations |
| `DELETE` | `/registrations/:id` | Student | Cancel a registration |
| `GET` | `/registrations/event/:eventId` | Admin | List students registered for an event |

### Example Requests

Register a student:

```json
POST /api/auth/register
Content-Type: application/json

{
  "name": "Asha Kumar",
  "email": "asha@example.com",
  "password": "secret123"
}
```

Create an event as an admin:

```json
POST /api/events
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "title": "Frontend Fundamentals",
  "description": "A practical introduction to building web interfaces.",
  "category": "Workshop",
  "venue": "Innovation Lab",
  "date": "2026-09-15T10:00:00.000Z",
  "capacity": 60
}
```

## MongoDB Collections

### Users

Stores `name`, unique `email`, hashed `password`, and `role` (`student` or `admin`). Passwords are never stored in plain text.

### Events

Stores the event title, description, category, venue, date, capacity, optional image, and a `createdBy` reference to `Users`.

### Registrations

Connects a `student` reference to an `event` reference and stores `status` (`registered` or `cancelled`) permanently. A compound unique index on `{ student, event }` prevents duplicate registrations, including after cancellation. Deleting an event also removes its registrations.

The event list uses MongoDB aggregation to count registrations per event. The admin statistics endpoint aggregates event counts by category.

## Error Handling and Validation

- Required event and account fields are validated by the API and Mongoose.
- Passwords must contain at least six characters.
- Duplicate emails and registrations return a conflict response.
- Full events cannot accept new registrations.
- Missing or invalid JWTs return `401`.
- Users without the required role return `403`.
- Missing resources return `404`.
- Unexpected errors are returned as JSON with an appropriate status code.

## Useful Interview Talking Points

- **Why references?** Users and events are independent entities, while registrations represent their many-to-many relationship.
- **Why JWT?** The API remains stateless; each request carries the signed identity and role needed for authorization.
- **How are duplicates prevented?** The database compound index is the final guarantee, with a friendly API error for duplicate requests.
- **Why aggregate?** Counts are calculated from registration data rather than stored as potentially stale values on an event.
- **What would come next?** Add image uploads, pagination, email reminders, automated tests, admin role-management UI, and stronger rate limiting.

## License

This project is intended as an educational portfolio project.