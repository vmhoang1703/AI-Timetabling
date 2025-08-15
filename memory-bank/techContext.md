# Technical Context

## UniTime Technical Overview

- **UniTime**: Comprehensive educational scheduling system with:
  - Course timetabling and management
  - Examination timetabling
  - Event management
  - Student scheduling
  - Instructor scheduling
- **Backend**: Java-based application with REST API endpoints
- **Database**: Compatible with multiple database engines (MySQL, PostgreSQL, Oracle)
- **Optimization Engine**: Built-in constraint solver for scheduling optimization

## Frontend Technologies

- **React 19**: UI library with latest features including concurrent rendering
- **TypeScript**: For type safety and improved developer experience
- **Vite**: Fast build tool and development server
- **Zustand**: Lightweight state management
- **TanStack React Query**: Data fetching, caching, and state management for UniTime API calls
- **React Router 7**: Client-side routing
- **Tailwind CSS 4**: Utility-first CSS framework

## AI Enhancement Technologies

- **Integration Points**: API communication with AI services
- **Optimization Techniques**: Enhanced algorithms for scheduling improvement
- **Data Visualization**: Advanced visualization of constraints and conflicts
- **Predictive Analytics**: For scheduling optimization and conflict resolution

## Development Setup

- **Package Manager**: pnpm for efficient dependency management
- **Code Quality Tools**:
  - **Biome**: Unified linting and formatting
    - Replaces ESLint and Prettier
    - Provides fast, comprehensive code quality checks
    - Configured with recommended rules
- **TypeScript**: Static type checking

## Git Workflow

- **Hooks**: Husky for pre-commit checks
- **Linting**: Biome runs on pre-commit to ensure code quality
- **Formatting**: Automatic formatting with Biome before commits

## Testing

- **Test Runner**: Vitest
- **Component Testing**: React Testing Library

## Technical Constraints

- **Browser Support**: Modern browsers only (no IE11 support)
- **Mobile Support**: Responsive design for tablets and mobile devices
- **UniTime Compatibility**: Must maintain API compatibility with UniTime backend
- **Performance Targets**:
  - Initial load < 2s on broadband
  - Time to Interactive < 3s
  - 60fps animations

## Dependencies

### Production Dependencies

- react, react-dom: UI library
- react-router-dom: Routing
- zustand: State management
- @tanstack/react-query: API data management for UniTime
- tailwindcss: Styling
- class-variance-authority, clsx, tailwind-merge: Utility styling helpers
- lucide-react: Icon library

### Development Dependencies

- typescript: Type checking
- vite: Build tool
- @biomejs/biome: Unified linting and formatting
- vitest: Testing
- @testing-library/react: Component testing

## Integration with UniTime

- **API Client**: Custom services for communicating with UniTime REST API
- **Data Models**: TypeScript interfaces mirroring UniTime data structures
- **Authentication**: Integration with UniTime's authentication mechanism
- **Error Handling**: Specialized handling of UniTime error responses
- **Data Transformation**: Adapters for converting between frontend and UniTime formats

## Development Environment

- Node.js (v18+)
- pnpm as package manager
- VS Code recommended for editor consistency
- UniTime instance for integration testing

## Build and Deployment

- Development: `pnpm dev`
- Production Build: `pnpm build`
- Testing: `pnpm test`
- Formatting: `pnpm format`
- Linting: `pnpm lint`
- Deployment options:
  - Standalone frontend with UniTime API connection
  - Integrated into UniTime deployment
