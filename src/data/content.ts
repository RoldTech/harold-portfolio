// ─────────────────────────────────────────────────────────────
//  EDIT YOUR CONTENT HERE. Everything on the site reads from this file.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Harold',
  identity: 'Cybersecurity Professional | SOC Analyst',
  headline: ['Understanding Systems.', 'Detecting Threats.', 'Building Security.'],
  subtitle: 'SOC Analyst | CompTIA Security+ Certified',
  intro:
    'SOC Analyst at Radenta Technologies Inc. and Computer Science graduate, focused on threat detection, incident response and vulnerability management.',
  summary: [
    'Computer Science graduate working in Security Operations (SOC), passionate about security monitoring, threat detection, and helping organizations identify and respond to potential cyber threats. CompTIA Security+ and ISC2 CC certified, with hands-on experience in cybersecurity tools and development of CentralSOC.',
  ],
  focus: ['Security Operations', 'Threat Detection', 'Incident Response', 'Vulnerability Management', 'Defensive Security'],
}

// Add your real links. Leave a value as '' and the button shows as "link not set".
export const links = {
  resume: '/Harold_Ramirez_Tacastacas_Resume.pdf', // file lives in /public
  linkedin: 'https://www.linkedin.com/in/harold-tacastacas-9a7083241', // e.g. 'https://www.linkedin.com/in/your-handle'
  github: 'https://github.com/RoldTech', // e.g. 'https://github.com/your-handle'
  email: 'haroldtacastacas61@gmail.com', // e.g. 'you@example.com'
}


export const aboutFacts = [
  { k: 'role', v: 'SOC Analyst' },
  { k: 'company', v: 'Radenta Technologies Inc.' },
  { k: 'education', v: 'Computer Science graduate, La Salle University – Ozamiz' },
]

export type Cert = {
  name: string
  issuer: string
  icon: 'shield' | 'lock' | 'award' | 'network'
  credentialId?: string
  verifyUrl?: string // add later
}

export const certifications: Cert[] = [
  {
    name: 'CompTIA Security+',
    issuer: 'CompTIA',
    icon: 'shield',
    verifyUrl: 'https://www.credly.com/badges/e2832b64-9b41-4137-bd1a-39a1fd9f11ab/public_url',
  },
  { name: 'Certified in Cybersecurity (CC)', issuer: 'ISC2', icon: 'lock', verifyUrl: 'https://www.credly.com/badges/191168fd-5bfb-4fc0-a089-256ee138a442/public_url' },
  {
    name: 'Google Cybersecurity Professional Certificate',
    issuer: 'Coursera',
    icon: 'award',
    verifyUrl: 'https://www.credly.com/badges/7271f8e8-6b2c-409d-9c02-7596e5694586/public_url',
  },
  {
    name: 'Certified Network Security Practitioner (CNSP)',
    issuer: 'The SecOps Group',
    icon: 'network',
    credentialId: '10838542',
  },
]

export const skillGroups = [
  {
    title: 'Networking',
    tag: 'NET',
    items: ['TCP/IP', 'OSI Model', 'DNS', 'DHCP', 'Routing', 'Network Troubleshooting', 'Network Monitoring'],
  },
  {
    title: 'Security',
    tag: 'SEC',
    items: [
      'Security Operations',
      'Incident Response',
      'Incident Triage',
      'Vulnerability Assessment',
      'Threat Analysis',
      'Log Analysis',
      'Security Fundamentals',
    ],
  },
  {
    title: 'Frameworks & Methodologies',
    tag: 'FRM',
    items: ['MITRE ATT&CK', 'Diamond Model', 'Cyber Kill Chain', 'NIST Cybersecurity Framework'],
  },
  {
    title: 'Microsoft Security Stack',
    tag: 'MSFT',
    items: ['EDR/XDR: Microsoft Defender', 'SIEM: Microsoft Sentinel', 'Microsoft Intune', 'Microsoft Entra'],
  },
  {
    title: 'Security Knowledge',
    tag: 'KNW',
    items: [
      'Access Control',
      'Cryptography',
      'Cyber Forensics',
      'Data Security',
      'Disaster Recovery Planning',
      'Firewall Configuration',
      'Information Security Management',
      'Malware Identification',
      'Mobile Device Security',
      'Network Security',
      'Security Awareness',
      'Security Configuration',
      'Security Management',
      'Security Policies',
      'Threat Detection',
      'Threat Management',
    ],
  },
  {
    title: 'Tools',
    tag: 'TLS',
    items: ['Wireshark', 'Nmap', 'Nikto', 'Splunk', 'Wazuh', 'Linux', 'PowerShell', 'ConnectWise', 'Salesforce', 'Azure DevOps'],
  },
  {
    title: 'Programming & Databases',
    tag: 'DEV',
    items: ['Python', 'SQL', 'Flask', 'Pandas', 'NumPy', 'MySQL', 'PostgreSQL', 'Microsoft SQL Server'],
  },
]

