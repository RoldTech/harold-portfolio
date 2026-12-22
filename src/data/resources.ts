/**
 * Cybersecurity Resources — edit this file to add, remove or reorder links.
 * Every `url` points at the official site / documentation of the tool. Keep `desc` to one short sentence.
 */

export type Resource = { name: string; desc: string; url: string }
export type ResourceGroup = { id: string; no: string; title: string; short: string; items: Resource[] }

export const resourcesIntro =
  'A curated collection of cybersecurity tools and resources I use for learning, researching, investigating threats, and strengthening security knowledge. From OSINT and threat intelligence to cryptography and email security.'

export const resourceGroups: ResourceGroup[] = [
  {
    id: 'osint',
    no: '01',
    title: 'OSINT & Reconnaissance',
    short: 'OSINT',
    items: [
      { name: 'OSINT Framework', desc: 'Directory of free OSINT tools and sources, organized by category.', url: 'https://osintframework.com/' },
      { name: 'Shodan', desc: 'Search engine for internet-connected devices, open ports and exposed services.', url: 'https://www.shodan.io/' },
      { name: 'Censys', desc: 'Internet-wide scan data on hosts, certificates and exposed infrastructure.', url: 'https://search.censys.io/' },
      { name: 'Maltego', desc: 'Link analysis tool for mapping relationships between people, domains and infrastructure.', url: 'https://www.maltego.com/' },
      { name: 'theHarvester', desc: 'Open-source tool for gathering emails, subdomains and hosts from public sources.', url: 'https://github.com/laramies/theHarvester' },
      { name: 'SpiderFoot', desc: 'Automated OSINT collection and attack-surface reconnaissance.', url: 'https://www.spiderfoot.net/' },
      { name: 'Have I Been Pwned', desc: 'Check whether an email address or password has appeared in a known data breach.', url: 'https://haveibeenpwned.com/' },
      { name: 'Google Dorks', desc: 'Google Hacking Database: advanced search queries for finding exposed information.', url: 'https://www.exploit-db.com/google-hacking-database' },
    ],
  },
  {
    id: 'crypto',
    no: '02',
    title: 'Cryptography & Encoding',
    short: 'Crypto',
    items: [
      { name: 'CyberChef', desc: 'The "cyber swiss army knife" for encoding, decoding, hashing and data analysis.', url: 'https://gchq.github.io/CyberChef/' },
      { name: 'Cryptii', desc: 'Web app for converting and decoding text between many encodings and ciphers.', url: 'https://cryptii.com/' },
      { name: 'dCode', desc: 'Large collection of cipher solvers, decoders and cryptography tools.', url: 'https://www.dcode.fr/en' },
      { name: 'Hashcat', desc: 'Advanced password recovery and hash-cracking utility.', url: 'https://hashcat.net/hashcat/' },
      { name: 'John the Ripper', desc: 'Open-source password security auditing and hash-cracking tool.', url: 'https://www.openwall.com/john/' },
      { name: 'OpenSSL', desc: 'Toolkit for TLS/SSL, certificates and general-purpose cryptography.', url: 'https://www.openssl.org/' },
      { name: 'CyberChef Magic', desc: 'CyberChef’s Magic operation: automatically detects encodings and suggests how to decode them.', url: 'https://gchq.github.io/CyberChef/#recipe=Magic(3,false,false,%27%27)' },
    ],
  },
  {
    id: 'email',
    no: '03',
    title: 'Email Security',
    short: 'Email',
    items: [
      { name: 'MXToolbox', desc: 'DNS, MX, blacklist and email deliverability lookups in one place.', url: 'https://mxtoolbox.com/' },
      { name: 'Mail Tester', desc: 'Send a test email and get a spam and authentication score.', url: 'https://www.mail-tester.com/' },
      { name: 'Google Admin Toolbox', desc: 'Google’s diagnostic tools for DNS, MX, dig and message headers.', url: 'https://toolbox.googleapps.com/apps/main/' },
      { name: 'DMARC Analyzer', desc: 'DMARC monitoring and reporting to track who sends email as your domain.', url: 'https://www.dmarcanalyzer.com/' },
      { name: 'SPF Record Checker', desc: 'Look up and validate a domain’s SPF record and its lookups.', url: 'https://mxtoolbox.com/spf.aspx' },
      { name: 'DKIM Validator', desc: 'Send a message to verify DKIM, SPF and DMARC results.', url: 'https://dkimvalidator.com/' },
      { name: 'Email Header Analyzer', desc: 'Paste raw headers to trace the delivery path and spot delays or spoofing.', url: 'https://mxtoolbox.com/EmailHeaders.aspx' },
    ],
  },
  {
    id: 'ip',
    no: '04',
    title: 'IP Check & Network Intelligence',
    short: 'IP & Network',
    items: [
      { name: 'VirusTotal', desc: 'Analyze files, URLs, domains and IPs with dozens of security engines.', url: 'https://www.virustotal.com/' },
      { name: 'AbuseIPDB', desc: 'Community database of reported malicious IP addresses.', url: 'https://www.abuseipdb.com/' },
      { name: 'IPinfo', desc: 'IP geolocation, ASN, hosting and network details.', url: 'https://ipinfo.io/' },
      { name: 'GreyNoise', desc: 'Separates internet background noise from targeted activity for IPs hitting your network.', url: 'https://viz.greynoise.io/' },
      { name: 'Talos Intelligence', desc: 'Cisco Talos IP, domain and file reputation lookups.', url: 'https://talosintelligence.com/' },
      { name: 'URLScan.io', desc: 'Scan and inspect a URL: requests, screenshots, redirects and page behavior.', url: 'https://urlscan.io/' },
      { name: 'Shodan', desc: 'Look up an IP to see open ports, banners and exposed services.', url: 'https://www.shodan.io/' },
      { name: 'WHOIS Lookup', desc: 'ICANN lookup for domain registration and registrar information.', url: 'https://lookup.icann.org/' },
    ],
  },
  {
    id: 'threat-intel',
    no: '05',
    title: 'Threat Intelligence',
    short: 'Threat Intel',
    items: [
      { name: 'MITRE ATT&CK', desc: 'Knowledge base of adversary tactics, techniques and procedures.', url: 'https://attack.mitre.org/' },
      { name: 'AlienVault OTX', desc: 'Open threat exchange with community-shared indicators and pulses.', url: 'https://otx.alienvault.com/' },
      { name: 'ThreatFox', desc: 'abuse.ch platform for sharing indicators of compromise (IOCs).', url: 'https://threatfox.abuse.ch/' },
      { name: 'MalwareBazaar', desc: 'abuse.ch repository for sharing and researching malware samples.', url: 'https://bazaar.abuse.ch/' },
      { name: 'URLhaus', desc: 'abuse.ch database of malware distribution URLs.', url: 'https://urlhaus.abuse.ch/' },
      { name: 'CISA Known Exploited Vulnerabilities', desc: 'CISA’s catalog of vulnerabilities known to be exploited in the wild.', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
    ],
  },
  {
    id: 'soc',
    no: '06',
    title: 'SOC & Security Analysis',
    short: 'SOC',
    items: [
      { name: 'Splunk', desc: 'SIEM and data platform for searching, monitoring and analyzing machine data.', url: 'https://www.splunk.com/' },
      { name: 'Elastic Security', desc: 'SIEM and endpoint security built on the Elastic Stack.', url: 'https://www.elastic.co/security' },
      { name: 'Wazuh', desc: 'Open-source XDR and SIEM for threat detection, integrity monitoring and compliance.', url: 'https://wazuh.com/' },
      { name: 'Security Onion', desc: 'Free Linux distribution for threat hunting, network monitoring and log management.', url: 'https://securityonionsolutions.com/' },
      { name: 'Sigma Rules', desc: 'Generic, open signature format and rule repository for SIEM detections.', url: 'https://github.com/SigmaHQ/sigma' },
      { name: 'The DFIR Report', desc: 'Real-world intrusion write-ups with timelines, TTPs and detections.', url: 'https://thedfirreport.com/' },
      { name: 'CyberDefenders', desc: 'Blue team challenges and labs for DFIR, threat hunting and SOC skills.', url: 'https://cyberdefenders.org/' },
    ],
  },
  {
    id: 'pentest',
    no: '07',
    title: 'Penetration Testing',
    short: 'Pentest',
    items: [
      { name: 'Hack The Box', desc: 'Hands-on hacking labs, machines and challenges.', url: 'https://www.hackthebox.com/' },
      { name: 'TryHackMe', desc: 'Guided, browser-based cybersecurity learning paths and rooms.', url: 'https://tryhackme.com/' },
      { name: 'PortSwigger Web Security Academy', desc: 'Free web security training with interactive labs.', url: 'https://portswigger.net/web-security' },
      { name: 'OWASP', desc: 'Open community for application security: Top 10, cheat sheets and testing guides.', url: 'https://owasp.org/' },
      { name: 'Nmap', desc: 'Network scanner for host discovery, port scanning and service detection.', url: 'https://nmap.org/' },
      { name: 'Burp Suite', desc: 'Web application security testing platform and intercepting proxy.', url: 'https://portswigger.net/burp' },
      { name: 'Kali Linux Documentation', desc: 'Official documentation for the Kali Linux penetration testing distribution.', url: 'https://www.kali.org/docs/' },
    ],
  },
  {
    id: 'learning',
    no: '08',
    title: 'Learning & Certifications',
    short: 'Learning',
    items: [
      { name: 'Google Cybersecurity Certificate', desc: 'Entry-level program covering security fundamentals, tools and incident response.', url: 'https://grow.google/certificates/cybersecurity/' },
      { name: 'ISC2', desc: 'Certification body behind CC and CISSP, with free learning resources.', url: 'https://www.isc2.org/' },
      { name: 'CompTIA', desc: 'Vendor-neutral IT certifications including Security+, CySA+ and PenTest+.', url: 'https://www.comptia.org/' },
      { name: 'Cisco Networking Academy', desc: 'Free and paid courses on networking, cybersecurity and IT.', url: 'https://www.netacad.com/' },
      { name: 'LetsDefend', desc: 'Hands-on SOC analyst training with a simulated SIEM and alert queue.', url: 'https://letsdefend.io/' },
      { name: 'Blue Team Labs Online', desc: 'Defensive security labs for investigations, DFIR and threat hunting.', url: 'https://blueteamlabs.online/' },
    ],
  },
]
