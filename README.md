# AI Timetabling Frontend

## Project Overview

A modern, feature-rich frontend for UniTime scheduling system, built with React 19, TypeScript, and advanced scheduling optimization techniques.

## Prerequisites

- Node.js 18+
- pnpm

## Getting Started

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/ai-timetabling-frontend.git

# Navigate to the project directory
cd ai-timetabling-frontend

# Install dependencies
pnpm install
```

### Development

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

### Code Quality

#### Formatting and Linting with Biome

We use Biome for unified formatting and linting:

```bash
# Format all files
pnpm format

# Lint source files
pnpm lint

# Check specific directory
pnpm dlx @biomejs/biome check ./src/features

# Format specific files or directories
pnpm dlx @biomejs/biome format --write ./src/components
```

### Testing

```bash
# Run tests
pnpm test

# Run tests with coverage
pnpm test:coverage
```

## Project Structure

- `src/features/`: Feature-based modules
- `src/components/`: Shared UI components
- `src/store/`: State management
- `src/lib/`: Utility functions and hooks

## Technologies

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Zustand
- React Query
- Biome (Linting & Formatting)
- Vitest

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