export const experience = [
  {
    role: 'SOC Analyst',
    org: 'Radenta Technologies Inc.',
    period: 'December 2026 – Present',
    current: true,
    points: [
      'EDR/XDR: Microsoft Defender',
      'SIEM: Microsoft Sentinel',
      'Microsoft Intune',
      'Microsoft Entra',
      'Access Control',
      'Cryptography',
      'Cyber Forensics',
      'Data Security',
      'Disaster Recovery Planning',
      'Firewall Configuration',
      'Information Security Management',
      'Malware Identification',
      'Mobile Device Security',
      'Network Security',
      'Security Awareness',
      'Security Configuration',
      'Security Management',
      'Security Policies',
      'Threat Detection',
      'Threat Management',
    ],
  },
  {
    role: 'NOC Analyst',
    org: 'Granite Telecommunications',
    period: 'December 2025 – December 2026',
    current: false,
    points: [
      'Handle approximately 200+ tickets weekly.',
      'Perform customer-facing technical support and incident triage.',
      'Communicate with US-based customers, managers, and supervisors.',
      'Troubleshoot network connectivity, routing, and infrastructure issues.',
      'Monitor network environments and investigate service disruptions.',
      'Track incidents, service requests, and change requests.',
      'Use ConnectWise and Salesforce.',
      'Perform network device verification and configuration.',
      'Apply knowledge of TCP/IP, OSI, DNS, DHCP, and routing.',
      'Use PowerShell for operational and administrative tasks.',
      'Escalate incidents based on severity and operational impact.',
    ],
  },
  {
    role: 'QA Tester | Threat & Vulnerability Analyst',
    org: 'Arielus Software Inc. (formerly 3AG Business Solutions Inc.)',
    period: 'February 2025 – April 2025',
    current: false,
    points: [
      'Conducted manual and black-box software testing.',
      'Identified and documented 30+ software defects.',
      'Performed vulnerability scanning using Nmap and Nikto.',
      'Documented technical findings and testing results.',
      'Used Azure DevOps for defect tracking.',
      'Assisted with issue triage and system flow analysis.',
    ],
  },
]

export type Project = {
  id: string
  index: string
  name: string
  subtitle: string
  status: string
  description: string
  featuresTitle: string
  features: string[]
  tech: string[]
  note?: string
  sourceUrl?: string
  art: string
}

