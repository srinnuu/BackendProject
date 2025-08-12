# Node.js API Project

A RESTful API built with Node.js, Express, and MongoDB for managing users, clients, companies, and their relationships.

## Features

- User management (CRUD operations)
- Client management with company associations
- Company management with related companies
- Client-User relationship management
- JWT-based authentication
- Input validation middleware
- MongoDB integration with Mongoose

## Technologies Used

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Cookie Parser
- Dotenv for environment variables

## Getting Started

### Prerequisites

- Node.js
- MongoDB
- npm

### Installation

1. Clone the repository
2. Install dependencies:
```sh
npm install
```
3. Create a `.env` file in the root directory with:
```
PORT=3000
```

### Running the Application

Development mode with hot reload:
```sh
npm run dev
```

Production mode:
```sh
npm start
```

## API Endpoints

### Users
- GET `/api/user` - Get all users
- POST `/api/user` - Create new user
- GET `/api/user/:id` - Get user by ID
- PUT `/api/user/:id` - Update user
- DELETE `/api/user/:id` - Delete user

### Clients
- GET `/api/client` - Get all clients
- POST `/api/client` - Create new client
- GET `/api/client/:id` - Get client by ID
- PUT `/api/client/:id` - Update client
- DELETE `/api/client/:id` - Delete client

### Companies
- GET `/api/company` - Get all companies
- POST `/api/company` - Create new company
- GET `/api/company/:id` - Get company by ID
- PUT `/api/company/:id` - Update company
- DELETE `/api/company/:id` - Delete company

### Client Users
- GET `/api/clientuser` - Get all client users
- POST `/api/clientuser` - Create new client user
- GET `/api/clientuser/:id` - Get client user by ID
- PUT `/api/clientuser/:id` - Update client user
- DELETE `/api/clientuser/:id` - Delete client user

## Authentication

The API uses JWT for authentication:
- GET `/sign` - Generate JWT token
- GET `/verify` - Verify JWT token

## Data Models

### User
- name (String, required)
- email (String, required, unique)
- password (String, required, min length: 8)
- confirmPassword (String, required)
- createdAt (Date)

### Client
- name (String, required)
- email (String, required)
- phone (String, required, 10 digits)
- user (ObjectId, reference to User)
- company (ObjectId, reference to Company)

### Company
- name (String, required)
- relatedCompany (ObjectId, reference to Company)
- user (ObjectId, reference to User)

### ClientUser
- client (ObjectId, reference to Client)
- user (ObjectId, reference to User)
- createdAt (Date)
- updatedAt (Date)
- deletedAt (Date)
- active (Boolean)

## Error Handling

The API includes comprehensive error handling and input validation:
- Empty request body validation
- MongoDB error handling
- 404 route not found handling
- Data validation through Mongoose schemas