# Bolna Landing Page Clone

> **Educational Clone**: This is a complete clone of [Bolna's](https://www.bolna.ai) landing page, created purely for learning purposes. All content, design, copy, and assets are from Bolna. This project is not affiliated with Bolna or Y Combinator in any way.

A recreation of Bolna's landing page built with Next.js 15, TypeScript, and Tailwind CSS to learn modern web development practices.

## ⚠️ Important Disclaimer

This is a **learning project** that clones Bolna's landing page:
- **All content belongs to Bolna** - text, images, agent descriptions, phone numbers
- **All design belongs to Bolna** - layout, colors, components, styling
- **No commercial use** - created solely for educational purposes
- **Not affiliated with Bolna** - this is an independent learning project
- **No harm intended** - built with respect to learn web development

## 🎯 Why This Clone?

I created this clone to learn:
- How to structure a modern SaaS landing page
- Next.js 15 App Router patterns
- Component-based architecture
- Responsive design implementation
- TypeScript in React applications
- Tailwind CSS advanced techniques
- State management with React hooks

## 📚 What I Learned From Cloning Bolna

### Technical Skills
- **Next.js 15**: App Router, server components, metadata
- **TypeScript**: Proper typing, interfaces, type safety
- **Tailwind CSS**: Responsive design, custom animations, utility classes
- **React Patterns**: Hooks (useState), component composition, props drilling
- **Responsive Design**: Mobile-first approach, breakpoints, grid/flexbox

### Design Patterns
- SaaS landing page structure
- Hero section design
- Feature showcases
- Industry-specific agent cards
- Interactive tabbed interfaces
- Footer organization

## 🚀 Getting Started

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

## ✨ Cloned Features

Everything in this project is from Bolna's original landing page:

- **Navbar**: Exact replica with logo, navigation links, mobile menu
- **Hero Section**: YC badge, headline, CTA button
- **Logo Cloud**: Company logos with scroll animation
- **Contact Section**: "Talk to Bolna" with phone number
- **Agents Section**: Interactive tabs with 5 industries (Ecommerce, EdTech, HealthTech, BFSI, Hospitality)
  - 4 agent cards per industry
  - Play demo buttons
  - Clone agent links
  - Phone CTAs
- **Features Section**: 10 feature cards in grid layout
- **Footer**: Multi-column layout with all links

All content, copy, phone numbers, and URLs are from Bolna's actual website.

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Navbar & Footer
│   ├── page.tsx            # Home page with all sections
│   └── globals.css         # Global styles & animations
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── AgentsSection.tsx   # Interactive agents showcase
├── public/
│   ├── logos/              # Logo assets
│   └── media/              # Audio files for demos
└── ...config files
```

## 🎨 Key Components

### AgentsSection
- Interactive tabbed interface with 5 industry categories
- Dynamic agent cards with play/pause audio functionality
- Clone agent links and phone CTAs
- Responsive grid layout

### Navbar
- Sticky header with backdrop blur
- Mobile hamburger menu
- Smooth scroll navigation
- Multiple breakpoint designs

### Footer
- Multi-column layout
- Social media links
- Extensive documentation and product links
- Legal links

## 🛠️ Technologies Used

- **Framework**: Next.js 15.5
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI**: React 19
- **Icons**: Inline SVG components

## 📦 Building for Production

```bash
npm run build
npm start
```

## 🎓 Skills Developed

By cloning Bolna's landing page, I practiced:

- **Component Architecture**: Breaking down a complex page into reusable components
- **State Management**: Managing tabs, audio playback state
- **Responsive Design**: Mobile, tablet, desktop layouts
- **CSS Animations**: Scroll animations, hover effects, transitions
- **TypeScript**: Type-safe component props and state
- **Next.js Routing**: App Router, layouts, page structure
- **Git**: Version control, commits, project management

## 📝 License

This is a **learning/educational clone only**. All rights to the original design, content, and branding belong to Bolna.

## 🙏 Credits

- **Original Design & Content**: [Bolna](https://www.bolna.ai) - YC-backed Voice AI platform
- **Purpose**: Educational learning project to understand modern web development
- **Respect**: Built with admiration for Bolna's great work, purely to learn from it
