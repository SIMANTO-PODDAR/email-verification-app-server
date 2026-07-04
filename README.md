<div align="center">

# 📧 Email Verification App — Server

**A lightweight Node.js + Express backend that handles email notification delivery for the Email Verification App.**

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Nodemailer](https://img.shields.io/badge/Nodemailer-9.x-22B573?style=for-the-badge&logo=gmail&logoColor=white)](https://nodemailer.com/)
[![dotenv](https://img.shields.io/badge/dotenv-17.x-ECD53F?style=for-the-badge&logo=dotenv&logoColor=black)](https://github.com/motdotla/dotenv)

</div>

> 🔗 **Frontend Repository:** [Email-Verification-App](https://github.com/SIMANTO-PODDAR/Email-Verification-App)

---

## 🌟 Overview

The **Email Verification App Server** is the dedicated backend microservice for the [Email Verification App](https://github.com/SIMANTO-PODDAR/Email-Verification-App) — an authentication system built with Next.js.

This server is responsible for **sending transactional notification emails** to users whenever they perform authentication actions (Sign Up or Log In). It acts as a standalone email delivery service, receiving requests from the Next.js frontend and dispatching emails through **Gmail via Nodemailer**.

**Key responsibilities:**

- 📬 Send a **Welcome email** when a user signs up
- 🔔 Send a **Login alert** when a user logs into their account
- 🛡️ Decoupled from the main app — runs independently on its own port

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | ≥ 18.x | JavaScript runtime |
| **Express** | ^5.2.1 | HTTP server & routing framework |
| **Nodemailer** | ^9.0.3 | Email transport via Gmail SMTP |
| **dotenv** | ^17.4.2 | Environment variable management |
| **cors** | ^2.8.6 | Cross-Origin Resource Sharing middleware |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x
- A **Gmail account** with an [App Password](https://myaccount.google.com/apppasswords) enabled (2FA required)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/SIMANTO-PODDAR/email-verification-app-server.git

# 2. Navigate to the project directory
cd email-verification-app-server

# 3. Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the root directory based on `.env.example`:

```env
PORT=5000

# Gmail credentials for Nodemailer
EMAIL_ID="your_gmail@gmail.com"
APP_PASSWORD="xxxx xxxx xxxx xxxx"
```

> ⚠️ **Warning:** Never commit your `.env` file. Use `.env.example` as a reference only.

#### How to get each key

| Key | How to get it |
|---|---|
| `EMAIL_ID` | Your Gmail address |
| `APP_PASSWORD` | [Google Account](https://myaccount.google.com/) → Security → App Passwords |

### Run the Server

```bash
node index.js
```

The server will start at **`http://localhost:5000`** (or the port defined in `.env`).

---

## 📡 API

### `POST /verify-email`

Sends a notification email to the user based on the authentication event type.

**Request Body:**

```json
{
  "Name": "Simanto Poddar",
  "Email": "user@example.com",
  "EmailFor": "SignUp"
}
```

| Field | Type | Required | Description |
|---|---|---|---|
| `Name` | `string` | ✅ SignUp only | The user's display name |
| `Email` | `string` | ✅ | The recipient's email address |
| `EmailFor` | `string` | ✅ | `"SignUp"` or `"LogIn"` |

**Behavior by `EmailFor` value:**

| Value | Subject | Email Content |
|---|---|---|
| `"SignUp"` | `Signup Verification Email` | Welcome message with the user's name |
| `"LogIn"` | `Login Attempt Notification` | Login alert notification |

**Example — Sign Up request:**

```bash
curl -X POST http://localhost:5000/verify-email \
  -H "Content-Type: application/json" \
  -d '{"Name": "Simanto", "Email": "user@example.com", "EmailFor": "SignUp"}'
```

**Example — Log In request:**

```bash
curl -X POST http://localhost:5000/verify-email \
  -H "Content-Type: application/json" \
  -d '{"Email": "user@example.com", "EmailFor": "LogIn"}'
```

---

## 👤 Author

**Simanto Poddar**

- GitHub: [@SIMANTO-PODDAR](https://github.com/SIMANTO-PODDAR)

---

<div align="center">

Made with ❤️ using **Node.js** & **Nodemailer**

⭐ Star this repo if you found it helpful!

</div>
