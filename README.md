# Theme Switcher 
 
A modern, responsive theme switcher for Next.js applications with support for dark mode, light mode, and automatic system preference detection.

## Features

- 🌙 Dark mode
- ☀️ Light mode
- 🖥️ System theme detection
- ⚡ Built with Next.js and React
- 🎨 Styled with shadcn/ui components
- 🔄 Smooth theme transitions

## Tech Stack

- [Next.js](https://nextjs.org/)
- [next-themes](https://github.com/pacocoursey/next-themes)
- [shadcn/ui](https://ui.shadcn.com/)
- [Lucide React](https://lucide.dev/) (for icons)
- TypeScript

## Installation

1. Clone the repository:
```bash
git clone https://github.com/ejos-ki/theme-switcher.git
cd theme-switcher
```

2. Install dependencies:
```bash
npm install
```

3. Install required packages:
```bash
npm install next-themes lucide-react
```

4. Initialize shadcn/ui:
```bash
npx shadcn@latest init
```

5. Add the button component:
```bash
npx shadcn@latest add button
```

## Usage

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

The theme switcher uses `next-themes` to manage theme state and persists the user's preference in local storage. It automatically detects and applies the system theme preference when set to "system" mode.

## Author

Jeo D. Latorre
