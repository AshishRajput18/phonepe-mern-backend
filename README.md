# 📱 PhonePe MERN Clone (Backend Only)

A backend-only PhonePe Clone built using Node.js, Express.js, MongoDB, and JWT Authentication. This project simulates core digital payment functionalities such as user authentication, wallet management, peer-to-peer money transfers, utility bill payments, transaction history tracking, and API documentation with Swagger.

---

## 🚀 Features

### 🔐 Authentication & Security

* User Registration
* User Login
* JWT-based Authentication
* Password Hashing using BcryptJS
* Secure MPIN Setup & Verification
* Protected Routes using Middleware

### 💳 UPI & Wallet System

* Automatic UPI ID Generation during Registration
* Wallet Balance Management
* Add Money to Wallet
* MPIN-Protected Transactions

### 💸 Peer-to-Peer Money Transfer

* Send Money using Phone Number
* Send Money using UPI ID
* Balance Validation
* Self-transfer Prevention
* Transaction Logging

### 📑 Bill Payment System

* Mobile Recharge Simulation
* Electricity Bill Payment Simulation
* Wallet Balance Deduction
* Transaction History Tracking

### 📊 Transaction Management

* Transfer History
* Add Money History
* Bill Payment History
* Sender & Receiver Details
* Timestamp Tracking

### 📚 API Documentation

* Swagger UI Integration
* Swagger Autogen Integration
* Interactive API Testing
* Bearer Token Authorization Support

### 🧪 Testing Support

* Postman Collection Included
* Dummy Data Seeder Included

---

## 🛠 Tech Stack

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose ODM

### Authentication & Security

* JWT (JSON Web Token)
* BcryptJS

### Documentation

* Swagger UI
* Swagger Autogen

### Development Tools

* Nodemon
* Dotenv

---

## 📂 Project Structure

```text
PhonePe/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
│
├── seed.js
├── swagger.js
├── swagger-output.json
├── server.js
├── .env
├── package.json
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone <repository-url>
cd PhonePe
```

### Install Dependencies

```bash
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000

MONGODB_URI=mongodb://127.0.0.1:27017/phonepe

JWT_SECRET=your_jwt_secret_key
```

For MongoDB Atlas:

```env
PORT=3000

MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/phonepe

JWT_SECRET=your_jwt_secret_key
```

---

## 📄 Generate Swagger Documentation

```bash
node swagger.js
```

This command generates:

```text
swagger-output.json
```

---

## 🌱 Seed Dummy Data

Load test users into MongoDB:

```bash
node seed.js
```

### Seeded Users

| Name        | Email                                         | Phone      | UPI ID           | Balance |
| ----------- | --------------------------------------------- | ---------- | ---------------- | ------- |
| Amit Sharma | [amit@example.com](mailto:amit@example.com)   | 9876543210 | amit123@phonepe  | ₹5000   |
| Priya Singh | [priya@example.com](mailto:priya@example.com) | 9876543211 | priya456@phonepe | ₹3000   |
| Rahul Verma | [rahul@example.com](mailto:rahul@example.com) | 9876543212 | rahul789@phonepe | ₹1500   |
| Neha Gupta  | [neha@example.com](mailto:neha@example.com)   | 9876543213 | neha012@phonepe  | ₹8000   |

### Default Credentials

```text
Password: password123
MPIN: 1234
```

---

## ▶️ Run the Server

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

Server will run at:

```text
http://localhost:3000
```

---

## 📖 API Endpoints

### Authentication Routes

Base URL:

```text
/api/auth
```

| Method | Endpoint    | Description       |
| ------ | ----------- | ----------------- |
| POST   | /register   | Register New User |
| POST   | /login      | Login User        |
| GET    | /profile    | Get User Profile  |
| POST   | /setup-mpin | Setup MPIN        |

---

### Transaction Routes

Base URL:

```text
/api/transactions
```

| Method | Endpoint | Description             |
| ------ | -------- | ----------------------- |
| POST   | /send    | Send Money              |
| GET    | /history | Get Transaction History |

---

### Wallet Routes

Base URL:

```text
/api/wallet
```

| Method | Endpoint   | Description         |
| ------ | ---------- | ------------------- |
| POST   | /add-money | Add Money to Wallet |
| POST   | /pay-bill  | Pay Utility Bills   |

---

## 🔐 Authorization

Protected routes require a JWT token.

Header format:

```http
Authorization: Bearer <jwt_token>
```

Example:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

---

## 📑 Swagger Documentation

After running the server, open:

```text
http://localhost:3000/api-docs
```

Features:

* Interactive API Testing
* Request & Response Schemas
* JWT Authorization Support
* Complete Endpoint Documentation

---

## 🧪 Postman Testing

### Import Collection

1. Open Postman
2. Click **Import**
3. Select `postman_collection.json`
4. Run Login API
5. Copy JWT Token
6. Use token in Authorization Header

Example:

```http
Authorization: Bearer <token>
```

---

## 💸 Example Money Transfer

### Request

```json
{
  "receiverIdentifier": "9876543211",
  "amount": 1000,
  "mpin": "1234"
}
```

### Successful Response

```json
{
  "message": "Money Transfer Successful",
  "newBalance": 4000
}
```

---

## 🎯 Learning Outcomes

This project demonstrates:

* REST API Development
* JWT Authentication
* Middleware Protection
* Password & MPIN Hashing
* MongoDB Relationships
* Transaction Management
* Wallet System Design
* Swagger Documentation
* Backend Project Structure

---

## 👨‍💻 Author

**Ashish Rajput**

B.Tech Computer Science & Engineering

MERN Stack Developer
"# phonepe-mern-backend" 
