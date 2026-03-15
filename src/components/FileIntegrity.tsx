/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FileCode, RefreshCw, ShieldCheck, ShieldAlert, Clock } from 'lucide-react';
import { ModuleCard } from './ModuleCard';
import { MOCK_FILES } from '../lib/securityService';
import { FileStatus } from '../types';

export const FileIntegrity: React.FC = () => {
  const [files, setFiles] = useState<FileStatus[]>(MOCK_FILES);
  const [isScanning, setIsScanning] = useState(false);

  const runCheck = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      // In a real app, we'd re-calculate hashes here
    }, 1500);
  };

  return (
    <ModuleCard title="File Integrity Checker" icon={<FileCode className="w-4 h-4" />}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-xs text-zinc-500">Monitoring critical system configuration files.</p>
          <button 
            onClick={runCheck}
            disabled={isScanning}
            className="flex items-center gap-1.5 px-2 py-1 bg-zinc-100 hover:bg-zinc-200 rounded text-[10px] font-bold text-zinc-600 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3 h-3 ${isScanning ? 'animate-spin' : ''}`} />
            CHECK NOW
          </button>
        </div>

        <div className="space-y-2">
          {files.map((file) => (
            <div key={file.path} className="p-3 border border-zinc-100 rounded-lg bg-zinc-50/50 flex items-center justify-between group hover:border-zinc-200 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${file.status === 'SECURE' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  {file.status === 'SECURE' ? <ShieldCheck className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-700 font-mono">{file.path}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-zinc-400 font-mono">HASH: {file.currentHash}</span>
                    <span className="text-[10px] text-zinc-300">|</span>
                    <div className="flex items-center gap-1 text-[10px] text-zinc-400">
                      <Clock className="w-2.5 h-2.5" />
                      {file.lastChecked.split(' ')[1]}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  file.status === 'SECURE' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                }`}>
                  {file.status}
                </span>
                {file.status === 'MODIFIED' && (
                  <p className="text-[9px] text-rose-500 mt-1 font-medium italic">Integrity Violation!</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="p-2 bg-zinc-900 rounded-lg text-white text-[10px]">
          <p className="font-mono opacity-80 leading-relaxed">
            <span className="text-emerald-400">$</span> fchecker --verify /etc/shadow<br/>
            <span className="text-rose-400">WARNING:</span> Hash mismatch detected for /etc/shadow<br/>
            Expected: e5f6g7h8 | Found: i9j0k1l2
          </p>
        </div>
      </div>
    </ModuleCard>
  );
};
