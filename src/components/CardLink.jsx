import React from 'react';
import { ChevronRightIcon } from './Icons';

export default function CardLink({ href, bgClass, borderClass, iconBg, IconComponent, iconColor, title, subtitle }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex items-center justify-between p-4 sm:p-5 rounded-3xl backdrop-blur-xl bg-white/75 border border-white/90 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-0.5 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 cursor-pointer`}
    >
      <div className="flex items-center space-x-4">
        {/* Icon container */}
        <div className={`flex items-center justify-center w-12 h-12 rounded-full ${iconBg || "bg-bg-middle"} ${iconColor || "text-primary"} shadow-inner shrink-0 group-hover:scale-105 transition-transform duration-300`}>
          <IconComponent className="w-5 h-5" />
        </div>
        
        {/* Text */}
        <div className="flex flex-col text-left">
          <span className="font-bold text-text-primary text-[15px] sm:text-[16px] leading-tight tracking-tight">
            {title}
          </span>
          <span className="text-[13px] text-text-secondary font-medium mt-1">
            {subtitle}
          </span>
        </div>
      </div>

      {/* Chevron right with glow hover */}
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-text-secondary group-hover:bg-primary group-hover:text-white shrink-0 ml-2 transition-all duration-300 shadow-xs">
        <ChevronRightIcon className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-300" />
      </div>
    </a>
  );
}
