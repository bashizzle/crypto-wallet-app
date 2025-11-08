# React + Tailwind CSS Starter

A modern React application built with TypeScript, Vite, and Tailwind CSS.

## Features

- ⚡️ **Vite** - Lightning-fast development server and build tool
- ⚛️ **React 18** - Latest React with hooks support
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 📘 **TypeScript** - Type safety with strict mode enabled
- 🧪 **Vitest** - Fast unit testing framework
- 📦 **ESLint + Prettier** - Code quality and formatting
- 🔒 **Security** - ESLint security plugin included
- 🎯 **Path Aliases** - Clean imports with `@/` prefix

## Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0 (recommended) or npm

## Getting Started

### Installation

```bash
make install
```

or manually:

```bash
pnpm install
# or
npm install
```

### Development

Start the development server:

```bash
make start
# or
make dev
```

The app will open automatically at [http://localhost:3000](http://localhost:3000)

### Build

Build for production:

```bash
make build
```

Preview production build:

```bash
make preview
```

## Available Commands

All commands are available via Makefile:

- `make install` - Install dependencies
- `make start` or `make dev` - Start development server
- `make build` - Build for production
- `make preview` - Preview production build
- `make test` - Run tests
- `make lint` - Run ESLint
- `make format` - Format code with Prettier
- `make typecheck` - Run TypeScript type checking
- `make clean` - Remove node_modules and dist

You can also use package.json scripts directly:

```bash
pnpm dev          # Start dev server
pnpm build        # Build for production
pnpm preview      # Preview production build
pnpm test         # Run tests
pnpm lint         # Run linter
pnpm format       # Format code
pnpm typecheck    # Type check
```

## Project Structure

```
src/
  ├── App.tsx       # Main application component
  ├── main.tsx      # Application entry point
  └── index.css     # Global styles with Tailwind directives

index.html          # HTML template
vite.config.ts      # Vite configuration
tsconfig.json       # TypeScript configuration
tailwind.config.js  # Tailwind CSS configuration
Makefile           # Build commands
```

## TypeScript Configuration

The project uses strict TypeScript settings:

- `strict: true` - All strict type-checking options enabled
- `noImplicitAny: true` - No implicit any types
- `noUnusedLocals: true` - Error on unused local variables
- `noUncheckedIndexedAccess: true` - Checked array/object access

## Path Aliases

Use `@/` prefix for clean imports:

```typescript
import App from '@/App';
import { helper } from '@/utils/helper';
```

## Code Quality

### Linting

ESLint is configured with:

- TypeScript ESLint
- React Hooks rules
- Import sorting
- Security plugin

Run linter:

```bash
make lint
```

### Formatting

Prettier is configured with:

- Single quotes
- Semicolons
- 100 character line width
- 2-space indentation

Format code:

```bash
make format
```

### Type Checking

Run TypeScript compiler in check mode:

```bash
make typecheck
```

## Tailwind CSS

Tailwind is configured to scan all TypeScript and HTML files. The global CSS file (`src/index.css`) imports Tailwind directives.

## Testing

Testing is set up with Vitest:

```bash
make test
```

## Browser Support

Targets modern evergreen browsers (last 2 versions):

- Chrome
- Firefox
- Safari
- Edge

## License

MIT

## Learn More

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

