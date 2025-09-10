# replit.md

## Overview

This is a student management system built with a modern web stack. The application allows administrators to manage student records and provides students with their own dashboard to view and update their profiles. It features role-based authentication with separate interfaces for admins and students, comprehensive CRUD operations for student data, and a responsive UI built with React and shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript and Vite for fast development and building
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query for server state management and caching
- **Forms**: React Hook Form with Zod schema validation for type-safe form handling
- **Authentication**: Context-based auth system with JWT token storage in localStorage

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Authentication**: JWT tokens with bcrypt for password hashing
- **Middleware**: Role-based access control for admin and student routes
- **Storage**: In-memory storage implementation with interface for easy database migration
- **Development**: Vite integration for hot module replacement in development

### Data Storage
- **Database**: PostgreSQL configured through Drizzle with migrations support
- **ORM**: Drizzle ORM for type-safe database queries and schema management
- **Schema**: Two main entities - users (auth) and students (profile data)
- **Fallback**: In-memory storage implementation for development/testing

### Authentication & Authorization
- **JWT**: JSON Web Tokens for stateless authentication
- **Roles**: Role-based access control with "admin" and "student" roles
- **Password Security**: bcrypt hashing for secure password storage
- **Route Protection**: Middleware-based route protection on both client and server
- **Session Management**: Token-based sessions with automatic routing based on user role

## External Dependencies

### Database
- **PostgreSQL**: Primary database (configurable via DATABASE_URL)
- **Neon Database**: Serverless PostgreSQL provider (@neondatabase/serverless)

### UI Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Lucide React**: Icon library for consistent iconography
- **Tailwind CSS**: Utility-first CSS framework for styling

### Development Tools
- **TypeScript**: Type safety across the entire application
- **Vite**: Fast build tool and development server
- **ESBuild**: Fast JavaScript bundler for production builds
- **Drizzle Kit**: Database migration and schema management tools

### Authentication & Validation
- **jsonwebtoken**: JWT implementation for authentication tokens
- **bcrypt**: Password hashing and verification
- **Zod**: Runtime type validation and schema definition

### State Management
- **TanStack Query**: Server state management, caching, and synchronization
- **React Hook Form**: Form state management with validation