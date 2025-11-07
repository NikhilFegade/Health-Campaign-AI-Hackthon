# Health Campaign Management Portal

## Overview

An AI-powered health campaign management portal designed for government healthcare applications. The system centralizes disparate health data sources (HMIS, NCD, UDSP, FPLMIS, UPKSK, MANTRA) to automate the identification, design, execution, and analysis of health campaigns across multiple domains (Maternal Health, Child Health, Family Planning, Communicable Disease, etc.).

The portal supports a multi-stage campaign workflow from requisition through impact assessment, with AI-driven insights to identify campaign opportunities, facilitate telephonic interventions by Call Center Executives (CCEs), and generate comprehensive reports for program nodal officers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, built using Vite for development and production builds.

**UI Design System**: Material Design principles implemented through shadcn/ui components (Radix UI primitives) with Tailwind CSS for styling. The design emphasizes clarity over decoration, professional aesthetics suitable for government healthcare applications, and strong information hierarchy for multi-role interfaces.

**State Management**: TanStack Query (React Query) for server state management with optimistic updates and automatic cache invalidation. No global client state management library is used - component state is managed locally with React hooks.

**Routing**: Wouter for lightweight client-side routing with file-based route definitions in `App.tsx`.

**Typography**: Inter font for UI elements and Roboto for data-heavy content, loaded from Google Fonts.

**Key Design Decisions**:
- Material Design chosen for robust component patterns suited to data-heavy dashboards
- shadcn/ui provides accessible, customizable components without runtime overhead
- Tailwind CSS enables consistent spacing (2, 4, 6, 8, 12, 16 unit scale) and rapid UI development
- Dark mode support via CSS custom properties

### Backend Architecture

**Framework**: Express.js with TypeScript running on Node.js.

**API Design**: RESTful API with resource-based endpoints (`/api/campaigns`, `/api/suggestions`, `/api/calls`, `/api/reports`, `/api/uploads`).

**Data Access Layer**: Abstracted through a storage interface (`IStorage`) that defines CRUD operations for each entity type. Currently implements in-memory storage (`MemStorage` class) for development, designed to be swapped with database-backed implementation.

**Request Handling**:
- JSON body parsing with raw body preservation for webhook validation
- Request logging middleware that captures method, path, status, duration, and response preview
- Error handling with appropriate HTTP status codes

**Key Design Decisions**:
- Storage abstraction allows easy transition from in-memory to database persistence
- Seed data mechanism pre-populates AI suggestions and sample campaigns
- Validation using Zod schemas shared between client and server

### Data Model

**Core Entities**:

1. **Campaigns**: Tracks campaign lifecycle (Planning → Draft → Active → Completed) with 8-stage workflow (Requisition, Design, Preparation, Execution, Analysis, Reporting, Sharing, Follow-up). Includes domain classification, campaign type (Push/Pull/Follow-up), analyst assignment, and call tracking.

2. **AI Suggestions**: AI-generated campaign opportunities with confidence scores, problem statements, suggested actions, and affected facility counts. Status tracks acceptance/rejection workflow.

3. **Calls**: Individual call records linked to campaigns, tracking facility information, call status (pending/in-progress/completed), actual duration, notes, and outcomes.

4. **Reports**: Generated campaign reports with metadata, status tracking, and associated campaign linkage.

5. **Data Uploads**: Tracks manual data ingestion from external sources with file metadata and record counts.

**Database**: PostgreSQL configured via Drizzle ORM with Neon serverless driver. Schema defined in `shared/schema.ts` using Drizzle's column definitions. Migrations managed through `drizzle-kit`.

**Key Design Decisions**:
- Drizzle provides type-safe database access with minimal runtime overhead
- Shared schema definitions between client/server ensure type consistency
- Zod schemas generated from Drizzle schema for runtime validation
- Neon serverless enables connection pooling and edge compatibility

### Authentication & Authorization

**Current State**: No authentication/authorization implemented. The system assumes a secure internal network deployment.

**Planned Approach**: Four-level role-based access control (Admin, Data Analyst, CCE/Call Operator/KF, JD/SPO) mentioned in requirements but not yet implemented.

**Security Considerations**: Session management infrastructure includes `connect-pg-simple` for PostgreSQL-backed sessions, suggesting future session-based auth implementation.

### Campaign Workflow System

