import React from 'react';
import { motion } from 'framer-motion';

export type MascotMood = 'happy' | 'thinking' | 'celebrate' | 'alert';

interface MascotPixelProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
}

/**
 * น้องพิกเซล (Nong Pixel) — Original geometric origami owl-bot mascot for WebCraft Studio.
 */
export const MascotPixel: React.FC<MascotPixelProps> = ({
  mood = 'happy',
  size = 56,
  className = '',
}) => {
  const accentFill =
    mood === 'celebrate'
      ? '#13795B'
      : mood === 'alert'
        ? '#E54D2E'
        : mood === 'thinking'
          ? '#2554C7'
          : '#E59A1B';

  return (
    <motion.div
      className={`inline-flex items-center justify-center select-none ${className}`}
      animate={
        mood === 'celebrate'
          ? { y: [0, -7, 0], rotate: [0, -5, 5, 0] }
          : mood === 'thinking'
            ? { rotate: [0, -4, 4, 0] }
            : { y: [0, -3, 0] }
      }
      transition={{
        duration: mood === 'celebrate' ? 0.9 : 2.6,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 80" width={size} height={size} fill="none">
        {/* Origami Owl Ears */}
        <polygon points="16,24 24,8 34,20" fill={accentFill} stroke="#18181B" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="64,24 56,8 46,20" fill={accentFill} stroke="#18181B" strokeWidth="3" strokeLinejoin="round" />

        {/* Main Head / Chassis */}
        <rect
          x="12"
          y="18"
          width="56"
          height="48"
          rx="16"
          fill="#FBF9F4"
          stroke="#18181B"
          strokeWidth="3.5"
        />

        {/* Visor Screen */}
        <rect x="19" y="27" width="42" height="22" rx="9" fill="#18181B" />

        {/* Expressive Eyes */}
        {mood === 'celebrate' ? (
          <>
            <path d="M27 39 L31 35 L35 39" stroke="#FBF9F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M45 39 L49 35 L53 39" stroke="#FBF9F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : mood === 'thinking' ? (
          <>
            <circle cx="31" cy="38" r="4" fill="#60A5FA" />
            <rect x="44" y="36" width="10" height="4" rx="2" fill="#60A5FA" />
          </>
        ) : (
          <>
            <circle cx="31" cy="38" r="4.2" fill="#FBF9F4" />
            <circle cx="32.2" cy="37" r="1.6" fill={accentFill} />
            <circle cx="49" cy="38" r="4.2" fill="#FBF9F4" />
            <circle cx="50.2" cy="37" r="1.6" fill={accentFill} />
          </>
        )}

        {/* Geometric Beak / Code Tag Nose */}
        <polygon points="40,51 35,57 45,57" fill="#E54D2E" stroke="#18181B" strokeWidth="2.5" strokeLinejoin="round" />

        {/* Subtle Cheek Pixels */}
        <rect x="18" y="53" width="5" height="3" rx="1.5" fill="#E54D2E" opacity="0.45" />
        <rect x="57" y="53" width="5" height="3" rx="1.5" fill="#E54D2E" opacity="0.45" />

        {/* Little Feet */}
        <path d="M28 66 L28 73 M33 66 L33 73 M47 66 L47 73 M52 66 L52 73" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
};
