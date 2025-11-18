# WebShell

A modern, web-based shell interface built with React, TypeScript, and Vite.

## Overview

WebShell is a web-based interface designed to work with QuickShell runtime. It provides a clean, modern UI for system monitoring, media player controls, workspace management, and notifications.

## Features

- **System Monitoring**: CPU and RAM usage display
- **Media Player Controls**: Integration for playback control and metadata display
- **Workspace Management**: Hyprland workspace visualization and switching
- **Notifications**: Visual notification system
- **Volume Control**: Audio volume monitoring and adjustment
- **Date/Time Display**: Real-time clock with AM/PM indicator
- **Keyboard Layout**: Current keyboard layout indicator

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type-safe development
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first styling
- **styled-components** - CSS-in-JS styling
- **GSAP** - Animation library
- **Lucide React** - Icon library

## Development

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

### Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run prettify` - Format code with Prettier

## QuickShell Integration

This project is designed to integrate with QuickShell runtime. The codebase includes TODO markers where QuickShell bridge calls need to be implemented:

```typescript
// TODO: Replace with QuickShell bridge call
```

These markers indicate where Fabric-specific bridge calls were removed and need to be replaced with QuickShell equivalents.

## Project Structure

```
web-shell/
├── src/
│   ├── components/     # React components
│   ├── @types/         # TypeScript type definitions
│   ├── App.tsx         # Main application component
│   └── main.tsx        # Application entry point
├── public/             # Static assets
├── index.html          # HTML entry point
└── package.json        # Project dependencies
```

## License

[Add your license here]

## Contributing

[Add contribution guidelines here]
