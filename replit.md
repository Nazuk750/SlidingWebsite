# StudyNest

## Overview

StudyNest is a comprehensive study companion web application designed to help students organize their learning activities. The platform provides tools for note-taking, task management, study timing, and text summarization. Built with a modern tech stack, it features a glassmorphism design aesthetic with smooth animations and a premium feel.

The application follows a full-stack architecture with React on the frontend, Express.js on the backend, and PostgreSQL for data persistence. User authentication is session-based, and the UI leverages shadcn/ui components with Tailwind CSS for styling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)

**UI Component Strategy**
- shadcn/ui components (Radix UI primitives) configured in "new-york" style
- Tailwind CSS for utility-first styling with custom design tokens
- Custom glassmorphism aesthetic defined in design guidelines
- Poppins font family from Google Fonts for typography
- Component library includes comprehensive set: buttons, cards, forms, dialogs, dropdowns, etc.

**State Management**
- TanStack Query (React Query) for server state management
- React Context API for authentication state (AuthProvider)
- Local component state with useState for UI interactions

**Design System**
- CSS variables for theming (light mode focused)
- Custom color palette using HSL values with alpha channel support
- Consistent spacing units (4, 6, 8, 12, 16, 20, 24px)
- Shadow and elevation system for depth
- Responsive breakpoints (mobile-first approach)

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- HTTP server created via Node's native http module
- Middleware stack: JSON body parsing, URL encoding, session management

**Authentication & Sessions**
- Session-based authentication (no JWT)
- connect-pg-simple for PostgreSQL-backed session store
- bcrypt for password hashing (10 salt rounds)
- Session data includes userId for identifying authenticated users
- 7-day session expiration

**API Design**
- RESTful endpoints organized by resource type
- Authentication middleware (requireAuth) for protected routes
- Route categories:
  - `/api/auth/*` - registration, login, logout, current user
  - `/api/notes/*` - CRUD operations for notes
  - `/api/tasks/*` - CRUD operations for tasks
  - `/api/contact` - contact form submissions

**Data Layer**
- Storage abstraction pattern (IStorage interface)
- DatabaseStorage implementation using Drizzle ORM
- Separation of concerns between routes and data access

### Data Storage

**Database**
- PostgreSQL as the primary database
- Drizzle ORM for type-safe database queries
- Schema-first approach with drizzle-zod for validation

**Schema Structure**
- `users` table: id, name, email, password (hashed)
- `notes` table: id, userId (FK), title, content, createdAt
- `tasks` table: id, userId (FK), title, completed, createdAt
- `contacts` table: id, name, email, message, createdAt
- Relational mappings defined (users → notes, users → tasks)

**Validation**
- Zod schemas for runtime type validation
- Insert schemas derived from Drizzle tables
- Custom schemas for login/register with password confirmation

### Build & Deployment

**Development Mode**
- Vite dev server with HMR
- Middleware mode integration with Express
- Replit-specific plugins for development banner and cartographer

**Production Build**
- Two-phase build process via `script/build.ts`:
  1. Vite builds client assets to `dist/public`
  2. esbuild bundles server code to `dist/index.cjs`
- Dependency bundling strategy: allowlist for critical packages, externalize others
- Static file serving from compiled dist directory

**Environment Configuration**
- DATABASE_URL required for PostgreSQL connection
- SESSION_SECRET for session encryption (defaults provided for development)
- NODE_ENV for environment detection

## External Dependencies

### UI & Component Libraries
- **@radix-ui/***: Headless UI primitives for accessible components (accordion, dialog, dropdown, select, etc.)
- **lucide-react**: Icon library
- **class-variance-authority**: Utility for managing component variants
- **tailwindcss**: Utility-first CSS framework
- **cmdk**: Command palette component
- **date-fns**: Date formatting and manipulation

### Data & API
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Schema validation library
- **drizzle-orm**: TypeScript ORM for PostgreSQL
- **drizzle-zod**: Zod schema generation from Drizzle schemas

### Backend Services
- **express**: Web server framework
- **express-session**: Session middleware
- **connect-pg-simple**: PostgreSQL session store
- **bcrypt**: Password hashing
- **pg**: PostgreSQL client
- **wouter**: Client-side routing

### Database
- **PostgreSQL**: Relational database (version unspecified, modern version expected)
- Connection pooling via node-postgres (pg)
- Session persistence in database

### Build Tools
- **vite**: Frontend build tool and dev server
- **esbuild**: Fast JavaScript bundler for server code
- **tsx**: TypeScript execution for development
- **drizzle-kit**: Database migration and schema management tool

### Development Tools (Replit-specific)
- @replit/vite-plugin-runtime-error-modal
- @replit/vite-plugin-cartographer
- @replit/vite-plugin-dev-banner

### Font Resources
- Google Fonts CDN for Poppins font family