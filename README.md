# LUVIA — AI-Driven E-Commerce Platform

LUVIA is a premium, modern e-commerce web application featuring a highly creative 3D neon aesthetic. It provides a seamless shopping experience with dynamic glassmorphism UI, 3D CSS perspective transforms, and smooth Framer Motion animations.

## Features
- **3D Neon UI**: Immersive dark theme with frosted glass panels (`backdrop-blur`), floating geometric orbs, and neon glowing typography.
- **Product Discovery**: Browse a mock catalog of luxury architectural fashion and accessories.
- **Interactive Product Cards**: Cards tilt in 3D space based on mouse position.
- **Shopping Cart**: Fully functional client-side cart management.
- **Admin Dashboard**: Manage inventory and view recent mock orders.
- **Mock API Integration**: Simulates a backend using local storage for persistence across sessions.

## Tech Stack
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS (Dark Theme + Glassmorphism)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router v7

## Running Locally

1. **Clone or download the repository**.
2. **Setup Environment Variables**:
   Duplicate the `.env.example` file and rename it to `.env`:
   ```bash
   cp .env.example .env
   ```
   Add your Gemini API key inside `.env` if you plan to use AI features.
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
5. **Open your browser** and navigate to `http://localhost:3000`.

## Admin Credentials

To access the Admin Dashboard to manage products and orders, use the following credentials on the `/auth` page:

- **Email**: `admin@luvia.com`
- **Password**: *(You can enter any password, the mock authentication will accept it)*

Enjoy exploring LUVIA!
