/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Network, Play, Terminal, Globe, Lock, Unlock } from 'lucide-react';
import { ModuleCard } from './ModuleCard';
import { COMMON_PORTS } from '../lib/securityService';
import { PortStatus } from '../types';

export const PortScanner: React.FC = () => {
  const [ports, setPorts] = useState<PortStatus[]>(COMMON_PORTS);
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);

  const startScan = () => {
    setIsScanning(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <ModuleCard title="Basic Port Scanner (Local Simulation)" icon={<Network className="w-4 h-4" />}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xs font-bold text-zinc-700">Target: localhost (127.0.0.1)</h4>
            <p className="text-[10px] text-zinc-400">Scanning common service ports for vulnerabilities.</p>
          </div>
          <button 
            onClick={startScan}
            disabled={isScanning}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 rounded text-[10px] font-bold text-white transition-colors disabled:bg-zinc-300"
          >
            <Play className="w-3 h-3 fill-current" />
            START SCAN
          </button>
        </div>

        {isScanning && (
          <div className="space-y-1.5 animate-in fade-in">
            <div className="flex justify-between text-[10px] font-medium text-zinc-500">
              <span>Scanning ports...</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1 w-full bg-zinc-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-zinc-900 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          {ports.map((p) => (
            <div key={p.port} className="p-2 border border-zinc-100 rounded-lg bg-zinc-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded ${p.status === 'OPEN' ? 'bg-amber-50 text-amber-600' : 'bg-zinc-100 text-zinc-400'}`}>
                  {p.status === 'OPEN' ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-zinc-700">{p.port}</span>
                  <span className="text-[9px] text-zinc-400 ml-1.5 uppercase tracking-tighter">{p.service}</span>
                </div>
              </div>
              <span className={`text-[9px] font-bold ${p.status === 'OPEN' ? 'text-amber-600' : 'text-zinc-400'}`}>
                {p.status}
              </span>
            </div>
          ))}
        </div>

        <div className="p-2 bg-zinc-100 rounded-lg border border-zinc-200">
          <div className="flex items-center gap-2 mb-1">
            <Terminal className="w-3 h-3 text-zinc-500" />
            <span className="text-[10px] font-bold text-zinc-600">Scan Summary</span>
          </div>
          <p className="text-[10px] text-zinc-500 leading-relaxed">
            Detected <span className="font-bold text-zinc-700">3 open ports</span>. 
            Port 22 (SSH) and 80 (HTTP) are exposed. Ensure SSH is using key-based authentication and HTTP is redirected to HTTPS.
          </p>
        </div>
      </div>
    </ModuleCard>
  );
};
