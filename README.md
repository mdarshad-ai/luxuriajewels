# LuxuriaJewels

A modern e-commerce platform built with Next.js and Shopify Storefront API, designed for luxury jewelry retail.

## 🏗️ Monorepo Structure

This project uses [Turbo](https://turbo.build/) for monorepo management and is structured as follows:

```
luxuria-jewels/
├── apps/
│   ├── web/                 # Next.js web application
│   └── mobile/              # React Native mobile app (future)
├── packages/
│   ├── ui/                  # Shared UI components
│   ├── shared/              # Shared utilities and types
│   ├── config/              # Shared configuration files
│   └── api/                 # Shopify API client
└── docs/                    # Documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 8.0.0

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd luxuria-jewels
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
# Edit .env.local with your Shopify credentials
```

### Development

Start all applications in development mode:

```bash
npm run dev
```

Start specific application:

```bash
npm run dev --filter=web
```

### Building

Build all applications:

```bash
npm run build
```

Build specific application:

```bash
npm run build --filter=web
```

### Available Scripts

- `npm run dev` - Start all applications in development mode
- `npm run build` - Build all applications
- `npm run lint` - Lint all packages
- `npm run type-check` - Type check all packages
- `npm run clean` - Clean all build artifacts
- `npm run format` - Format code with Prettier
- `npm run test` - Run tests

## 📦 Packages

### Apps

- **web** - Next.js web application for the storefront
- **mobile** - React Native mobile application (planned)

### Packages

- **ui** - Reusable UI components built with Tailwind CSS
- **shared** - Shared utilities, types, and constants
- **config** - Shared configuration files (ESLint, TypeScript, etc.)
- **api** - Shopify Storefront API client and GraphQL queries

## 🛠️ Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **API**: Apollo Client + GraphQL
- **Monorepo**: Turbo
- **Deployment**: Vercel

## 📝 Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Shopify Configuration
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-public-token
SHOPIFY_PRIVATE_ACCESS_TOKEN=your-private-token
NEXT_PUBLIC_SHOPIFY_API_VERSION=2023-10

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🚀 Deployment

The web application is configured for deployment on Vercel. See the deployment documentation in the `apps/web` directory for detailed instructions.

## 📚 Documentation

- [Web App Documentation](./apps/web/README.md)
- [API Documentation](./packages/api/README.md)
- [UI Components](./packages/ui/README.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
