"use client";

import React, { useState } from 'react';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
}

export default function Tooltip({ text, children }: TooltipProps) {
  const [show, setShow] = useState(false);

  return (
    <span className="relative inline-block">
      <span
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onFocus={() => setShow(true)}
        onBlur={() => setShow(false)}
        className="cursor-pointer text-[#a855f7] hover:text-[#7c3aed] underline decoration-dotted"
        tabIndex={0}
      >
        {children}
      </span>
      {show && (
        <div className="absolute z-50 w-64 bg-[#1a1033] text-[#e0e7ff] p-4 rounded-lg shadow-xl border border-[#374151]/30 -translate-x-1/2 left-1/2 top-full mt-2 text-sm">
          {text}
          <div className="absolute w-3 h-3 bg-[#1a1033] rotate-45 top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-md border-l border-t border-[#374151]/30"></div>
        </div>
      )}
    </span>
  );
}
