import React from 'react';
import { cn } from '@/lib/utils';

interface BentoCardProps {
  Icon: string | React.ComponentType<any>;
  name: string;
  description: string;
  href?: string;
  cta?: string;
  background?: React.ReactNode;
  className?: string;
}

export const BentoCard: React.FC<BentoCardProps> = ({
  Icon,
  name,
  description,
  href = "#",
  cta = "Learn more",
  background,
  className,
}) => {
  return (
    <div
      className={cn(
        "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900",
        className
      )}
    >
      {background}
      <div className="pointer-events-none z-10 flex transform-gpu flex-col gap-1 transition-all duration-300 group-hover:-translate-y-1">
        <div className="h-12 w-12 flex items-center justify-center text-3xl">
          {typeof Icon === 'string' ? Icon : <Icon className="h-12 w-12 text-gray-600 dark:text-gray-300" />}
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          {name}
        </h3>
        <p className="max-w-lg text-sm text-gray-600 dark:text-gray-300">
          {description}
        </p>
      </div>
      <div className="pointer-events-none absolute bottom-0 flex w-full translate-y-10 transform-gpu flex-row items-center p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <a
          href={href}
          className="text-xs font-semibold text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
        >
          {cta}
          <svg
            className="ml-2 h-4 w-4"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M5.75 3.5L10.25 8L5.75 12.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
      <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-black/[.03] dark:group-hover:bg-white/[.03]" />
    </div>
  );
};

interface BentoGridProps {
  className?: string;
  children?: React.ReactNode;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ className, children }) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-max grid-cols-1 gap-4 md:grid-cols-4 lg:grid-cols-6",
        className
      )}
    >
      {children}
    </div>
  );
};
