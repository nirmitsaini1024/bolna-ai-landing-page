# Bolna Voice AI Landing Page

A modern Next.js landing page built with TypeScript and Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun

### Installation

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### Running the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Features

- **Responsive Navigation**: Sticky header with backdrop blur effect
- **Mobile Menu**: Fully responsive mobile navigation
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Modern Design**: Clean and professional UI

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout with Navbar
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   └── Navbar.tsx       # Navigation component
├── public/
│   └── logos/           # Logo assets (add your logo here)
└── ...config files
```

## Adding Assets

Place your logo file at `public/logos/logo-white.svg` for the navbar to display correctly.

## Building for Production

```bash
npm run build
npm start
```

## License

Private
