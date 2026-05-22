# Task 1 - REST API using Node.js and Express.js

## Project Description

This project is a simple REST API built using Node.js and Express.js.  
It performs basic CRUD (Create, Read, Update, Delete) operations for managing user data.

The API was developed as part of Task 1 backend development assignment.

---

# Technologies Used

- Node.js
- Express.js
- Nodemon

---

# Features

- Create a user
- Get all users
- Get a single user
- Update user details
- Delete a user
- RESTful API structure
- JSON request and response handling

---

# Project Structure

task-1-api/
│
├── routes/
│   └── userRoutes.js
│
├── controllers/
│   └── userController.js
│
├── server.js
├── package.json
├── package-lock.json

---

# Installation

## Clone Repository

git clone YOUR_GITHUB_REPOSITORY_LINK

## Navigate to Project Folder

cd task-1-api

## Install Dependencies

npm install

---

# Run the Project

## Development Mode

npm run dev

## Production Mode

npm start

---

# Server

The server runs on:

http://localhost:5000

---

# API Endpoints

## Get All Users

Method: GET

/api/users

---

## Get Single User

Method: GET

/api/users/:id

---

## Create User

Method: POST

/api/users

### Request Body

{
  "name": "John",
  "email": "john@gmail.com"
}

---

## Update User

Method: PUT

/api/users/:id

### Request Body

{
  "name": "Updated John"
}

---

## Delete User

Method: DELETE

/api/users/:id

---

# Testing Tools

You can test the API using:

- Postman
- Thunder Client (VS Code Extension)

---

# Scripts

## Start Server

npm start

## Run with Nodemon

npm run dev

---

# Author

Shravan
