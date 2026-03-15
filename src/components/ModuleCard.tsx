/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const ModuleCard: React.FC<CardProps> = ({ title, icon, children, className }) => {
  return (
    <div className={cn("bg-white border border-zinc-200 rounded-xl shadow-sm overflow-hidden", className)}>
      <div className="px-4 py-3 border-bottom border-zinc-100 bg-zinc-50/50 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-900 flex items-center gap-2">
          {icon}
          {title}
        </h3>
      </div>
      <div className="p-4">
        {children}
      </div>
    </div>
  );
};
