/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { Shield, AlertTriangle, Activity, Lock, FileWarning, Search } from 'lucide-react';

const threatData = [
  { name: 'Mon', threats: 2 },
  { name: 'Tue', threats: 5 },
  { name: 'Wed', threats: 3 },
  { name: 'Thu', threats: 8 },
  { name: 'Fri', threats: 4 },
  { name: 'Sat', threats: 1 },
  { name: 'Sun', threats: 2 },
];

const typeData = [
  { name: 'Brute Force', value: 45 },
  { name: 'Port Scan', value: 25 },
  { name: 'File Change', value: 20 },
  { name: 'Unauthorized', value: 10 },
];

const COLORS = ['#f43f5e', '#f59e0b', '#3b82f6', '#8b5cf6'];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Threats', value: '2', icon: <AlertTriangle className="w-5 h-5" />, color: 'text-rose-600', bg: 'bg-rose-50' },
          { label: 'Failed Logins', value: '12', icon: <Lock className="w-5 h-5" />, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'System Health', value: '94%', icon: <Shield className="w-5 h-5" />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Logs Analyzed', value: '1,284', icon: <Activity className="w-5 h-5" />, color: 'text-blue-600', bg: 'bg-blue-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-zinc-200 rounded-xl p-4 flex items-center gap-4 shadow-sm">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-medium text-zinc-500">{stat.label}</p>
              <h3 className="text-xl font-bold text-zinc-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white border border-zinc-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold text-zinc-900">Threat Detection Trend</h3>
              <p className="text-xs text-zinc-500">Weekly security incidents overview</p>
            </div>
            <select className="text-xs border border-zinc-200 rounded-lg px-2 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={threatData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#71717a' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#71717a' }} 
                />
                <Tooltip 
                  cursor={{ fill: '#f4f4f5' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: '12px' }}
                />
                <Bar dataKey="threats" fill="#18181b" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distribution Chart */}
        <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-zinc-900 mb-6">Threat Distribution</h3>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={typeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {typeData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-zinc-600">{item.name}</span>
                </div>
                <span className="font-bold text-zinc-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-zinc-900">Critical Security Alerts</h3>
          <button className="text-xs text-zinc-500 hover:text-zinc-900 font-medium">View All Alerts</button>
        </div>
        <div className="divide-y divide-zinc-100">
          {[
            { type: 'Brute Force', desc: 'Multiple failed logins from 192.168.1.50', time: '10 mins ago', severity: 'HIGH' },
            { type: 'File Integrity', desc: 'Unauthorized modification of /etc/shadow', time: '1 hour ago', severity: 'CRITICAL' },
            { type: 'Port Scan', desc: 'Internal network scan detected from 192.168.1.105', time: '3 hours ago', severity: 'MEDIUM' },
          ].map((alert, i) => (
            <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-zinc-50/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${
                  alert.severity === 'CRITICAL' ? 'bg-rose-100 text-rose-600' :
                  alert.severity === 'HIGH' ? 'bg-orange-100 text-orange-600' : 'bg-amber-100 text-amber-600'
                }`}>
                  <FileWarning className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-900">{alert.type}</h4>
                  <p className="text-xs text-zinc-500">{alert.desc}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  alert.severity === 'CRITICAL' ? 'bg-rose-100 text-rose-700' :
                  alert.severity === 'HIGH' ? 'bg-orange-100 text-orange-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {alert.severity}
                </span>
                <p className="text-[10px] text-zinc-400 mt-1">{alert.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
