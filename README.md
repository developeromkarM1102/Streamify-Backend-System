# 🎵 Streamify Backend System

A scalable and production-inspired backend for a Spotify-inspired music streaming platform built using **Node.js**, **Express.js**, and **MongoDB**. The project follows a clean, modular architecture with JWT-based authentication, role-based authorization, RESTful APIs, and efficient database management.

---

## 🚀 Features

- 🔐 JWT Authentication & Authorization
- 👤 User & Artist Roles
- 🎵 Music Upload & Management
- 💿 Album Management
- 📂 RESTful API Architecture
- 🗄️ MongoDB with Mongoose
- 🛡️ Protected Routes
- ⚡ Modular Folder Structure
- 🌍 Environment Variable Configuration
- 🧹 Clean Code & Scalable Architecture

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime Environment |
| Express.js | Backend Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcrypt | Password Hashing |
| dotenv | Environment Variables |

---

## 📁 Folder Structure

```text
Backend/
│
├── src/
│   ├── Controllers/
│   ├── DB/
│   ├── middlewares/
│   ├── Models/
│   ├── Routes/
│   ├── Services/
│   └── app.js
│
├── server.js
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

---

## ⚙️ Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/spotify-clone-backend.git
```

### 2️⃣ Navigate to the Project

```bash
cd spotify-clone-backend
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 5️⃣ Run the Development Server

```bash
npm run dev
```

or

```bash
node server.js
```

---

## 📌 API Modules

### 🔑 Authentication

- User Registration
- User Login
- JWT Authentication
- Protected Routes

### 🎵 Music

- Add Music
- Update Music
- Delete Music
- Get All Music

### 💿 Albums

- Create Album
- Update Album
- Delete Album
- Fetch Albums

---

## 🔒 Authentication

The project uses **JSON Web Tokens (JWT)** for secure authentication.

Protected routes require:

```http
Authorization: Bearer <your_jwt_token>
```

---

## 📦 Environment Variables

```env
PORT=
MONGO_URI=
JWT_SECRET=
```

---

## 📜 Available Scripts

Install Dependencies

```bash
npm install
```

Run Server

```bash
npm run dev
```

Production

```bash
npm start
```

---

## 🎯 Future Improvements

- 🎧 Playlist Management
- ❤️ Like Songs
- 📜 Listening History
- 🔍 Search & Filter
- ☁️ Cloudinary Audio Upload
- 🖼️ Album Cover Upload
- 📊 Admin Dashboard
- 📈 Analytics
- 📝 API Documentation using Swagger

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create your feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to the branch

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

## 📄 License

This project is created for learning and portfolio purposes.

---

## 👨‍💻 Author

**Omkar Mutal**

- GitHub: https://github.com/developeromkarM1102
- LinkedIn: https://www.linkedin.com/in/omkar-mutal/

---

⭐ If you found this project useful, consider giving it a star!
