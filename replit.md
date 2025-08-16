# Overview

This is a full-stack web application built with React/TypeScript frontend and Express.js backend, featuring a gaming clan website for "Men in Black" (MIB) Minecraft clan. The application uses a modern tech stack with Vite for development, shadcn/ui for components, TailwindCSS for styling, and Drizzle ORM with PostgreSQL for data persistence.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, built using Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives for accessibility
- **Styling**: TailwindCSS with custom CSS variables for theming, featuring a dark gaming aesthetic with neon accents
- **Build Tool**: Vite with custom configuration for development and production builds

## Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: In-memory storage interface with extensible design for future database integration
- **Development**: Hot module replacement and middleware for development logging
- **Static Serving**: Serves built frontend files in production mode

## Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Schema**: Basic user management with username/password authentication
- **Migrations**: Drizzle Kit for database schema management and migrations
- **Connection**: Uses Neon Database serverless PostgreSQL with connection pooling

## Styling and Design System
- **Theme**: Dark gaming aesthetic with neon green, blue, and purple accent colors
- **Typography**: Custom font stack including Orbitron for gaming headers and Inter for body text
- **Components**: Fully accessible UI components from Radix UI with custom styling
- **Responsive Design**: Mobile-first responsive design with TailwindCSS breakpoints
- **Animations**: CSS animations and transitions for interactive gaming experience

## Development Workflow
- **TypeScript**: Strict TypeScript configuration across frontend, backend, and shared code
- **Path Aliases**: Configured path mapping for clean imports (@/, @shared/, @assets/)
- **Hot Reloading**: Vite development server with HMR for fast development cycles
- **Code Organization**: Monorepo structure with shared types and utilities

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection for Neon Database
- **drizzle-orm**: Type-safe ORM for database operations with PostgreSQL support
- **@tanstack/react-query**: Server state management and caching for React applications

## UI and Styling
- **@radix-ui/***: Complete set of accessible UI primitives for building the component library
- **tailwindcss**: Utility-first CSS framework for styling and responsive design
- **class-variance-authority**: Utility for creating type-safe component variants
- **clsx**: Conditional className utility for dynamic styling

## Development Tools
- **vite**: Fast build tool and development server with React support
- **@vitejs/plugin-react**: Official React plugin for Vite
- **tsx**: TypeScript execution environment for running server code
- **wouter**: Lightweight routing library for React applications

## Additional Utilities
- **date-fns**: Modern date utility library for date manipulation
- **nanoid**: URL-safe unique string ID generator
- **react-hook-form**: Performant forms library with minimal re-renders
- **@hookform/resolvers**: Validation resolvers for react-hook-form
- **embla-carousel-react**: Touch-friendly carousel component for React