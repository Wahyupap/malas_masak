"use client";

import React, { useState } from "react";

export function SafeImg({
  src,
  alt,
  className,
  fallbackText,
  fallbackClassName = "bg-primary-container text-on-primary-container",
}: {
  src?: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  fallbackClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className || ""} ${fallbackClassName} flex items-center justify-center font-headline font-bold select-none`}
      >
        {fallbackText ? (
          <span>{fallbackText}</span>
        ) : (
          <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
            restaurant
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