**8-Stage Pipeline**:
1. Campaign Requisition & Identification (Manual or AI-suggested)
2. Campaign Design (Script preparation)
3. Preparation of Campaign Execution (CCE assignment, call distribution)
4. Campaign Execution & Calling (Active calling phase)
5. Campaign Analysis (Data analysis post-calls)
6. Campaign Reporting (Report generation)
7. Report Sharing (Distribution to nodal officers)
8. Follow-ups for Improvement Assessment (Impact tracking)

**Stage Tracking**: `currentStage` field on campaigns enables progressive disclosure UI and workflow enforcement. Frontend components (`CampaignStepIndicator`, `StageProgressIndicator`) visualize progress.

**Key Design Decisions**:
- Linear workflow prevents skipping stages while allowing iteration
- Stage metadata (title, subtitle) supports dynamic UI generation
- Separation of execution (calls) from analysis enables parallel processing

### AI/ML Integration

**Current Implementation**: Mock AI suggestions with pre-defined campaigns demonstrating the interface pattern. Real AI integration is designed but not implemented.

**Planned Capabilities**:
- Anomaly detection on health indicator data (drops, spikes)
- Campaign opportunity identification based on multi-source data analysis
- Confidence scoring (0-100) for suggestions
- Problem statement and action recommendation generation

**AI Workflow**:
1. Data ingestion from external systems
2. Analysis layer processes data to identify patterns
3. AI suggestions generated with metadata (domain, type, facilities affected)
4. Analyst reviews and accepts/rejects/modifies suggestions
5. Accepted suggestions convert to campaigns

**Key Design Decisions**:
- Separation of AI suggestions from campaigns allows human oversight
- Confidence scores help prioritize analyst review
- Suggestion metadata provides full context for decision-making

### Data Visualization

**Charts**: Recharts library for bar charts and pie charts showing campaign distributions by type, domain, and data source.

**Tables**: shadcn/ui Table components with custom styling for domain-wise status tracking, call queues, and report listings.

**Metrics Cards**: Custom `DashboardMetricCard` component displays KPIs with optional trend indicators.

**Key Design Decisions**:
- Recharts chosen for React integration and responsive design
- Material Icons provide consistent iconography
- Custom card components enable reusable metric visualization

## External Dependencies

### Third-Party Services

**Data Sources** (Not Yet Integrated):
- HMIS (Health Management Information System) - Primary health data portal
- NCD (Non-Communicable Disease) Portal
- UPKSK (Uttar Pradesh Kaushal Vikas Kshetra) Portal
- UDSP (Unified Disease Surveillance Program)
- FPLMIS (Family Planning Logistics Management Information System)
- MANTRA Portal

**Integration Strategy**: Manual CSV/Excel upload interface implemented. Automated API connectors and ETL jobs planned but not yet developed.

### Database

**PostgreSQL**: Primary database via Neon serverless platform. Connection string required via `DATABASE_URL` environment variable.

**Connection Pooling**: `@neondatabase/serverless` with WebSocket support for serverless deployment.

**Migration Management**: Drizzle Kit handles schema migrations stored in `/migrations` directory.

### UI Component Libraries

**shadcn/ui**: Comprehensive component library built on Radix UI primitives:
- 20+ Radix UI packages for accessible components (Dialog, Dropdown, Select, Tabs, Toast, etc.)
- Custom styling via Tailwind CSS with CSS variables for theming
- Components defined in `client/src/components/ui/`

**Icons**: Material Icons (Google) loaded via CDN, accessed through `material-icons` class with icon names.

**Fonts**: Google Fonts (Inter, Roboto) for typography system.

### Development Tools

**Build System**: Vite for fast development server and optimized production builds. ESBuild for server bundling.

**Type Checking**: TypeScript with strict mode enabled for both client and server code.

**Development Plugins**:
- `@replit/vite-plugin-runtime-error-modal` - Runtime error overlay
- `@replit/vite-plugin-cartographer` - Development tooling
- `@replit/vite-plugin-dev-banner` - Dev environment indicator

### Deployment Considerations

**Environment Variables**:
- `DATABASE_URL` - PostgreSQL connection string (required)
- `NODE_ENV` - Environment mode (development/production)

**Build Output**:
- Client: `dist/public` (Vite build)
- Server: `dist/index.js` (ESBuild bundle)

**Hosting Requirements**: Node.js runtime, PostgreSQL database access, support for WebSocket connections (for Neon serverless).