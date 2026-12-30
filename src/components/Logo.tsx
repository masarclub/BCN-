import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function Logo({ size = 'md', className = '' }: LogoProps) {
  const [hasError, setHasError] = useState(false);
  const { theme } = useAppContext();

  const isLight = theme === 'light';

  // Define size-specific heights for the logo image
  const heights = {
    sm: 'h-8 md:h-9',
    md: 'h-11 md:h-12',
    lg: 'h-14 md:h-16',
    xl: 'h-24 md:h-28',
  };

  const currentHeight = heights[size] || heights.md;

  // Paths to try for the logo image.
  // /logo.png for dark theme, /light-logo.png for light theme.
  const logoSrc = isLight ? '/light-logo.png' : '/logo.png';

  if (!hasError) {
    return (
      <div className={`flex items-center justify-center select-none ${className}`}>
        <img
          src={logoSrc}
          alt="BCN+ MEDIA"
          className={`${currentHeight} w-auto object-contain`}
          onError={() => setHasError(true)}
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  // Fallback styling with nice layout if the image logoSrc is not found
  const fallbackSizes = {
    sm: {
      bcn: 'text-lg',
      plus: 'text-xs -mt-0.5 ml-0.5',
      media: 'text-[5px] tracking-[0.3em] -mt-1',
    },
    md: {
      bcn: 'text-2xl',
      plus: 'text-base -mt-1 ml-0.5',
      media: 'text-[6px] tracking-[0.35em] -mt-1.5',
    },
    lg: {
      bcn: 'text-3xl',
      plus: 'text-xl -mt-1.5 ml-0.5',
      media: 'text-[8px] tracking-[0.4em] -mt-1.5',
    },
    xl: {
      bcn: 'text-5xl',
      plus: 'text-3xl -mt-2.5 ml-1',
      media: 'text-[11px] tracking-[0.45em] -mt-2',
    },
  };

  const fs = fallbackSizes[size] || fallbackSizes.md;

  return (
    <div className={`flex flex-col items-center leading-none select-none font-sans ${className}`} dir="ltr">
      {/* Upper part: BCN + */}
      <div className="flex items-start">
        <span className={`${fs.bcn} font-black tracking-tighter ${isLight ? 'text-slate-900' : 'text-white'}`}>
          BCN
        </span>
        <span className={`${fs.plus} font-black text-[#F2BC06] transition-transform group-hover:scale-110 duration-300`}>
          +
        </span>
      </div>
      {/* Lower part: MEDIA */}
      <span className={`${fs.media} font-black text-[#F2BC06] uppercase text-center w-full mr-[-0.3em] font-mono`}>
        MEDIA
      </span>
    </div>
  );
}


