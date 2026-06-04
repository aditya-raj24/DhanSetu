# DhanSetu 💸

DhanSetu is a premium, modern digital ledger and money transfer web application. It features a robust multi-account system, secure ledger-based transaction tracking, automatic email notifications, and a sleek, dynamic React dashboard.

---

## Features

- **Multi-Account Dashboard**: Create and manage multiple digital bank accounts instantly.
- **Independent Transaction History**: Filter and view transaction logs for each account individually.
- **Secure Ledger Transactions**: Double-entry ledger architecture for transactions (Debit & Credit matching, atomic operations, and idempotency protection).
- **Email Notifications**: Transaction alert emails sent via Gmail SMTP or OAuth2.
- **Modern UI**: Built with React, Tailwind CSS, and custom glassmorphic styling.
- **Security**: JWT-based user authentication, secure cookie session storage, and password visibility toggles.

---

## Tech Stack

### Backend
- **Node.js** & **Express**
- **MongoDB** with **Mongoose** (for schema modeling and transaction sessions)
- **Nodemailer** (supporting both App Passwords and OAuth2)
- **JWT** (JSON Web Tokens) for authentication

### Frontend
- **React 19** with **Vite**
- **Tailwind CSS** (for styling)
- **Lucide React** (for modern UI icons)
- **Axios** (for API communication)

---

## Environment Setup (`.env`)

To run the backend, create a file named `.env` in the `Backend/` directory and configure the following variables:

```env
# MongoDB Connection String (Atlas or Local Instance)
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.omhlmx9.mongodb.net/backend-ledger

# Secret key for JWT signing and token verification
JWT_SECRET=your_jwt_secret_key_here

# The sender Gmail address
EMAIL_USER=example@gmail.com

# --- OPTION A: Gmail App Password Auth (Recommended & Easiest) ---
# Generate a 16-character app password in your Google Account Security settings
EMAIL_PASS=your_16_character_app_password

# --- OPTION B: Gmail OAuth2 Auth (Alternative fallback) ---
# (Only used if EMAIL_PASS is not defined in this file)
CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
CLIENT_SECRET=your_google_oauth_client_secret
REFRESH_TOKEN=your_google_oauth_refresh_token
```

---

## Installation & Running Locally

### 1. Clone the repository
```bash
git clone https://github.com/aditya-raj24/DhanSetu.git
cd DhanSetu
```

### 2. Set Up the Backend
```bash
cd Backend
npm install
```
*Create your `.env` file as specified in the environment setup section above.*

Start the dev server:
```bash
npm run dev
```

### 3. Set Up the Frontend
```bash
cd ../Frontend
npm install
npm run dev
```
The frontend application will be running at `http://localhost:5173`.
