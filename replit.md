# Overview

This is a modern barbershop website for "Exquisite Barber Parlor" built with React, TypeScript, and Express.js. The application features a single-page layout showcasing services, reviews, contact information, and booking functionality for a premium barbershop in Albuquerque, New Mexico. The site emphasizes professional grooming services with an ultra-modern design using heavy animations and an electric blue/black/white/gray theme.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development and building
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system featuring electric blue primary colors, gradient backgrounds, and enhanced animations
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible components
- **Animations**: Framer Motion for smooth page transitions and interactive elements
- **State Management**: TanStack Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation schemas

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **Development**: Hot reload with Vite middleware integration
- **Build Process**: ESBuild for server-side bundling

## Database Design
- **Primary Database**: PostgreSQL (configured via DATABASE_URL environment variable)
- **Schema Location**: Centralized in `shared/schema.ts` for type sharing between client and server
- **User Model**: Basic user schema with id, username, and password fields
- **Migration System**: Drizzle Kit for database migrations and schema management

## Project Structure
- **Monorepo Layout**: Shared types and schemas in `/shared` directory
- **Client Code**: React application in `/client` with organized component structure
- **Server Code**: Express API routes and business logic in `/server`
- **Component Organization**: Feature-based sections (hero, about, services with Joel, book anyone, work gallery, reviews, contact) with heavily animated UI components and gradient backgrounds

## External Dependencies

- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Font Loading**: Google Fonts (Inter font family)
- **Image Hosting**: External CDN services for barbershop images
- **Development Tools**: Replit integration for cloud development environment
- **Build Tools**: Vite with React plugin and runtime error overlay for development
- **Package Management**: NPM with lockfile for dependency consistency