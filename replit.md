# NDA Request Application

## Overview

A single-page web application for requesting NDAs (Non-Disclosure Agreements). The application presents a centered card interface where users can request an NDA for a specific opportunity. Built with a Material UI frontend and Express backend, designed for simplicity and clarity with a focus on a single user interaction flow.

**Key Features:**
- Personalized user experience via URL parameters (buyer name and listing identifier)
- One-time NDA request button with smooth fade animations
- Zapier webhook integration for automated workflow processing
- Material UI design with Nami Theme color scheme

## User Preferences

Preferred communication style: Simple, everyday language.

## URL Parameter Integration

The application accepts URL query parameters from external links to personalize the experience and forward data to backend systems:

**Supported Parameters:**
- `BuyerEmail`: Email address of the potential buyer
- `BuyerName`: Name of the buyer (displays personalized greeting: "Hello, {BuyerName}!")
- `ListingIdentifier`: Unique identifier for the opportunity (replaces {Opportunity} placeholder)
- `utm_source`, `utm_medium`: Marketing tracking parameters (forwarded to Zapier)

**Example URL:**
```
https://your-app.replit.dev/?BuyerEmail=amjad.felemban%40usenami.com&BuyerName=Amjad&ListingIdentifier=NMED003&utm_source=hs_email&utm_medium=email
```

**Zapier Webhook Integration:**
- Endpoint: `https://hooks.zapier.com/hooks/catch/21047578/2f2q83b/`
- All URL parameters are forwarded as query strings when user clicks the NDA request button
- Uses `fetch` with `no-cors` mode for cross-origin compatibility
- Graceful error handling ensures UI completes the flow even if webhook fails
- One-time submission prevents duplicate webhook calls

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React 18+ with TypeScript
- **Routing:** Wouter (lightweight React router)
- **UI Library:** Material UI (MUI) v7 with custom theme
- **State Management:** React hooks with TanStack Query v5 for server state
- **Styling:** Material UI's emotion-based styling system with custom theme configuration
- **Build Tool:** Vite

**Design Approach:**
The application follows Material Design principles with a utility-focused, single-purpose interaction page. The UI centers around a card-based layout with minimal distractions:
- Full-screen background image (Nami_Landing_Page.png) with 8px blur effect for subtle visual appeal
- Background implemented via CSS ::before pseudo-element to keep card content sharp
- Centered card with elevation (shadow depth 3) positioned above the blurred background
- Maximum width of 600px for optimal readability
- Responsive padding (32-48px based on screen size)
- Typography using Montserrat font family
- Smooth fade transitions between states (submitted/not submitted)
- Accessible touch targets (48px minimum button height)

**Component Structure:**
- Single-page application with `NDARequest` as the primary component
- Theme configuration in `client/src/theme.ts` defining:
  - Custom color palette (primary: purple, secondary: green)
  - Typography settings (Montserrat font, specific heading sizes)
  - Component-level overrides for Material UI buttons
- Global styles managed through Material UI's CssBaseline and a minimal custom CSS file

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with TypeScript
- **Framework:** Express.js
- **Database ORM:** Drizzle ORM configured for PostgreSQL
- **Build Tool:** esbuild for production bundling

**Server Architecture:**
- Express server with custom Vite integration for development
- Middleware setup includes:
  - JSON body parsing with raw body capture for webhooks
  - URL-encoded form data parsing
  - Request/response logging middleware with timing
  - Custom error handling
- API routes prefixed with `/api` (currently minimal implementation)
- Development mode features hot module replacement (HMR) via Vite
- Production mode serves static built assets

**Storage Layer:**
- Abstracted storage interface (`IStorage`) for CRUD operations
- In-memory implementation (`MemStorage`) as default
- Database schema defined in `shared/schema.ts` using Drizzle ORM
- User table with UUID primary keys, username/password fields
- Zod schema validation for data insertion

**Rationale:**
The in-memory storage provides a simple starting point for development. The abstracted interface allows easy migration to a PostgreSQL database implementation without changing route logic. Drizzle ORM was chosen for type-safe database operations with automatic schema inference.

### Development Environment

**Vite Configuration:**
- Custom alias paths for clean imports (`@/`, `@shared/`, `@assets/`)
- Separate client and server directories
- Build output to `dist/public` for static assets
- Development server integrates with Express via middleware mode
- Replit-specific plugins for error overlays and development banners

**TypeScript Configuration:**
- Strict mode enabled for type safety
- Path aliases matching Vite configuration
- ESNext module system with bundler resolution
- Incremental compilation for faster rebuilds

## External Dependencies

### UI Component Libraries

**Material UI (MUI) v7:**
- Primary UI component library
- Custom theme with brand colors (purple primary, green secondary)
- Emotion for CSS-in-JS styling
- Components used: Box, Card, Typography, Button, Fade, ThemeProvider, CssBaseline

**Radix UI Primitives:**
- Extensive collection of unstyled, accessible component primitives
- Includes: Accordion, Alert Dialog, Avatar, Checkbox, Dialog, Dropdown Menu, Select, Tabs, Toast, Tooltip, and many others
- Provides accessibility-focused building blocks (though Material UI is the primary UI system in use)

**shadcn/ui Configuration:**
- Configured for New York style variant
- Tailwind CSS integration with custom CSS variables
- Component aliases for clean imports
- Note: While configured, Material UI appears to be the active UI library based on component usage

### State Management & Data Fetching

**TanStack Query v5:**
- Server state management and caching
- Custom query client with infinite stale time
- Disabled automatic refetching (manual control)
- Custom fetch wrapper with error handling and 401 handling strategies
- Credentials included for authenticated requests

### Database & ORM

**Drizzle ORM:**
- Type-safe PostgreSQL ORM
- Schema-first approach with automatic TypeScript inference
- Integration with Zod for runtime validation
- Migration management via drizzle-kit
- Connection via `@neondatabase/serverless` driver

**Database Provider:**
- Configured for Neon Database (serverless PostgreSQL)
- Connection URL required via `DATABASE_URL` environment variable
- Migrations directory: `./migrations`

### Styling & Design System

**Tailwind CSS:**
- Utility-first CSS framework
- Custom configuration with extended color palette using CSS variables
- Custom border radius values
- Configured but used alongside Material UI (hybrid approach)
- Dark mode support via class strategy

**Typography:**
- Google Fonts: Montserrat (weights 100-900, including italics)
- Applied globally via MUI theme configuration

### Build & Development Tools

**Vite Plugins:**
- `@vitejs/plugin-react`: React Fast Refresh support
- `@replit/vite-plugin-runtime-error-modal`: Development error overlays
- `@replit/vite-plugin-cartographer`: Replit integration (dev only)
- `@replit/vite-plugin-dev-banner`: Development mode indicators (dev only)

**Development Dependencies:**
- `tsx`: TypeScript execution for development server
- `esbuild`: Fast JavaScript bundler for production builds
- PostCSS with Tailwind and Autoprefixer

### Routing

**Wouter:**
- Minimalist routing library for React
- Chosen over React Router for smaller bundle size
- Provides `Switch` and `Route` components
- Currently configured for single-page application (only home route)

### Form Handling

**React Hook Form Ecosystem:**
- `@hookform/resolvers`: Validation resolver integrations
- Configured but not actively used in current implementation
- Prepared for future form validation needs

### Utilities

**Class Variance Authority (CVA):**
- Utility for creating variant-based component styles
- Works with Tailwind for type-safe variant management

**clsx:**
- Utility for conditional className joining

**cmdk:**
- Command menu component library (prepared but not in active use)

**date-fns:**
- Modern date manipulation library