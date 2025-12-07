# TurfZone Frontend

## Overview
TurfZone is a modern, responsive web application for booking sports turfs. This frontend interface, built with React and Vite, offers users a seamless experience to browse available turfs, check real-time availability, and manage their bookings. It features a clean, professional design utilizing local CSS/Tailwind (as configured) and integrates securely with the TurfZone backend.

## Features
- **User Authentication**: Secure Login and Registration, including Google Sign-In support.
- **Turf Browser**: Browse available turfs with details and images.
- **Booking System**: Interactive slot selection and booking management.
- **User Dashboard**: specific "My Bookings" section to view and manage past/upcoming bookings.
- **Responsive Design**: Optimized for desktops, tablets, and mobile devices.

## Tech Stack
- **Framework**: [React](https://react.dev/) (v18+)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/) / TypeScript-ready
- **Styling**: JavaScript/CSS modules or Tailwind CSS (depending on setup)
- **Routing**: [React Router](https://reactrouter.com/)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Auth**: [React OAuth Google](https://www.npmjs.com/package/@react-oauth/google)

## Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1.  **Clone the Repository**
    ```bash
    git clone <repository_url>
    cd Turfzone/Frontend
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

## Configuration
Create a `.env` file in the root `Frontend` directory (or modify `.env.example`) with the required environment variables:

```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id
# Add any other API base URLs if dynamic
# VITE_API_URL=http://localhost:5000/api 
```

## Running Locally

To start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

## Building for Production

To build the application for production deployment:
```bash
npm run build
```
The build artifacts will be stored in the `dist/` directory.

To preview the production build locally:
```bash
npm run preview
```

## Project Structure
- **src/components**: Reusable UI components (Navbar, Footer, etc.).
- **src/pages**: Main application pages (Home, Login, BookingPage, etc.).
- **src/assets**: Static assets like images and global styles.
- **src/App.tsx**: Main application component and routing setup.
