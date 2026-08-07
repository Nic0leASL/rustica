import React from "react";
import { ClockIcon } from "./Icons";

export default function ServiceCard({ number, title, price, description, duration }) {
  return (
    <div className="group relative catalog-card">
      {/* Top row: Number badge + Title + Price Pill */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="catalog-number-badge">
            {number}
          </div>
          <h3 className="font-bold text-text-primary text-[16px] sm:text-[17px] leading-tight tracking-tight">
            {title}
          </h3>
        </div>

        {/* Highlighted price pill */}
        <span className="catalog-price-tag">
          {price}
        </span>
      </div>

      {/* Description */}
      <p className="text-text-secondary text-[13.5px] leading-relaxed mt-3 mb-3 pl-12 font-normal">
        {description}
      </p>

      {/* Duration Capsule */}
      {duration && duration !== "-" && (
        <div className="pl-12">
          <span className="catalog-duration-capsule">
            <ClockIcon className="w-3.5 h-3.5 text-primary" />
            Duración estimada: {duration}
          </span>
        </div>
      )}
    </div>
  );
}
