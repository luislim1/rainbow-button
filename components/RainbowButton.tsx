'use client';

import { ShoppingCart } from 'lucide-react';
import { useState } from 'react';

interface RainbowButtonProps {
  onClick?: () => void;
  className?: string;
}

export default function RainbowButton({ onClick, className = '' }: RainbowButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <style jsx global>{`
        @keyframes rainbow-rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
      <div className="inline-block relative p-[3px] rounded-lg" style={{
        background: `conic-gradient(
          from 0deg,
          #ff0000,
          #ff7f00,
          #ffff00,
          #00ff00,
          #0000ff,
          #4b0082,
          #9400d3,
          #ff0000
        )`,
        animation: 'rainbow-rotate 3s linear infinite',
      }}>
        <button
          onClick={onClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`
            relative
            px-8 py-4
            font-semibold text-lg
            rounded-lg
            transition-all duration-300
            transform ${isHovered ? 'scale-105' : 'scale-100'}
            flex items-center justify-center gap-3
            w-full h-full
            ${className}
          `}
          style={{
            background: 'white',
            color: '#1a1a1a',
          }}
        >
          <ShoppingCart size={20} />
          <span>Buy Now</span>
        </button>
      </div>
    </>
  );
}
