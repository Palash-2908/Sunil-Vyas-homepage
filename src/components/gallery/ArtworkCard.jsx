import React from 'react';
import { Expand } from 'lucide-react';
import { artworkProtectionProps } from '../../lib/utils';

const ArtworkCard = ({
  artwork,
  onClick,
  frameStyle,
  juteLayout = false,
}) => {
  return (
    <div
      className={`
        group
        relative
        cursor-pointer
        overflow-hidden
        ${juteLayout
          ? 'rounded-lg border-0 bg-transparent shadow-none'
          : `
            rounded-lg
            bg-black/5
            border
            border-black/10
            hover:-translate-y-1
            hover:shadow-lg
          `
        }
        transition-all
        duration-300
        artwork-protected
      `}
      style={frameStyle}
      onClick={() => onClick(artwork)}
      onContextMenu={artworkProtectionProps.onContextMenu}
    >
      <img
        src={artwork.image}
        alt={artwork.alt}
        loading="lazy"
        decoding="async"
        {...artworkProtectionProps}
        className={`
          h-full
          w-full
          ${juteLayout ? 'object-cover' : 'object-contain'}
          block
          artwork-protected
        `}
      />

      {/* Hover overlay */}
      <div
        className={`
          absolute
          inset-0
          transition-all
          duration-400
          flex
          items-end
          ${juteLayout
            ? 'bg-black/0 group-hover:bg-black/20'
            : 'bg-black/0 group-hover:bg-black/40'
          }
        `}
      >
        <div
          className={`
            w-full
            translate-y-4
            opacity-0
            transition-all
            duration-300
            group-hover:translate-y-0
            group-hover:opacity-100
            p-4
          `}
        >
          <p className="text-white font-display text-base font-medium leading-snug">
            {artwork.title}
          </p>

          {artwork.year && (
            <p className="text-white/70 text-xs tracking-widest mt-0.5">
              {artwork.year}
            </p>
          )}
        </div>

        <div
          className="
            absolute
            top-3
            right-3
            opacity-0
            transition-opacity
            duration-300
            group-hover:opacity-100
          "
        >
          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Expand className="w-3.5 h-3.5 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkCard;