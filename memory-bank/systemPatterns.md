# System Patterns

## Overall Architecture

The application follows a modern React frontend architecture that integrates with the existing UniTime backend:

- **Frontend**: React 19 with TypeScript, using a component-based structure
- **Backend Integration**: RESTful API connections to UniTime's existing services
- **State Management**: Zustand for frontend global state, TanStack Query for API state

## Component Organization

### Shared Components (Atomic Design)

Located in `/src/components/`:

- **Atoms**: Basic UI elements (buttons, inputs, form controls)
- **Molecules**: Combinations of atoms (form groups, cards, data displays)
- **Organisms**: Complex UI sections (navigation bars, schedule grids)
- **Templates**: Page layouts for various UniTime modules
- **Pages**: Complete views for each major UniTime functionality area

### Feature Components

Located in `/src/features/*/components/`:

- Feature-specific components in a flat structure
- No atomic design hierarchy within features
- Components are organized by their feature domain
- Focus on feature-specific functionality
- Can use shared atomic components from `/src/components/`

## Feature-Based Structure

The application is organized by features, where each feature has its own directory structure:

```
features/
├── courses/          # Course timetabling feature
│   ├── components/   # Feature-specific components
│   ├── hooks/        # Feature-specific hooks
│   ├── pages/        # Page components
│   ├── types/        # Type definitions
│   └── utils/        # Utility functions
├── exams/            # Examination scheduling feature
├── events/           # Event management feature
├── students/         # Student scheduling feature
└── instructors/      # Instructor assignment feature
```

## Code Style and Quality

### Linting and Formatting

- **Tool**: Biome
  - Unified linting and formatting
  - Replaces traditional ESLint and Prettier workflows
  - Provides fast, comprehensive code quality checks
  - Configured with recommended rules and project-specific customizations

### Coding Standards

- Use functional components with TypeScript
- Follow Atomic Design methodology
- Prefer named exports over default exports
- Use meaningful variable and function names
- Break complex components into smaller, more manageable pieces
- Include JSDoc comments for complex functions
- Keep components focused on a single responsibility

### Type Safety

- Strict TypeScript configuration
- Use type annotations for all function parameters and return values
- Leverage TypeScript's advanced type features
- Minimize use of `any` type
- Use type guards and type narrowing

## Naming Conventions

- **Components**: PascalCase (e.g., `ScheduleGrid.tsx`)
- **Utility Functions/Hooks**: camelCase (e.g., `useScheduleData.ts`)
- **Constants**: UPPER_SNAKE_CASE
- **CSS Classes**: kebab-case when using explicit class names
- **API Services**: camelCase with service suffix (e.g., `courseService.ts`)

## Documentation Standards

- **JSDoc Comments**: For functions, components, and complex code sections
- **Type Documentation**: Inline documentation for TypeScript types
- **README Files**: For module and directory explanations
- **Index Exports**: For clear module boundaries and public APIs

## UniTime Integration Patterns

- **API Adapters**: Wrapper services to communicate with UniTime backend
- **Data Transformers**: Utilities to convert between UniTime data formats and frontend models
- **Feature Parity**: Ensuring all UniTime capabilities are preserved with improved UX
- **Progressive Enhancement**: Building on UniTime's functionality without breaking compatibility

## Data Flow Patterns

- **One-Way Data Flow**: Data flows down through components, events flow up
- **Immutable State**: State is not directly modified but replaced with new values
- **Local vs Global State**:
  - Component state for UI-specific concerns
  - Zustand for shared application state
  - React Query for UniTime API data and caching

## Design Patterns

- **Container/Presentation Pattern**: Separation of business logic and UI
- **Custom Hooks**: Encapsulating and reusing stateful logic
- **Render Props**: For component composition with dynamic content
- **Context Providers**: For theme, authentication, and other app-wide concerns
- **Adapter Pattern**: For interfacing with UniTime's existing backend

## Module Organization

The application is structured to mirror UniTime's main functional areas:

- **Course Timetabling**: Components for creating and managing course schedules
- **Examination Scheduling**: Components for managing exam schedules and conflicts
- **Event Management**: Components for room scheduling and non-academic events
- **Student Scheduling**: Components for student course assignment and sectioning
- **Instructor Scheduling**: Components for managing teaching assignments

## Folder Structure

```
src/
├── features/        # Feature-based modules
│   ├── courses/     # Course timetabling feature
│   ├── exams/       # Examination feature
│   ├── events/      # Event management feature
│   ├── students/    # Student scheduling feature
│   ├── instructors/ # Instructor scheduling feature
│   └── home/        # Home page and dashboard
├── components/      # Shared UI components
│   ├── atoms/       # Basic UI elements
│   ├── molecules/   # Composite components
│   ├── organisms/   # Complex UI sections
│   └── templates/   # Layout templates
├── store/           # State management (Zustand)
├── api/             # UniTime API integration services
├── lib/             # Utility functions and libraries
│   ├── adapters/    # UniTime data adapters
│   ├── hooks/       # Custom React hooks
│   └── utils/       # Helper functions
└── layouts/         # Layout components and structure
```

## Type System

- **Domain Models**: TypeScript interfaces for domain entities
- **Component Props**: Explicitly typed props for all components
- **API Interfaces**: Types for API requests and responses
- **Utility Types**: Helper types for common patterns
