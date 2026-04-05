'use client';

import { ReactNode } from 'react';

export interface BreadcrumbItem {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  isActive?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const FolderIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M10 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6H12L10 4Z" />
  </svg>
);

const ChevronRightIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
  </svg>
);

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-sm mb-6">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {index > 0 && (
            <ChevronRightIcon className="w-4 h-4 text-gray-400" />
          )}
          {item.onClick ? (
            <button
              onClick={item.onClick}
              className={`flex items-center gap-1.5 hover:text-blue-600 transition-colors ${
                item.isActive 
                  ? 'text-gray-900 font-medium cursor-default' 
                  : 'text-gray-500'
              }`}
              disabled={item.isActive}
            >
              {item.icon && (
                <span className="text-gray-400 dark:text-gray-500">
                  {item.icon}
                </span>
              )}
              <span>{item.label}</span>
            </button>
          ) : (
            <div className={`flex items-center gap-1.5 ${
              item.isActive 
                ? 'text-gray-900 font-medium' 
                : 'text-gray-500'
            }`}>
              {item.icon && (
                <span className="text-gray-400 dark:text-gray-500">
                  {item.icon}
                </span>
              )}
              <span>{item.label}</span>
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}

export { FolderIcon };
