import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MenuItem, ThemeMode } from '../types';

interface MenuItemCardProps {
  item: MenuItem;
  index: number;
  theme: ThemeMode;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  index,
  theme,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const isDark = theme === 'dark';

  return (
    <motion.article
      id={`menu-card-${item.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
      className={`group relative rounded-2xl overflow-hidden transition-all duration-400 flex flex-col h-full border ${
        isDark
          ? 'bg-[#152642]/65 hover:bg-[#152642]/80 border-[#D97736]/20 hover:border-[#D97736]/50 shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          : 'bg-white/70 hover:bg-white/90 border-[#D97736]/20 hover:border-[#D97736]/45 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_rgba(217,119,54,0.12)]'
      } backdrop-blur-md transform hover:-translate-y-1.5`}
    >
      {/* Image container with gentle hover zoom */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200/20">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 ${
            imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        />

        {/* Subtle overlay gradient on image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* French badge in image corner */}
        {item.frenchName && (
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/50 text-[#C4E8D1] border border-white/10 backdrop-blur-sm">
            {item.frenchName}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between">
        <div>
          {/* Item Name */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h4
              className={`font-cormorant text-2xl sm:text-3xl font-semibold leading-tight group-hover:text-[#D97736] transition-colors ${
                isDark ? 'text-[#FAF7F2]' : 'text-[#0E1B2F]'
              }`}
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {item.name}
            </h4>
          </div>

          {/* Description */}
          <p
            className={`text-sm sm:text-base leading-relaxed mb-4 font-light ${
              isDark ? 'text-neutral-300' : 'text-[#334458]'
            }`}
          >
            {item.description}
          </p>
        </div>

        {/* Artisan Ingredient / Process Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="pt-3 border-t border-[#D97736]/15 flex flex-wrap items-center gap-1.5">
            {item.tags.map((tag, tagIdx) => (
              <span
                key={tagIdx}
                className={`text-[11px] px-2.5 py-0.5 rounded-md font-medium tracking-wide uppercase ${
                  isDark
                    ? 'bg-white/5 text-[#C4E8D1] border border-white/5'
                    : 'bg-[#D97736]/10 text-[#B85D22] border border-[#D97736]/15'
                }`}
                style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
};
