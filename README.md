
# React + TypeScript + Vite + Tailwind CSS

A modern React application bootstrapped with Vite, TypeScript, and Tailwind CSS.

## 🚀 Features

- ⚡️ [Vite](https://vitejs.dev/) - Next Generation Frontend Tooling
- ⚛️ [React 18](https://reactjs.org/) - A JavaScript library for building user interfaces
- 🔷 [TypeScript](https://www.typescriptlang.org/) - JavaScript with syntax for types
- 🎨 [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- 📁 Organized folder structure for scalable applications

## 📁 Project Structure

```
src/
├── components/
│   ├── common/         # Reusable UI components (Button, Input, etc.)
│   └── layout/         # Layout components (Header, Footer, Layout)
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
└── assets/             # Static assets (images, fonts, etc.)
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (v20 or higher)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build the application for production:

```bash
npm run build
```

### Preview

Preview the production build:

```bash
npm run preview
```

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

### Tailwind Configuration

Customize Tailwind CSS in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    // Add your custom colors, fonts, etc.
  },
}
```

### Components

Create new components in the appropriate folders:

- `src/components/common/` - For reusable UI components
- `src/components/layout/` - For layout-specific components
- `src/pages/` - For page components

## 📚 Learn More

- [Vite Documentation](https://vitejs.dev/guide/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📝 License

MIT
