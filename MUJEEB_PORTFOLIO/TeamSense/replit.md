# Mujeeb Shaikh Portfolio

## Overview

This is a modern, responsive portfolio website for Mujeeb Shaikh, a software developer. The application is built as a full-stack web application using React for the frontend and Express.js for the backend, with PostgreSQL as the database. The portfolio showcases professional experience, projects, skills, certifications, and provides a contact form for potential clients or employers.

The application features a clean, professional design with smooth animations, dark/light theme support, and mobile responsiveness. It includes sections for hero introduction, about information, project gallery, work experience, certifications, technical skills, and a contact form.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type-safe development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **State Management**: React Query (TanStack Query) for server state management
- **Theme System**: Custom theme provider supporting light/dark mode with system preference detection
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for type safety across the full stack
- **API Design**: RESTful API pattern with `/api` prefix for all backend routes
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development**: Hot reload and middleware logging for API requests

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment
- **In-Memory Storage**: Fallback memory storage implementation for development/testing

### Component Architecture
- **Design System**: Consistent component library using Radix UI primitives
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
- **Accessibility**: ARIA compliance through Radix UI components
- **Performance**: Code splitting and lazy loading for optimal bundle size

### Development Experience
- **Type Safety**: Full TypeScript coverage from frontend to backend
- **Development Server**: Vite development server with HMR (Hot Module Replacement)
- **Path Aliases**: Configured path mapping for clean imports (@/, @shared/, @assets/)
- **Build Process**: Separate client and server build processes for production deployment

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **Backend Framework**: Express.js with TypeScript support
- **Build Tools**: Vite, esbuild, PostCSS, Autoprefixer

### UI and Styling
- **Component Library**: Radix UI primitives for accessible components
- **Styling Framework**: Tailwind CSS with class-variance-authority for component variants
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts (Inter) for typography
- **Animations**: CSS transitions and transforms with Tailwind

### Database and ORM
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Schema Validation**: Drizzle Zod for type-safe schema validation
- **Connection Pooling**: Built into Neon serverless driver

### Development Tools
- **Type Checking**: TypeScript with strict configuration
- **Code Quality**: ESLint and Prettier (implied by setup)
- **Development Server**: Vite with React plugin and runtime error overlay
- **Deployment**: Replit-specific plugins for development environment

### Utility Libraries
- **State Management**: TanStack React Query for server state
- **Form Handling**: React Hook Form with Hookform Resolvers
- **Date Handling**: date-fns for date manipulation
- **Utility Functions**: clsx and tailwind-merge for conditional styling
- **Session Management**: connect-pg-simple for PostgreSQL session storage

### Replit Integration
- **Development Environment**: Replit-specific tooling and plugins
- **Error Handling**: Runtime error modal for development
- **Code Intelligence**: Cartographer plugin for enhanced development experience