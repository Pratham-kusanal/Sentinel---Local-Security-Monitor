/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LogEntry, Threat, FileStatus, PortStatus, Severity } from '../types';

// Simple hash function for simulation
export const generateHash = (content: string): string => {
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0; // Convert to 32bit integer
  }
  return hash.toString(16);
};

export const MOCK_LOGS: LogEntry[] = [
  { id: '1', timestamp: '2026-03-15 10:00:05', type: 'LOGIN', message: 'Successful login for user: admin', source: '127.0.0.1', status: 'SUCCESS' },
  { id: '2', timestamp: '2026-03-15 10:05:12', type: 'FILE', message: 'Accessed /etc/shadow', source: 'system-process', status: 'WARNING' },
  { id: '3', timestamp: '2026-03-15 10:10:45', type: 'LOGIN', message: 'Failed login attempt for user: root', source: '192.168.1.50', status: 'FAILURE' },
  { id: '4', timestamp: '2026-03-15 10:10:47', type: 'LOGIN', message: 'Failed login attempt for user: root', source: '192.168.1.50', status: 'FAILURE' },
  { id: '5', timestamp: '2026-03-15 10:10:49', type: 'LOGIN', message: 'Failed login attempt for user: root', source: '192.168.1.50', status: 'FAILURE' },
  { id: '6', timestamp: '2026-03-15 11:00:00', type: 'NETWORK', message: 'Port scan detected from internal network', source: '192.168.1.105', status: 'WARNING' },
  { id: '7', timestamp: '2026-03-15 11:15:22', type: 'SYSTEM', message: 'Kernel update completed', source: 'system-update', status: 'SUCCESS' },
];

export const MOCK_THREATS: Threat[] = [
  { id: 't1', timestamp: '2026-03-15 10:10:50', type: 'Brute Force', description: 'Multiple failed login attempts detected for user "root" from 192.168.1.50', severity: 'HIGH', status: 'ACTIVE' },
  { id: 't2', timestamp: '2026-03-15 11:00:05', type: 'Port Scan', description: 'Sequential port access attempts detected from 192.168.1.105', severity: 'MEDIUM', status: 'ACTIVE' },
];

export const MOCK_FILES: FileStatus[] = [
  { path: '/etc/passwd', lastHash: 'a1b2c3d4', currentHash: 'a1b2c3d4', lastChecked: '2026-03-15 09:00:00', status: 'SECURE' },
  { path: '/etc/shadow', lastHash: 'e5f6g7h8', currentHash: 'i9j0k1l2', lastChecked: '2026-03-15 10:05:00', status: 'MODIFIED' },
  { path: '/var/log/auth.log', lastHash: 'm3n4o5p6', currentHash: 'm3n4o5p6', lastChecked: '2026-03-15 11:00:00', status: 'SECURE' },
];

export const COMMON_PORTS: PortStatus[] = [
  { port: 21, service: 'FTP', status: 'CLOSED' },
  { port: 22, service: 'SSH', status: 'OPEN' },
  { port: 80, service: 'HTTP', status: 'OPEN' },
  { port: 443, service: 'HTTPS', status: 'OPEN' },
  { port: 3306, service: 'MySQL', status: 'CLOSED' },
  { port: 8080, service: 'HTTP-Proxy', status: 'CLOSED' },
];

export const analyzePassword = (password: string) => {
  const suggestions = [];
  let score = 0;

  if (password.length >= 8) score++;
  else suggestions.push('Password should be at least 8 characters long.');

  if (/[A-Z]/.test(password)) score++;
  else suggestions.push('Add uppercase letters.');

  if (/[a-z]/.test(password)) score++;
  else suggestions.push('Add lowercase letters.');

  if (/[0-9]/.test(password)) score++;
  else suggestions.push('Add numbers.');

  if (/[^A-Za-z0-9]/.test(password)) score++;
  else suggestions.push('Add special characters.');

  let strength: Severity = 'LOW';
  if (score >= 5) strength = 'LOW'; // Low risk
  else if (score >= 3) strength = 'MEDIUM';
  else strength = 'HIGH'; // High risk (weak password)

  return { score, strength, suggestions };
};
