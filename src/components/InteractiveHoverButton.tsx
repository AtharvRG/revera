// src/components/InteractiveHoverButton.tsx (The Final, Corrected Version)

import { ArrowRight } from "lucide-react";
// THIS IS THE FIX: The import for Link and LinkProps must be inside curly braces.
import { Link, type LinkProps } from "react-router-dom";

interface InteractiveHoverButtonProps extends LinkProps {
  text?: string;
}

export function InteractiveHoverButton({
  text = "Button",
  className,
  ...props
}: InteractiveHoverButtonProps) {
  return (
    <Link
      {...props}
      className={`group relative w-56 cursor-pointer overflow-hidden rounded-full border border-slate-700 bg-slate-100 p-4 text-center font-bold text-slate-900 ${className}`}
    >
      <span className="inline-block translate-x-1 transition-all duration-300 group-hover:translate-x-20 group-hover:opacity-0">
        {text}
      </span>
      
      <div className="absolute top-0 z-10 flex h-full w-full translate-x-20 items-center justify-center gap-2 text-white opacity-0 transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100">
        <span>{text}</span>
        <ArrowRight />
      </div>

      <div className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 scale-[1] rounded-full bg-slate-900 transition-all duration-300 group-hover:left-[0%] group-hover:top-[0%] group-hover:h-full group-hover:w-full group-hover:translate-y-0 group-hover:scale-[1.8] group-hover:rounded-none group-hover:bg-cyan-600"></div>
    </Link>
  );
}