export const projects: Project[] = [
  {
    id: 'centralsoc',
    sourceUrl: 'https://github.com/RoldTech/CentralSOC',
    index: '01',
    name: 'CentralSOC',
    subtitle: 'Security Log Analyzer & Threat Detection Platform',
    status: 'Project',
    description:
      'A Python/Flask-based security log analysis and threat detection platform designed to help security analysts investigate suspicious activities.',
    featuresTitle: 'Features',
    features: [
      'Security log parsing',
      'Detection of suspicious IP addresses',
      'Login failure monitoring',
      'HTTP status and port analysis',
      'IOC identification',
      'Alert generation',
      'RBAC authentication',
      'Security event investigation',
      'Analyst-focused dashboard',
      'CSV and JSON support',
    ],
    tech: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'SQL'],
    art: String.raw`┌─[ LOG STREAM ]────────────┐
│ 01001 auth.log  ▒▒▒▒▒░░░  │
│ 10110 access.log ▓▓▒▒░░░  │
│ 00101 fw.csv    ▒▒░░░░░  │
└────────────┬──────────────┘
             ▼
      ┌─────────────┐
      │  PARSE  ▸   │
      │  CORRELATE  │
      │  FLAG  IOC  │
      └──────┬──────┘
             ▼
   [!] ALERT ▸ ANALYST QUEUE`,
  },
  {
    id: 'morphguard',
    index: '02',
    name: 'MORPHGUARD',
    subtitle: 'Polymorphic Malware Assessment Platform',
    status: 'Research project',
    description:
      'A research-oriented malware assessment platform focused on analyzing potentially polymorphic malware using multiple assessment methods.',
    featuresTitle: 'Features',
    features: [
      'Static analysis',
      'Behavioral assessment',
      'ML-assisted analysis',
      'Malicious reference matching',
      'Analyst-reviewed findings',
      'Provenance tracking',
      'Assessment history',
      'Review and withdrawal history',
    ],
    tech: ['Python', 'Machine Learning', 'Static Analysis', 'Behavioral Analysis'],
    note: 'A research and assessment tool. It is not presented as a fully validated, universal, real-time malware detector.',
    art: String.raw`   SAMPLE ▸ ░▒▓█▓▒░ ▸ 4D5A9000
        │
   ┌────┴─────┬──────────┬────────┐
   │ STATIC   │ BEHAVIOR │  ML    │
   │ ▒▒▒░░    │ ▓▒░░░    │ ░▒▓░   │
   └────┬─────┴────┬─────┴───┬────┘
        └──────────┼─────────┘
                   ▼
        ┌────────────────────┐
        │ ANALYST REVIEW     │
        │ provenance · log   │
        └────────────────────┘`,
  },
  {
    id: 'rescueph',
    index: '03',
    name: 'RescuePH',
    subtitle: 'Emergency Response and Dispatch Platform',
    status: 'Ongoing startup / product initiative',
    description:
      'An emergency-response platform designed to connect citizens requesting emergency assistance with available response organizations.',
    featuresTitle: 'Concept',
    features: [
      'Citizen SOS requests',
      'Location-based emergency reporting',
      'Available response units',
      'Emergency request management',
      'A* pathfinding',
      'Graph-based route optimization',
      'Multi-organization support',
    ],
    tech: ['Web Development', 'Database Architecture', 'Geolocation', 'A* Algorithm'],
    art: String.raw`  ·  ·  ·  ·  ·  ·  ·  ·  ·
  ·  [U]──·──·──┐  ·  ·  ·
  ·  ·  ·  ·  · │  ·  ·  ·
  ·  ·  ·  ·  · ◆──·──┐  ·
  ·  ·  ·  ·  ·  ·  ·  │  ·
  ·  ·  ·  ·  ·  ·  ·  [!] SOS
  ·  ·  ·  ·  ·  ·  ·  ·  ·
  [U] unit    ◆ node   ──  A* path`,
  },
  {
    id: 'homelab',
    index: '04',
    name: 'Cybersecurity Home Lab',
    subtitle: 'Hands-on learning environment',
    status: 'Learning & lab development',
    description:
      'A personal cybersecurity learning environment for practicing networking, Linux administration, security monitoring, and threat analysis.',
    featuresTitle: 'Includes',
    features: [
      'Linux and Kali Linux',
      'Nmap scanning',
      'Wireshark traffic analysis',
      'Wazuh SIEM exploration',
      'Network troubleshooting',
      'Security operations exercises',
    ],
    tech: ['Linux', 'Kali Linux', 'Nmap', 'Wireshark', 'Wazuh'],
    art: String.raw`  ┌─────────┐   ┌─────────┐
  │  KALI   │───│ TARGET  │
  └────┬────┘   └────┬────┘
       │  ┌────────┐ │
       └──┤ SWITCH ├─┘
          └───┬────┘
         ┌────┴─────┐
         │  WAZUH   │ ▸ alerts
         └──────────┘`,
  },
]

export const lab = {
  intro:
    'Hands-on learning and lab development. This is where I practice and sharpen the skills I use in security operations: reading traffic, scanning responsibly, and watching what a SIEM actually reports.',
  tracks: [
    { cmd: 'nmap', title: 'Scanning', text: 'Nmap scanning to understand hosts, ports and services in a controlled lab network.' },
    { cmd: 'wireshark', title: 'Traffic analysis', text: 'Wireshark packet analysis for protocols such as DNS and DHCP, and for troubleshooting.' },
    { cmd: 'wazuh', title: 'SIEM exploration', text: 'Exploring Wazuh as a SIEM: agents, events and alerting.' },
    { cmd: 'linux', title: 'Linux & Kali', text: 'Linux administration and Kali Linux for security tooling practice.' },
    { cmd: 'ping', title: 'Network troubleshooting', text: 'Working through connectivity, routing and name-resolution problems.' },
    { cmd: 'drill', title: 'SecOps exercises', text: 'Security operations exercises that build triage and investigation habits.' },
  ],
}
