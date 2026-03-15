/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, Lock, Unlock, AlertTriangle } from 'lucide-react';
import { ModuleCard } from './ModuleCard';

export const LoginSimulator: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' | 'warning' } | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;

    if (username === 'admin' && password === 'password123') {
      setMessage({ text: 'Login Successful!', type: 'success' });
      setAttempts(0);
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      
      if (newAttempts >= 3) {
        setIsLocked(true);
        setMessage({ text: 'Account Locked: Too many failed attempts (Brute-force detected)', type: 'error' });
      } else {
        setMessage({ text: `Invalid credentials. Attempt ${newAttempts}/3`, type: 'warning' });
      }
    }
  };

  const reset = () => {
    setAttempts(0);
    setIsLocked(false);
    setMessage(null);
    setUsername('');
    setPassword('');
  };

  return (
    <ModuleCard title="Login Authentication Simulator" icon={<Shield className="w-4 h-4" />}>
      <form onSubmit={handleLogin} className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-zinc-500 mb-1">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isLocked}
            className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-500 disabled:bg-zinc-50"
            placeholder="admin"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-500 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLocked}
            className="w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-500 disabled:bg-zinc-50"
            placeholder="••••••••"
          />
        </div>
        <button
          type="submit"
          disabled={isLocked}
          className="w-full py-2 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors disabled:bg-zinc-300"
        >
          {isLocked ? 'Account Locked' : 'Login'}
        </button>
        
        {message && (
          <div className={`mt-3 p-3 rounded-lg flex items-start gap-2 text-xs ${
            message.type === 'success' ? 'bg-emerald-50 text-emerald-700' :
            message.type === 'error' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'
          }`}>
            {message.type === 'success' ? <Unlock className="w-4 h-4 shrink-0" /> : 
             message.type === 'error' ? <AlertTriangle className="w-4 h-4 shrink-0" /> : 
             <Lock className="w-4 h-4 shrink-0" />}
            {message.text}
          </div>
        )}

        {isLocked && (
          <button
            type="button"
            onClick={reset}
            className="w-full text-xs text-zinc-500 hover:text-zinc-900 underline mt-2"
          >
            Reset Simulation
          </button>
        )}
      </form>
    </ModuleCard>
  );
};
