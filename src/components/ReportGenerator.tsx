/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { FileText, Download, AlertTriangle, Shield, CheckCircle, BarChart3 } from 'lucide-react';
import { ModuleCard } from './ModuleCard';

export const ReportGenerator: React.FC = () => {
  const generateReport = () => {
    // In a real app, this would generate a PDF or CSV
    alert('Security Report Generated! (Simulation: Report would be downloaded as PDF in a real system)');
  };

  return (
    <ModuleCard title="Security Report Generator" icon={<FileText className="w-4 h-4" />}>
      <div className="space-y-4">
        <div className="p-4 border-2 border-dashed border-zinc-100 rounded-xl bg-zinc-50/30 text-center">
          <BarChart3 className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
          <h4 className="text-sm font-bold text-zinc-700">Ready to Generate Report</h4>
          <p className="text-xs text-zinc-400 mt-1 max-w-[200px] mx-auto">
            Compile all detected threats, log analysis, and vulnerability data into a professional report.
          </p>
        </div>

        <div className="space-y-2">
          <h5 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Included Sections</h5>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Threat Summary', icon: <AlertTriangle className="w-3 h-3 text-rose-500" /> },
              { label: 'Vulnerability Analysis', icon: <Shield className="w-3 h-3 text-amber-500" /> },
              { label: 'Log Audit', icon: <FileText className="w-3 h-3 text-zinc-500" /> },
              { label: 'Remediation Plan', icon: <CheckCircle className="w-3 h-3 text-emerald-500" /> },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 p-2 bg-white border border-zinc-100 rounded-lg text-[10px] text-zinc-600">
                {item.icon}
                {item.label}
              </div>
            ))}
          </div>
        </div>

        <button 
          onClick={generateReport}
          className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-sm shadow-emerald-200"
        >
          <Download className="w-4 h-4" />
          GENERATE FULL REPORT
        </button>

        <div className="text-[10px] text-zinc-400 text-center italic">
          Last report generated: Never
        </div>
      </div>
    </ModuleCard>
  );
};
