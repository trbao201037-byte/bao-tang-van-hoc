import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import type { Img } from '../data/content';

interface ArchivalImageProps {
  image: Img;
  aspectClass?: string;
  tiltOnHover?: boolean;
  className?: string;
  frameStyle?: 'plate' | 'book';
  fit?: 'cover' | 'contain';
}

export function ArchivalImage({
  image,
  aspectClass = 'aspect-[4/3]',
  tiltOnHover = false,
  className = '',
  frameStyle = 'plate',
  fit = 'cover',
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!tiltOnHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 7,
      rotateY: x * 8,
    });
  };

  const handleMouseLeave = () => {
    if (!tiltOnHover) return;
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const isPlate = frameStyle === 'plate';

  return (
    <figure className={`group ${className}`}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={
          tiltOnHover
            ? {
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
              }
            : undefined
        }
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        style={{ transformPerspective: 900 }}
        className={`relative overflow-hidden ${aspectClass} ${
          isPlate
            ? 'bg-[#EAE3D2] p-2.5 sm:p-3 border border-[#D4CBB8] shadow-[0_12px_30px_-14px_rgba(28,25,23,0.22)]'
            : 'bg-[#EBE4D3] p-2 border border-[#D7CEBA]'
        }`}
      >
        {/* Subtle archival corner photo mounts for museum plate */}
        {isPlate && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-[#8B1E1E]/45 z-10"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 right-1.5 w-3 h-3 border-t border-r border-[#8B1E1E]/45 z-10"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1.5 left-1.5 w-3 h-3 border-b border-l border-[#8B1E1E]/45 z-10"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-[#8B1E1E]/45 z-10"
            />
          </>
        )}

        <div className="relative w-full h-full overflow-hidden bg-[#DFD7C6]">
          {!hasError && image.src ? (
            <img
              src={image.src}
              alt={image.caption}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className={`w-full h-full ${
                fit === 'contain'
                  ? 'object-contain'
                  : 'object-cover transition-transform duration-500 group-hover:scale-[1.03]'
              }`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center px-4 text-center bg-gradient-to-br from-[#E6DFCF] via-[#DDD5C3] to-[#D4CAB4] text-[#57534E]">
              <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
                className="mb-2 opacity-55 text-[#786D5D]"
              >
                <rect
                  x="4"
                  y="6"
                  width="28"
                  height="24"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <circle cx="12.5" cy="14" r="2.2" stroke="currentColor" strokeWidth="1.25" />
                <path
                  d="M6.5 26L14 18.5L19.5 23.5L23.5 19.5L29.5 26"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-serif italic text-sm tracking-wide text-[#44403C]">
                Ảnh chưa có
              </span>
            </div>
          )}
        </div>
      </motion.div>

      <figcaption className="mt-2.5 text-xs sm:text-[13px] text-[#57534E] font-sans leading-relaxed text-center">
        {image.source && image.source.trim() !== ''
          ? `${image.caption} - Nguồn: ${image.source}`
          : image.caption}
      </figcaption>
    </figure>
  );
}
