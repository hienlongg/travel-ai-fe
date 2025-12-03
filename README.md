# VoyAIage 🌍✈️

A modern tourism consultation platform connecting travelers with AI-powered advisors for personalized travel recommendations and planning.

## 📋 Overview

VoyAIage is a full-stack web application that provides intelligent tourism consultation services. The platform features a React-based frontend with a robust Flask backend, offering secure authentication, real-time chat capabilities, and personalized travel advice.

## 🏗️ Architecture

```
VoyAIage/
├── Client/          # React + TypeScript frontend
│   ├── src/        # Source code
│   └── README.md   # Client documentation
└── Server/          # Flask + MongoDB backend
    ├── models/     # Database models
    ├── routes/     # API endpoints
    ├── middlewares/ # Auth & validation
    ├── utils/      # Helper functions
    └── README.md   # Server documentation
```

## ✨ Features

### Frontend
- Modern, responsive UI with Material-UI
- Fast development with Vite
- Secure session-based authentication
- Mobile-first responsive design
- TypeScript for type safety

### Backend
- Secure password hashing (PBKDF2-SHA256)
- MongoDB for data persistence
- Session management with MongoDB
- Input validation
- CORS support for cross-origin requests
- Modular, scalable architecture

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.8+
- **MongoDB** Atlas account or local instance

### Installation

#### 1. Clone the Repository

```bash
git clone <repository-url>
cd VoyAIage
```

#### 2. Setup Backend

```bash
cd Server

# Install Python dependencies
pip install -r requirements.txt

# Configure environment variables
# Edit .env file with your MongoDB URI and secret key

# Run the server
python App.py
```

Backend will run at `http://localhost:5000`

#### 3. Setup Frontend

```bash
cd Client

# Install Node dependencies
npm install

# Start development server
npm run dev
```

Frontend will run at `http://localhost:5173`

## 📚 Documentation

- **[Client Documentation](./Client/README.md)** - Frontend setup, architecture, and development
- **[Server Documentation](./Server/README.md)** - Backend API, endpoints, and configuration

## 🛠️ Tech Stack

### Frontend
- React 18
- TypeScript
- Material-UI (MUI)
- Tailwind CSS v4
- React Router v6
- Vite

### Backend
- Flask
- MongoDB with MongoEngine
- Flask-Session
- Flask-CORS
- Werkzeug (password hashing)
- Python-dotenv

## 🔐 Authentication Flow

1. User registers with email and password
2. Password is hashed using PBKDF2-SHA256
3. User logs in and receives a session cookie
4. Session is stored in MongoDB
5. Protected routes validate session on each request

## 📡 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | Health check | No |
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | User login | No |
| GET | `/auth/me` | Get current user | Yes |
| POST | `/auth/logout` | User logout | Yes |

See [Server Documentation](./Server/README.md) for detailed API documentation.

## 🎯 Development Workflow

### Frontend Development

```bash
cd Client
npm run dev      # Start dev server
npm run build    # Build for production
npm run lint     # Run linter
```

### Backend Development

```bash
cd Server
python app.py    # Start dev server
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)

```bash
cd Client
npm run build
# Deploy the dist/ folder
```

### Backend (Heroku/Railway/Render)

```bash
cd Server
# Set environment variables in your platform
# Deploy with gunicorn
gunicorn app:app
```

## 🔒 Environment Variables

### Backend (.env)
```env
SECRET_KEY=your-secret-key
MONGODB_URI=mongodb+srv://...
ALLOWED_ORIGINS=http://localhost:5173,https://yourdomain.com
PORT=5000
DEBUG=False
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000
```

## 🧪 Testing

### Backend
```bash
cd Server
# Test endpoints with curl or Postman
curl http://localhost:5000/
```

### Frontend
```bash
cd Client
npm run lint
```

## 📊 Project Status

- ✅ User authentication system
- ✅ Secure session management
- ✅ RESTful API architecture
- ✅ Responsive frontend UI
- 🚧 Chat functionality (in progress)
- 🚧 AI integration (planned)

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - see LICENSE file for details

## 👥 Authors

VoyAIage Development Team

## 🙏 Acknowledgments

- Material-UI for the component library
- Flask community for excellent documentation
- MongoDB for reliable data storage

---

**For detailed setup instructions, see the README files in the Client and Server directories.**
