import React from 'react';
import { Sparkles, Phone, Mail, MapPin, Globe } from 'lucide-react';
import { QPLANET_BRAND } from '../../data/brandInfo';

interface QPlanetLogoProps {
  variant?: 'full' | 'compact' | 'badge' | 'header';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showDetails?: boolean;
  className?: string;
}

export const QPlanetLogo: React.FC<QPlanetLogoProps> = ({
  variant = 'full',
  size = 'md',
  showDetails = false,
  className = ''
}) => {
  const sizeMap = {
    sm: { height: 32, iconSize: 'w-7 h-7', textClass: 'text-base', subText: 'text-[9px]' },
    md: { height: 44, iconSize: 'w-10 h-10', textClass: 'text-lg font-black', subText: 'text-[10px]' },
    lg: { height: 60, iconSize: 'w-14 h-14', textClass: 'text-2xl font-black', subText: 'text-xs' },
    xl: { height: 84, iconSize: 'w-20 h-20', textClass: 'text-3xl font-black', subText: 'text-sm' }
  };

  const currentSize = sizeMap[size];

  if (variant === 'badge') {
    return (
      <div className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-yellow-500/20 to-amber-600/10 border border-amber-500/30 ${className}`}>
        <svg className="w-5 h-5 text-amber-400" viewBox="0 0 120 45" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 32C25 31 38 24 55 12C68 4 82 4 95 10C105 15 112 24 116 32" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M2 38L32 38M88 38L118 38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M96 6L98 2L100 6L104 8L100 10L98 14L96 10L92 8L96 6Z" fill="#FBBF24" />
          <path d="M108 14L109 11L110 14L113 15L110 16L109 19L108 16L105 15L108 14Z" fill="#FDE68A" />
        </svg>
        <div className="flex flex-col">
          <span className="font-black text-xs tracking-wider text-amber-400 font-mono">QPLANETCAR</span>
          <span className="text-[9px] text-amber-200/80 font-medium -mt-0.5">Car Care // Trading</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col ${className}`}>
      <div className="flex items-center space-x-3">
        {/* Vector SVG Car Contour & Stars */}
        <div className="relative flex-shrink-0 flex items-center justify-center p-1.5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-black border border-amber-500/30 shadow-lg shadow-amber-500/10">
          <svg className={`${currentSize.iconSize} text-amber-400`} viewBox="0 0 120 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Top Sleek Sports Car Roof Curve */}
            <path d="M8 36C24 35 38 27 56 12C70 2 86 3 98 10C108 16 114 26 117 36" stroke="url(#goldGrad)" strokeWidth="4.5" strokeLinecap="round" />
            {/* Bottom Ground Accent Lines */}
            <path d="M4 44L35 44" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <path d="M85 44L116 44" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            {/* Golden Sparkle Star 1 */}
            <path d="M96 6L98.5 1L101 6L106 8.5L101 11L98.5 16L96 11L91 8.5L96 6Z" fill="#FBBF24" />
            {/* Golden Sparkle Star 2 */}
            <path d="M108 16L109.5 12.5L111 16L114.5 17.5L111 19L109.5 22.5L108 19L104.5 17.5L108 16Z" fill="#FDE68A" />
            <defs>
              <linearGradient id="goldGrad" x1="0" y1="0" x2="120" y2="40" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDE68A" />
                <stop offset="0.45" stopColor="#F59E0B" />
                <stop offset="1" stopColor="#D97706" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Textual Brand */}
        <div>
          <div className="flex items-center space-x-1.5">
            <h1 className={`${currentSize.textClass} tracking-tight font-black font-sans uppercase bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent`}>
              QPLANETCAR
            </h1>
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-widest hidden sm:inline-block">
              Qatar
            </span>
          </div>
          <div className="flex items-center space-x-1 text-slate-300">
            <span className="w-2.5 h-0.5 bg-amber-400 rounded-full inline-block"></span>
            <p className={`${currentSize.subText} uppercase font-bold tracking-widest text-slate-300`}>
              Car Care <span className="text-amber-400">//</span> Trading
            </p>
          </div>
        </div>
      </div>

      {/* Optional Full Details Banner (for printouts, admin header & invoices) */}
      {showDetails && (
        <div className="mt-3 pt-3 border-t border-amber-500/20 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <Phone className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
            <span>{QPLANET_BRAND.phone1} • {QPLANET_BRAND.phone2}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
            <span>{QPLANET_BRAND.email}</span>
          </div>
          <div className="flex items-start space-x-2 sm:col-span-2">
            <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
            <span>{QPLANET_BRAND.address}, {QPLANET_BRAND.district}, {QPLANET_BRAND.city}</span>
          </div>
        </div>
      )}
    </div>
  );
};
