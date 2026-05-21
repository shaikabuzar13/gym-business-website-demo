import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MagneticButton } from './MagneticButton';

const TrainerCard = ({ 
  name, 
  role, 
  specialty, 
  experience, 
  clients, 
  certification, 
  accentColor, 
  stats,
  bio 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const gradientColors = {
    red: 'from-red-900/80 via-red-800/60 to-red-900/20',
    emerald: 'from-emerald-900/80 via-emerald-800/60 to-emerald-900/20',
    gold: 'from-amber-900/80 via-amber-800/60 to-amber-900/20'
  };

  const getGradient = () => {
    if (accentColor === '#e8003d') return gradientColors.red;
    if (accentColor === '#059669') return gradientColors.emerald;
    if (accentColor === '#c9a84c') return gradientColors.gold;
    return gradientColors.red;
  };

  return (
    <motion.div
      className="relative h-[560px] w-full overflow-hidden rounded-2xl cursor-pointer group"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Photo Area */}
      <div className="relative h-[380px] bg-gradient-to-b dark:from-gray-900 dark:to-gray-800">
        {/* Background Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-b ${getGradient()}`}></div>
        
        {/* Circular Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="5" cy="5" r="0.5" fill="white"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Athletic Silhouette */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg 
            width="200" 
            height="200" 
            viewBox="0 0 200 200" 
            className="opacity-30"
            fill="white"
          >
            <path d="M100 40 C120 40 140 50 150 70 C160 90 160 110 150 130 C140 150 120 160 100 160 C80 160 60 150 50 130 C40 110 40 90 50 70 C60 50 80 40 100 40 Z" />
            <rect x="80" y="60" width="40" height="80" rx="20" />
            <rect x="70" y="100" width="20" height="40" rx="10" />
            <rect x="110" y="100" width="20" height="40" rx="10" />
            <rect x="60" y="120" width="30" height="40" rx="15" />
            <rect x="110" y="120" width="30" height="40" rx="15" />
          </svg>
        </div>

        {/* Certification Badge */}
        <div className="absolute top-4 right-4">
          <div className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white border border-white/20">
            {certification}
          </div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-[160px] bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      </div>

      {/* Info Area */}
      <div className="relative h-[180px] bg-card dark:bg-gray-900 border-t border-border dark:border-gray-800">
        <div className="p-6">
          <h3 className="font-display text-2xl text-white tracking-[1px]">{name}</h3>
          <p className="font-heading text-xs text-red-500 tracking-[3px] uppercase mt-1">
            {role}
          </p>
          
          {/* Stats Row */}
          <div className="mt-4 pt-4 border-t border-border dark:border-gray-800">
            <div className="flex justify-between items-center">
              <div className="text-center">
                <div className="font-display text-lg text-white">{experience}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-[1px]">Experience</div>
              </div>
              <div className="text-center">
                <div className="font-display text-lg text-white">{clients}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-[1px]">Clients</div>
              </div>
              <div className="text-center">
                <div className="font-display text-lg text-white">{certification.split(' ')[0]}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-[1px]">Certified</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hover Overlay */}
      <motion.div
        className="absolute inset-0 bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center text-center p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-md">
          <h3 className="font-display text-3xl text-white mb-2 tracking-[1px]">{name}</h3>
          <p className="font-heading text-sm text-red-500 tracking-[3px] uppercase mb-4">
            {role}
          </p>
          <p className="text-sm text-white/80 mb-6 leading-relaxed">
            {bio}
          </p>
          
          {/* Social Buttons */}
          <div className="flex gap-3 mb-8 justify-center">
            {['IG', 'YT', 'FB'].map((platform) => (
              <button
                key={platform}
                className="w-10 h-10 border border-white/30 rounded-lg flex items-center justify-center text-white text-xs hover:bg-white hover:text-black transition-all duration-200"
              >
                {platform}
              </button>
            ))}
          </div>

          {/* Book Session Button */}
          <MagneticButton
            className="bg-white text-black px-8 py-3 rounded-full font-heading text-sm tracking-[2px] uppercase hover:bg-gray-100 transition-colors"
          >
            Book Session
          </MagneticButton>
        </div>
      </motion.div>
    </motion.div>
  );
};

export { TrainerCard };