# Rainbow Button Component

A beautiful, modern Next.js button component featuring an animated rainbow border that rotates clockwise around the button perimeter.

## Features

- ✨ Animated rainbow border with clockwise rotation
- 🛒 Shopping cart icon from Lucide React
- 🎨 Modern, clean design with hover effects
- 📱 Fully responsive
- ⚡ Built with Next.js 14, TypeScript, and Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/luislim1/rainbow-button.git
cd rainbow-button
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

```tsx
import RainbowButton from '@/components/RainbowButton';

export default function MyPage() {
  return (
    <RainbowButton 
      onClick={() => console.log('Clicked!')} 
    />
  );
}
```

## Technologies

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icon library

## License

MIT
