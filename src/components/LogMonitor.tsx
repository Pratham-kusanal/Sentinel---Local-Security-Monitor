/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Activity, Search, Filter, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { ModuleCard } from './ModuleCard';
import { MOCK_LOGS } from '../lib/securityService';
import { LogEntry } from '../types';

export const LogMonitor: React.FC = () => {
  const [filter, setFilter] = useState('');
  const [logs] = useState<LogEntry[]>(MOCK_LOGS);

  const filteredLogs = logs.filter(log => 
    log.message.toLowerCase().includes(filter.toLowerCase()) ||
    log.type.toLowerCase().includes(filter.toLowerCase()) ||
    log.source.toLowerCase().includes(filter.toLowerCase())
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'SUCCESS': return <CheckCircle className="w-3 h-3 text-emerald-500" />;
      case 'FAILURE': return <AlertCircle className="w-3 h-3 text-rose-500" />;
      case 'WARNING': return <Info className="w-3 h-3 text-amber-500" />;
      default: return null;
    }
  };

  return (
    <ModuleCard title="Log Monitoring System" icon={<Activity className="w-4 h-4" />} className="h-full">
      <div className="space-y-3 flex flex-col h-full">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-500"
            placeholder="Search logs (type, user, IP)..."
          />
        </div>

        <div className="flex-1 overflow-auto border border-zinc-100 rounded-lg bg-zinc-50/30 min-h-[300px]">
          <table className="w-full text-[11px] text-left border-collapse">
            <thead className="sticky top-0 bg-white border-b border-zinc-100 z-10">
              <tr>
                <th className="px-3 py-2 font-bold text-zinc-400 uppercase tracking-wider">Time</th>
                <th className="px-3 py-2 font-bold text-zinc-400 uppercase tracking-wider">Type</th>
                <th className="px-3 py-2 font-bold text-zinc-400 uppercase tracking-wider">Source</th>
                <th className="px-3 py-2 font-bold text-zinc-400 uppercase tracking-wider">Message</th>
                <th className="px-3 py-2 font-bold text-zinc-400 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-white transition-colors">
                  <td className="px-3 py-2 text-zinc-500 font-mono whitespace-nowrap">{log.timestamp.split(' ')[1]}</td>
                  <td className="px-3 py-2">
                    <span className="px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 font-medium">
                      {log.type}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-zinc-600 font-mono">{log.source}</td>
                  <td className="px-3 py-2 text-zinc-700 max-w-[200px] truncate" title={log.message}>{log.message}</td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1.5">
                      {getStatusIcon(log.status)}
                      <span className="text-[10px] font-medium text-zinc-500">{log.status}</span>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-3 py-8 text-center text-zinc-400 italic">
                    No logs matching your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="flex items-center justify-between text-[10px] text-zinc-400 px-1">
          <span>Showing {filteredLogs.length} entries</span>
          <span className="flex items-center gap-1">
            <Filter className="w-3 h-3" />
            Live Monitoring Active
          </span>
        </div>
      </div>
    </ModuleCard>
  );
};
