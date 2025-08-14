# Overview

This is a Point of Sale (POS) system designed for bars and restaurants, built as a full-stack TypeScript application. The system handles product management, table tracking, order processing, payment handling, and sales reporting. It features a React-based frontend with a modern UI built using shadcn/ui components and a Node.js/Express backend with PostgreSQL database integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite for bundling and development
- **UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build System**: Vite with ESBuild for fast development and production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js REST API server
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Storage**: In-memory storage implementation with interface for easy database migration
- **API Design**: RESTful endpoints for products, tables, orders, and analytics
- **Error Handling**: Centralized error middleware with structured error responses

## Database Schema Design
The system uses a relational database structure with four main entities:
- **Products**: Inventory items with pricing, categories, stock levels, and status
- **Tables**: Restaurant table management with occupancy status
- **Orders**: Customer orders with subtotals, service charges, and payment tracking
- **Order Items**: Line items linking orders to products with quantities and pricing

## Development and Deployment
- **Database Migrations**: Drizzle Kit for schema management and migrations
- **Environment Configuration**: PostgreSQL connection via DATABASE_URL environment variable
- **Development Server**: Concurrent frontend and backend development with Vite middleware
- **Production Build**: Static asset serving with Express for both API and frontend

## Key Features
- **Point of Sale Interface**: Category-based product browsing with real-time order management
- **Table Management**: Visual table status tracking (available, occupied, reserved)
- **Payment Processing**: Multiple payment methods (cash, card, PIX) with receipt generation
- **Sales Analytics**: Daily sales reporting, top products analysis, and revenue tracking
- **Order History**: Complete transaction history with search and filtering capabilities

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL database using @neondatabase/serverless driver
- **Connection Pooling**: Built-in connection management for serverless environments

## UI Components and Styling
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library providing consistent iconography
- **Class Variance Authority**: Type-safe variant management for component styling

## Development Tools
- **TypeScript**: Full type safety across frontend, backend, and shared schemas
- **Zod**: Runtime type validation and schema generation from database models
- **ESLint/Prettier**: Code quality and formatting (implied by TypeScript setup)

## Build and Development
- **Vite**: Frontend build tool with HMR and optimized production builds
- **ESBuild**: Backend bundling for production deployment
- **PostCSS**: CSS processing with Autoprefixer for cross-browser compatibility

## Third-party Integrations
- **React Hook Form**: Form state management with validation
- **Date-fns**: Date manipulation and formatting utilities
- **Embla Carousel**: Touch-friendly carousel component for mobile interfaces
- **React Query**: Server state synchronization with automatic background updates