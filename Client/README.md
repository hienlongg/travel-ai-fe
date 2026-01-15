# VoyAIage Client 🌍✈️

A modern, responsive web application for AI-powered tourism consultation, travel planning, and sharing travel experiences.

## ✨ Features

### Core Features
- **AI Travel Chatbot** - Get personalized travel recommendations with intelligent location extraction and interactive maps
- **Travel Log** - Track and manage your visited places with notes and photos
- **Post Creation & Sharing** - Create and share travel posts with the community
- **Inspiration Feed** - Discover travel content and posts from other travelers
- **Dashboard** - Manage your own posts and travel content
- **Saved Posts** - Bookmark and organize posts you want to revisit
- **Interactive Maps** - View locations on beautiful MapLibre-powered maps
- **User Authentication** - Secure login and registration system

### User Experience
- **Responsive Design** - Beautiful UI that works seamlessly on all devices
- **Real-time Chat** - Smooth streaming responses from AI travel advisor
- **Rich Content** - Markdown support for formatted travel stories
- **Modern UI** - Clean, intuitive interface with Material-UI components

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Backend API server running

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
- **React 19** - Modern UI library with latest features
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool

### UI Framework
- **Material-UI (MUI)** - Comprehensive React component library
- **Emotion** - CSS-in-JS styling
- **Tailwind CSS v4** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### Maps & Content
- **MapLibre GL** - Interactive, customizable maps
- **React Markdown** - Render markdown content
- **Remark GFM** - GitHub Flavored Markdown support

### Routing & HTTP
- **React Router v6** - Declarative routing for React
- **Axios** - HTTP client for API requests

### Development Tools
- **ESLint** - Code linting and quality
- **TypeScript ESLint** - TypeScript-specific linting rules

## 📁 Project Structure

```
Client/
├── src/
│   ├── app/                    # Application core
│   │   ├── providers/          # Context providers (Auth, etc.)
│   │   ├── routes.tsx          # Route definitions
│   │   └── App.tsx             # Root component
│   ├── presentation/           # UI layer
│   │   ├── components/         # Reusable components
│   │   │   ├── Auth/           # Login/Register forms
│   │   │   ├── ChatbotPage/    # Chat interface components
│   │   │   ├── common/         # Shared UI components
│   │   │   ├── LandingPage/    # Landing page sections
│   │   │   └── ...
│   │   ├── pages/              # Page components
│   │   └── style/              # Global styles
│   ├── config/                 # Configuration files
│   ├── types/                  # TypeScript type definitions
│   ├── utils/                  # Utility functions & API clients
│   ├── assets/                 # Static assets
│   └── main.tsx                # Application entry point
├── public/                     # Public static files
├── index.html                  # HTML template
├── vite.config.ts              # Vite configuration
└── tsconfig.json               # TypeScript configuration
```

## 🗺️ Application Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing Page | Home page with app introduction |
| `/chat` | Chatbot Page | AI travel consultation interface |
| `/login` | Login Page | User authentication |
| `/register` | Register Page | New user registration |
| `/travellog` | Travel Log | Personal travel history |
| `/create` | Create Post | Create new travel post |
| `/inspiration` | Inspiration | Browse community posts |
| `/saved` | Saved Posts | View bookmarked posts |
| `/dashboard` | Dashboard | Manage your posts |
| `/post/:postId` | Post Detail | View individual post with map |
| `/aboutus` | About Us | Information about VoyAIage |

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the Client directory:

```env
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

**Note:** Variables must be prefixed with `VITE_` to be accessible in the browser.

### Connecting to Backend

The client communicates with a Flask backend API for:
- **Authentication:** User login, registration, logout
- **Chat:** AI-powered travel recommendations with streaming responses
- **Posts:** Create, read, update, delete travel posts
- **Travel Log:** Manage visited locations and travel history
- **Saved Posts:** Bookmark and retrieve saved content

**Default Backend URL (Development):** `http://localhost:5000`

Ensure your backend server is running before starting the development server. See the main repository for backend setup instructions.

### Google Login Setup

To enable Google Login functionality:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth client ID**
   - Application type: **Web application**
   - Add Authorized JavaScript origins: `http://localhost:5173`
   - Add Authorized redirect URIs: `http://localhost:5173/`
5. Copy the **Client ID**
6. Add it to your `.env` file as `VITE_GOOGLE_CLIENT_ID`

For production deployment, update the authorized origins and URIs with your deployed domain.

## 🎨 Styling

This project uses a hybrid styling approach:
- **Tailwind CSS v4** - Utility-first styling for rapid development
- **Material-UI** - Pre-built, accessible components
- **Emotion** - Component-level CSS-in-JS for custom styling

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktops (1024px+)
- Large screens (1440px+)

## 🧪 Development

### Code Quality

Run ESLint to check code quality:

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

The client uses session-based authentication:
- Secure cookie handling with `withCredentials`
- Automatic session persistence
- Protected routes for authenticated users
- Auth context provider for global auth state

## � Deployment

### Vercel Deployment

This project is optimized for deployment on Vercel. The `vercel.json` configuration is included.

**Steps to deploy:**

1. **Connect your repository to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project" and select your repository
   - Vercel will auto-detect it's a Vite project

2. **Configure environment variables:**
   - In Vercel dashboard, go to Settings > Environment Variables
   - Add your environment variables:
     - `VITE_API_URL` - Your backend API URL (e.g., `https://api.yourdomain.com`)
     - `VITE_GOOGLE_CLIENT_ID` - Your Google OAuth Client ID

3. **Deploy:**
   - Vercel will automatically build and deploy on every push to your main branch

### Other Hosting Options

The build output in `dist/` can also be deployed to:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

Just run `npm run build` and deploy the `dist/` folder.

## 🐛 Troubleshooting

### Build Issues

**Error: "Module not found"**
- Run `npm install` to ensure all dependencies are installed
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`, then reinstall

**Error: "vite is not defined"**
- Ensure Vite is installed: `npm install --save-dev vite`
- Check `vite.config.ts` exists in the root directory

### Development Server Issues

**Port 5173 already in use:**
```bash
# Specify a different port
npm run dev -- --port 3000
```

**Changes not reflecting:**
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Hard refresh the page (Ctrl+Shift+R or Cmd+Shift+R)
- Restart the development server

### API Connection Issues

**CORS errors:**
- Ensure backend is running and accessible
- Verify `VITE_API_URL` is correctly set in `.env`
- Check backend CORS configuration allows requests from your client URL

**401 Unauthorized:**
- Clear browser cookies and localStorage
- Log in again
- Check that backend session is still valid

### Google Login Not Working

- Verify `VITE_GOOGLE_CLIENT_ID` is correct
- Ensure authorized origin is added in Google Cloud Console
- Check browser console for specific error messages
- Ensure cookies are enabled in your browser

## 📚 Project Documentation

### Related Resources

- **Backend Repository** - Flask API server (check main repository)
- **API Documentation** - Available at `{VITE_API_URL}/docs` (if Swagger is configured)
- **Component Library** - Material-UI components used throughout the project

### Key Technologies

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [React Router Documentation](https://reactrouter.com)
- [Material-UI Components](https://mui.com/components/)
- [MapLibre GL Documentation](https://maplibre.org/maplibre-gl-js/)

## �📄 License

MIT License

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**VoyAIage** - Your AI-powered travel companion 🌍✈️
