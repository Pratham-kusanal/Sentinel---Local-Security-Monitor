# Sentinel: Local System Security Monitoring and Vulnerability Detection Tool

## Project Overview
Sentinel is a comprehensive cybersecurity simulation tool designed for the "Security Engineer Intern" role. It demonstrates core security engineering concepts including authentication security, intrusion detection, log analysis, file integrity monitoring, and network scanning.

## Folder Structure
```
/
├── src/
│   ├── components/         # UI Modules
│   │   ├── Dashboard.tsx   # Main security overview
│   │   ├── LoginSimulator.tsx # Auth & Brute-force simulation
│   │   ├── PasswordAnalyzer.tsx # Complexity analysis
│   │   ├── LogMonitor.tsx  # System log auditing
│   │   ├── FileIntegrity.tsx # Hash-based monitoring
│   │   ├── PortScanner.tsx # Network service scanning
│   │   └── ReportGenerator.tsx # Audit report compilation
│   ├── lib/
│   │   └── securityService.ts # Core logic & Mock data
│   ├── types.ts            # Data models
│   ├── App.tsx             # Main application entry
│   └── main.tsx            # React mounting
├── metadata.json           # App metadata
└── package.json            # Dependencies
```

## Module Explanations

### 1. Login Authentication Simulator
Simulates a secure login process. It tracks failed attempts and implements a lockout mechanism (3 attempts) to prevent brute-force attacks.
- **Concept**: Authentication Security, Rate Limiting.

### 2. Password Strength Analyzer
Evaluates passwords against complexity rules (length, case, numbers, special characters).
- **Concept**: Credential Security, Policy Enforcement.

### 3. Log Monitoring System
Provides a real-time view of simulated system logs. Users can filter and search logs to identify suspicious patterns.
- **Concept**: Security Auditing, SIEM (Security Information and Event Management).

### 4. File Integrity Checker
Uses simulated cryptographic hashes to detect unauthorized modifications to critical system files like `/etc/shadow`.
- **Concept**: FIM (File Integrity Monitoring), Data Integrity.

### 5. Basic Port Scanner
Simulates a network scan on localhost to identify open services (SSH, HTTP, etc.) that could be potential entry points.
- **Concept**: Vulnerability Assessment, Network Reconnaissance.

### 6. Security Dashboard
Aggregates data from all modules into a visual interface using charts and statistics.
- **Concept**: Security Operations Center (SOC) Visualization.

## Result Analysis
The tool successfully identifies several critical vulnerabilities:
1. **Brute-force Vulnerability**: Detected multiple failed login attempts from a single IP.
2. **Weak Credentials**: Identified passwords that do not meet complexity requirements.
3. **Integrity Breach**: Detected a hash mismatch in the `/etc/shadow` file, indicating unauthorized access.
4. **Exposed Services**: Identified open SSH and HTTP ports on the local system.

## Vulnerability Analysis & Remediation

| Vulnerability | Risk Level | Remediation Recommendation |
|---------------|------------|----------------------------|
| Brute Force   | High       | Implement account lockout (done) and IP-based rate limiting. |
| Weak Password | Medium     | Enforce strong password policies and MFA. |
| File Change   | Critical   | Investigate unauthorized access; restore from backup; harden permissions. |
| Open Ports    | Medium     | Close unnecessary ports; use firewalls (iptables/ufw); use key-based SSH. |

## Use Case
This tool is intended for use by security interns to practice identifying common attack vectors and system misconfigurations in a safe, simulated environment. It serves as a training platform for SOC analysts and security engineers.

## Expected Output
- A visual dashboard showing threat trends.
- Interactive modules for testing security controls.
- A downloadable (simulated) security audit report.
