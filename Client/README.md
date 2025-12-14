# VoyAIage Client 🌍✈️

A modern, responsive web application for tourism consultation and travel planning, built with React, TypeScript, and Material-UI.

## ✨ Features

- **Interactive Tourism Consultation** - Get personalized travel recommendations
- **Real-time Chat Interface** - Seamless communication with AI-powered travel advisors
- **Responsive Design** - Beautiful UI that works on all devices
- **Modern Tech Stack** - Built with the latest web technologies

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Backend server running (see `../Server/README.md`)

### Installation

```bash
# Navigate to client directory
cd Client

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality checks |

## 🛠️ Tech Stack

### Core
- **React 18** - Modern UI library with hooks
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool

### UI Framework
- **Material-UI (MUI)** - Comprehensive React component library
- **Emotion** - CSS-in-JS styling
- **Tailwind CSS v4** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### Routing
- **React Router v6** - Declarative routing for React

### Development Tools
- **ESLint** - Code linting and quality
- **TypeScript ESLint** - TypeScript-specific linting rules

## 📁 Project Structure

```
Client/
├── src/
│   ├── assets/          # Static assets (images, fonts, etc.)
│   ├── components/      # Reusable UI components
│   ├── pages/          # Page components
│   ├── hooks/          # Custom React hooks
│   ├── utils/          # Utility functions
│   ├── types/          # TypeScript type definitions
│   ├── App.tsx         # Root application component
│   └── main.tsx        # Application entry point
├── public/             # Public static files
├── index.html          # HTML template
├── vite.config.ts      # Vite configuration
└── tsconfig.json       # TypeScript configuration
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the Client directory:

```env
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

### Google Login Setup

To enable Google Login functionality:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** > **Credentials**
4. Create **OAuth client ID** (Application type: Web application)
5. Add Authorized JavaScript origins: `http://localhost:5173`
6. Copy the **Client ID** and add it to your `.env` file

### Connecting to Backend

The client communicates with the backend API for authentication and data. Ensure the backend server is running before starting the client.

**Backend API URL:** `http://localhost:5000` (development)

## 🎨 Styling

This project uses a combination of:
- **Tailwind CSS** for utility-first styling
- **Material-UI** for pre-built components
- **Emotion** for component-level styling

## 📱 Responsive Design (later)

The application is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Large screens (1440px+)

## 🧪 Development

### Code Quality

We use ESLint with TypeScript support to maintain code quality:

```bash
npm run lint
```

### Type Checking

TypeScript is configured for strict type checking:

```bash
npx tsc --noEmit
```

## 🏗️ Building for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build
npm run preview
```

The production build will be output to the `dist/` directory.

## 🔐 Authentication

The client integrates with the backend authentication system:
- Session-based authentication
- Secure cookie handling
- Automatic session persistence

## 📄 License

MIT License

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Note:** This is the frontend client for VoyAIage. For backend setup, see [`../Server/README.md`](../Server/README.md).
