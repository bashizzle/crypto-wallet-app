.PHONY: help install dev build preview test lint format typecheck clean

# Default target
help:
	@echo "Available commands:"
	@echo "  make install    - Install dependencies using pnpm (or npm)"
	@echo "  make dev        - Start development server (alias: make start)"
	@echo "  make start      - Start development server"
	@echo "  make build      - Build for production"
	@echo "  make preview    - Preview production build locally"
	@echo "  make test       - Run tests"
	@echo "  make lint       - Run ESLint"
	@echo "  make format     - Format code with Prettier"
	@echo "  make typecheck  - Run TypeScript type checking"
	@echo "  make clean      - Remove node_modules and dist"

# Install dependencies
install:
	@if command -v pnpm >/dev/null 2>&1; then \
		echo "Installing with pnpm..."; \
		pnpm install; \
	else \
		echo "pnpm not found, using npm..."; \
		npm install; \
	fi

# Start development server
dev:
	@if command -v pnpm >/dev/null 2>&1; then \
		pnpm dev; \
	else \
		npm run dev; \
	fi

# Alias for dev
start: dev

# Build for production
build:
	@if command -v pnpm >/dev/null 2>&1; then \
		pnpm build; \
	else \
		npm run build; \
	fi

# Preview production build
preview:
	@if command -v pnpm >/dev/null 2>&1; then \
		pnpm preview; \
	else \
		npm run preview; \
	fi

# Run tests
test:
	@if command -v pnpm >/dev/null 2>&1; then \
		pnpm test; \
	else \
		npm run test; \
	fi

# Run linter
lint:
	@if command -v pnpm >/dev/null 2>&1; then \
		pnpm lint; \
	else \
		npm run lint; \
	fi

# Format code
format:
	@if command -v pnpm >/dev/null 2>&1; then \
		pnpm format; \
	else \
		npm run format; \
	fi

# Type check
typecheck:
	@if command -v pnpm >/dev/null 2>&1; then \
		pnpm typecheck; \
	else \
		npm run typecheck; \
	fi

# Clean build artifacts and dependencies
clean:
	@echo "Cleaning node_modules and dist..."
	rm -rf node_modules dist

