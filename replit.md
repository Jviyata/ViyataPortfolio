# Portfolio Website Project

## Overview

This repository contains a modern portfolio website for a visual designer and UX specialist. The project follows a fullstack architecture with a React frontend and Express backend, using Drizzle ORM to manage database operations. The website showcases portfolio projects, provides information about the designer, and includes a contact form.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application is built with a clear separation of concerns:

1. **Frontend**: React-based single-page application using TypeScript, with UI components from Shadcn UI. The frontend is structured around multiple sections (Home, Portfolio, About, Contact).

2. **Backend**: Express.js server that provides API endpoints for retrieving and managing portfolio projects and handling contact form submissions.

3. **Database**: The app uses Drizzle ORM with schema definitions for users, projects, and contacts. While the database provider isn't explicitly specified in the code, the project is configured to work with PostgreSQL (as indicated by the .replit configuration).

4. **Styling**: The app uses Tailwind CSS for styling, with a custom color palette defined in the tailwind configuration. The UI is responsive and includes animations.

## Key Components

### Frontend

1. **Pages**:
   - `Home.tsx`: Main page that includes all sections
   - `Presentation.tsx`: Full-screen slideshow presentation of portfolio projects (added October 2025)
   - `CGT116.tsx`: Password-protected page showcasing CGT 116 coursework
   - `not-found.tsx`: 404 error page

2. **Section Components**:
   - `HeroSection.tsx`: Displays the designer's name and introduction
   - `PortfolioSection.tsx`: Showcases portfolio projects
   - `AboutSection.tsx`: Provides information about the designer
   - `ContactSection.tsx`: Includes a contact form
   - `Navbar.tsx`: Navigation bar
   - `Footer.tsx`: Site footer

3. **UI Components**:
   - Uses Shadcn UI, a collection of reusable components built with Radix UI
   - Components are located in `client/src/components/ui/`
   - Custom components include `ProjectCard.tsx` for displaying portfolio items

4. **Utilities**:
   - `queryClient.ts`: Configuration for React Query
   - `utils.ts`: Utility functions including class name merging
   - Custom hooks in `hooks/` directory

### Backend

1. **API Routes**:
   - `/api/projects`: Endpoints for retrieving and creating portfolio projects
   - `/api/contacts`: Endpoint for handling contact form submissions (partially implemented)

2. **Server Components**:
   - `index.ts`: Main Express server entry point
   - `routes.ts`: API route definitions
   - `storage.ts`: Data storage interface and in-memory implementation
   - `vite.ts`: Configuration for the Vite dev server

### Database Schema

The database schema is defined in `shared/schema.ts` and includes:

1. **users**: User authentication information
   - `id`: Primary key
   - `username`: Unique username
   - `password`: User password

2. **projects**: Portfolio project information
   - `id`: Primary key
   - `title`: Project title
   - `imageUrl`: URL to project image
   - `imageAlt`: Alt text for the image
   - `tags`: Array of project tags

3. **contacts**: Contact form submissions
   - `id`: Primary key
   - `name`: Contact name
   - `email`: Contact email
   - `subject`: Message subject
   - `message`: Message content
   - `createdAt`: Timestamp of submission

## Key Features

### Presentation Mode (Added October 2025)
- Full-screen slideshow presentation optimized for sharing with employers
- Accessible via `/presentation` route or "Presentation" link in navbar
- Includes cover slide, individual project slides, and contact slide
- Navigation: Previous/Next buttons, dot indicators, keyboard shortcuts (arrow keys, space, escape)
- Smooth Framer Motion transitions between slides
- Total of 6 slides showcasing all portfolio work

## Data Flow

1. **Project Data**:
   - Projects are stored in the database
   - The frontend fetches projects via the `/api/projects` endpoint
   - Projects are displayed in the PortfolioSection component and Presentation page

2. **Contact Form**:
   - User enters contact information in the ContactSection component
   - Form data is validated using Zod and react-hook-form
   - On submission, data is sent to the backend endpoint
   - The backend stores the submission in the database

3. **Authentication**:
   - A basic user system is defined in the schema but not fully implemented in the UI

## External Dependencies

### Frontend
- React and React DOM for UI rendering
- Radix UI components for accessible UI elements
- Tailwind CSS for styling
- React Query for data fetching
- react-hook-form and zod for form handling and validation
- Framer Motion for animations

### Backend
- Express.js for the web server
- Drizzle ORM for database operations

## Deployment Strategy

The application is configured for deployment on Replit with:

1. **Development Mode**:
   - `npm run dev` starts both the Vite dev server and the Express backend

2. **Production Build**:
   - `npm run build` creates a production build of both frontend and backend
   - Frontend assets are built using Vite
   - Backend is bundled using esbuild

3. **Production Start**:
   - `npm run start` runs the production build of the application

The Replit configuration specifies:
- Node.js 20 runtime
- PostgreSQL 16 for the database
- Autoscale deployment target
- Port 5000 mapped to 80 for web access

## Next Steps and Improvements

1. Complete the contact form submission functionality on the backend
2. Implement user authentication for admin functionality
3. Add a project detail view for showcasing individual portfolio items
4. Implement an admin dashboard for managing projects
5. Add database migrations for schema changes

Remember that the application is set up with PostgreSQL support through the Replit configuration, but you would need to create the required tables and properly configure database connections.