import React from 'react';
import { QATAR_PLATE_TYPES } from '../../data/brandInfo';

interface QatarPlateBadgeProps {
  plate: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  typeId?: string;
  className?: string;
}

export const QatarPlateBadge: React.FC<QatarPlateBadgeProps> = ({
  plate,
  size = 'md',
  typeId = 'private_standard',
  className = ''
}) => {
  if (!plate) {
    return <span className="text-xs text-slate-500 font-mono italic">No Plate</span>;
  }

  // Detect if plate is Qatar or has type prefix
  const cleanPlate = plate.replace(/^(QATAR|QAT|DXB|KSA|UAE|KWT|OMN|BAH)\s*[-:]?\s*/i, '').trim() || plate;
  const isSpecial = plate.toLowerCase().includes('special') || typeId === 'special_edition';
  const isClassic = plate.toLowerCase().includes('classic') || typeId === 'classic';
  const isGCC = plate.includes('DXB') || plate.includes('KSA') || plate.includes('UAE') || plate.includes('KWT');

  const sizeClasses = {
    xs: 'h-6 px-1.5 text-[10px]',
    sm: 'h-7 px-2 text-xs',
    md: 'h-8 px-2.5 text-xs sm:text-sm',
    lg: 'h-10 px-3 text-sm sm:text-base'
  };

  const maroonColor = '#8A1538'; // Qatar Flag Maroon

  return (
    <div 
      className={`inline-flex items-stretch rounded-lg border-2 shadow-sm select-none font-mono tracking-wider transition-transform ${sizeClasses[size]} ${className} ${
        isClassic 
          ? 'bg-[#1e070e] border-amber-500/80 text-amber-300'
          : isSpecial
            ? 'bg-[#8A1538] border-amber-400 text-white'
            : 'bg-white border-slate-800 text-slate-950'
      }`}
      style={{
        boxShadow: '0 2px 8px rgba(0,0,0,0.25)'
      }}
    >
      {/* Left Qatar Maroon Panel with Coat of Arms & "قطر / QATAR" */}
      <div 
        className={`flex flex-col justify-center items-center px-1.5 -my-[2px] -ml-[2px] rounded-l-md text-white font-sans ${
          isClassic ? 'bg-amber-600 text-slate-950' : 'bg-[#8A1538]'
        }`}
        style={{
          borderRight: '1.5px solid rgba(0,0,0,0.3)',
          minWidth: size === 'lg' ? '46px' : size === 'sm' || size === 'xs' ? '28px' : '34px'
        }}
      >
        <span className="text-[7px] sm:text-[8px] font-black leading-none uppercase tracking-tighter">
          {isGCC ? 'GCC' : 'QATAR'}
        </span>
        <span className="text-[8px] sm:text-[9px] font-bold leading-none mt-0.5">
          {isGCC ? 'خليج' : 'قطر'}
        </span>
      </div>

      {/* Main Plate Number Digits */}
      <div className="flex items-center justify-center px-2 font-black tracking-widest font-mono">
        {cleanPlate}
      </div>
    </div>
  );
};
