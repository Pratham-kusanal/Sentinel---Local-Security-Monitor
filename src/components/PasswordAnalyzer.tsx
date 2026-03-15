/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Key, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { ModuleCard } from './ModuleCard';
import { analyzePassword } from '../lib/securityService';

export const PasswordAnalyzer: React.FC = () => {
  const [password, setPassword] = useState('');
  const [result, setResult] = useState<ReturnType<typeof analyzePassword> | null>(null);

  useEffect(() => {
    if (password) {
      setResult(analyzePassword(password));
    } else {
      setResult(null);
    }
  }, [password]);

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case 'LOW': return 'text-emerald-600';
      case 'MEDIUM': return 'text-amber-600';
      case 'HIGH': return 'text-rose-600';
      default: return 'text-zinc-400';
    }
  };

  const getStrengthBg = (strength: string) => {
    switch (strength) {
      case 'LOW': return 'bg-emerald-600';
      case 'MEDIUM': return 'bg-amber-600';
      case 'HIGH': return 'bg-rose-600';
      default: return 'bg-zinc-200';
    }
  };

  return (
    <ModuleCard title="Password Strength Analyzer" icon={<Key className="w-4 h-4" />}>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-zinc-500 mb-1">Test Password</label>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-500"
            placeholder="Enter a password to analyze..."
          />
        </div>

        {result && (
          <div className="space-y-3 animate-in fade-in slide-in-from-top-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-600">Security Risk:</span>
              <span className={`text-xs font-bold ${getStrengthColor(result.strength)}`}>
                {result.strength === 'LOW' ? 'LOW RISK (STRONG)' : 
                 result.strength === 'MEDIUM' ? 'MEDIUM RISK' : 'HIGH RISK (WEAK)'}
              </span>
            </div>
            
            <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${getStrengthBg(result.strength)}`}
                style={{ width: `${(result.score / 5) * 100}%` }}
              />
            </div>

            <div className="space-y-1.5">
              <h4 className="text-[10px] uppercase tracking-wider font-bold text-zinc-400">Suggestions</h4>
              {result.suggestions.length > 0 ? (
                <ul className="space-y-1">
                  {result.suggestions.map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-zinc-600">
                      <AlertCircle className="w-3 h-3 text-amber-500" />
                      {s}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex items-center gap-2 text-xs text-emerald-600">
                  <CheckCircle2 className="w-3 h-3" />
                  Password meets all complexity requirements.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </ModuleCard>
  );
};
