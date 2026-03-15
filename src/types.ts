/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type LogType = 'LOGIN' | 'FILE' | 'NETWORK' | 'SYSTEM';
export type Severity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface LogEntry {
  id: string;
  timestamp: string;
  type: LogType;
  message: string;
  source: string;
  status: 'SUCCESS' | 'FAILURE' | 'WARNING';
}

export interface Threat {
  id: string;
  timestamp: string;
  type: string;
  description: string;
  severity: Severity;
  status: 'ACTIVE' | 'MITIGATED' | 'IGNORED';
}

export interface FileStatus {
  path: string;
  lastHash: string;
  currentHash: string;
  lastChecked: string;
  status: 'SECURE' | 'MODIFIED' | 'NEW';
}

export interface PortStatus {
  port: number;
  service: string;
  status: 'OPEN' | 'CLOSED';
}

export interface SecurityStats {
  totalLogs: number;
  activeThreats: number;
  failedLogins: number;
  weakPasswords: number;
  fileChanges: number;
}
