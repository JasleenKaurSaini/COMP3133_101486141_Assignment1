# COMP3133 Assignment 1 – Employee Management System (GraphQL + MongoDB)

**Student:** Jasleen Kaur Saini  
**Student ID:** 101486141  
**Repository:** COMP3133_101486141_Assignment1  

## What I built
I created a backend Employee Management System using **Node.js (Express)** and **Apollo GraphQL** connected to **MongoDB Atlas**.  
The system supports **user authentication (signup/login)** and full **employee management (CRUD + search)**.  
Employee photos are uploaded and stored using **Cloudinary**.

## Main work completed
- Set up the Node.js project and installed required dependencies.
- Connected the application to **MongoDB Atlas** database: `comp3133_101486141_Assignment1`.
- Implemented **GraphQL schema (typeDefs)** and **resolvers** for all required queries and mutations.
- Created **Mongoose models** for:
  - `User` (username, email, encrypted password, timestamps)
  - `Employee` (employee details + employee_photo + timestamps)
- Added validations such as required fields and unique email.
- Implemented password encryption using **bcrypt**.
- Configured **Cloudinary** to upload employee photos (base64 image input).
- Tested all GraphQL APIs using **Postman**, captured screenshots of responses, and exported the Postman collection.

## Implemented GraphQL APIs

### User
- **Signup (Mutation)**: creates user with encrypted password
- **Login (Query)**: logs in with username/email + password and returns token and user info

### Employee
- **Add Employee (Mutation)**: adds employee and uploads photo to Cloudinary
- **Get All Employees (Query)**: returns all employees
- **Search Employee by eid (Query)**: finds employee by MongoDB `_id`
- **Update Employee by eid (Mutation)**: updates employee fields by `_id`
- **Delete Employee by eid (Mutation)**: deletes employee by `_id`
- **Search by Department/Designation (Query)**: filters employees by department or designation