# Internship Project - Task-1

A modern React web application built with TypeScript, featuring authentication, dashboard management, and a beautiful UI powered by Tailwind CSS and Shadcn UI components.

## Features

- **User Authentication**: Login and Signup functionality with protected routes
- **Dashboard**: Comprehensive dashboard with user management and settings
- **Theme Support**: Dark/Light theme switching capability
- **Responsive Design**: Fully responsive UI that works on all devices
- **Modern UI Components**: Built with Shadcn UI components for a polished look
- **TypeScript**: Full type safety throughout the application
- **Fast Development**: Powered by Vite for lightning-fast development experience

## Tech Stack

- **Frontend Framework**: React
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI (Radix UI primitives)
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **State Management**: React Context API

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher recommended)
- **npm** (comes with Node.js) or **yarn**

You can download Node.js from [nodejs.org](https://nodejs.org/en/).

## Getting Started

### Installation

1. Clone the repository:
bash
git clone https://github.com/i-am-faizan/Internship-project-Task-1.git
cd Internship-project-Task-1


2. Install dependencies:
bash
npm install


### Development

Start the development server:

bash
npm run dev


The application will be available at [http://localhost:5173/](http://localhost:5173/)

The development server supports hot module replacement (HMR), so changes will be reflected immediately in the browser.

### Building for Production

To create a production build:

bash
npm run build


The optimized build files will be generated in the `dist` directory.

## Project Structure


Faizan-Intership-Project/
├── public/                 # Static assets (images, SVGs)
├── src/
│   ├── components/        # Reusable React components
│   │   ├── ui/           # Shadcn UI components
│   │   └── ProtectedRoute.tsx
│   ├── contexts/         # React Context providers
│   │   ├── AuthContext.tsx
│   │   └── ThemeContext.tsx
│   ├── screens/          # Page components
│   │   ├── Auth/        # Login and Signup pages
│   │   ├── Dashboard/   # Dashboard pages
│   │   ├── Homepage/    # Landing page
│   │   └── MoreSections/
│   ├── lib/             # Utility functions
│   └── index.tsx        # Application entry point
├── docs/                # Documentation images
├── index.html           # HTML template
├── package.json         # Project dependencies
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── tsconfig.json        # TypeScript configuration


## Available Routes

- `/` - Homepage/Landing page
- `/login` - User login page
- `/signup` - User registration page
- `/dashboard` - Main dashboard (protected route)
  - `/dashboard/users` - User management page
  - `/dashboard/settings` - Settings page
- `/features` - Features section page

## Authentication

The application uses a client-side authentication system with localStorage:

- **Login**: Users can log in with email and password
- **Signup**: New users can create an account with name, email, and password
- **Protected Routes**: Dashboard routes are protected and require authentication
- **Session Persistence**: Authentication state persists across page refreshes using localStorage

**Note**: This is a demo authentication system. For production use, integrate with a proper backend authentication service.

## UI Components

The project uses Shadcn UI components, which are built on top of Radix UI primitives:

- Button
- Card
- Input
- Textarea
- Select
- Modal
- Accordion
- Table
- Label

All components are customizable and follow modern design principles.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
