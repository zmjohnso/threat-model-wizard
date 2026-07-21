const RECOMMENDATIONS = [
  // Foundation
  { id: 'password_manager', tier: 'foundation', flags: [], title: 'Use a password manager', why: 'A breach at one service should not hand an attacker valid credentials everywhere else. A password manager makes unique passwords per account the path of least resistance.' },
  { id: '2fa_hardware_key', tier: 'foundation', flags: [], title: 'Add a hardware security key for two-factor authentication', why: 'WebAuthn/FIDO2 keys are cryptographically bound to the real site at registration, so a look-alike phishing page cannot obtain a valid signature. Prefer this over authenticator app codes, and prefer those over SMS.' },
  { id: 'signal_messaging', tier: 'foundation', flags: [], title: 'Move sensitive conversations to Signal', why: 'End-to-end encryption with minimal metadata retention, and adoption is high enough that most contacts can be reached on it.' },
  { id: 'privacy_email', tier: 'foundation', flags: [], title: 'Use a privacy-respecting email provider', why: 'Email is structurally not private by default; a provider that does not build a profile from your mail reduces server-side exposure for everyday correspondence.' },
  { id: 'disk_encryption', tier: 'foundation', flags: [], title: 'Turn on full-disk encryption', why: 'FileVault, BitLocker, or LUKS ensure a lost or stolen device yields nothing readable without your key.' },
  { id: 'privacy_browser', tier: 'foundation', flags: [], title: 'Switch to a privacy-hardened browser', why: 'Mullvad Browser or LibreWolf make your browser fingerprint indistinguishable from other users of the same browser, which tracker-blocking alone does not provide.' },
  { id: 'email_aliasing', tier: 'foundation', flags: [], title: 'Use email aliasing for new signups', why: 'A different forwarding address per service means a breach at one service cannot be cross-correlated with your identity at others.' },

  // Intermediate
  { id: 'p2p_bitcoin', tier: 'intermediate', flags: [], title: 'Acquire Bitcoin peer-to-peer or by earning it directly', why: 'Bitcoin obtained through full-KYC exchanges reproduces the same identity-to-transaction linkage that financial surveillance depends on.' },
  { id: 'lightning_wallet', tier: 'intermediate', flags: [], title: 'Use a self-custodial Lightning wallet connected to your own node', why: 'A self-custodial client (e.g. Zeus) connected to a node you run preserves more privacy than routing your payment flow through a single custodial provider.' },
  { id: 'vpn', tier: 'intermediate', flags: [], title: 'Use a VPN on untrusted networks', why: 'Mullvad or IVPN prevent a local network observer or ISP from inspecting your browsing activity. It relocates trust rather than eliminating observation, so know who you are trusting instead.' },
  { id: 'identity_separation_accounts', tier: 'intermediate', flags: [], title: 'Use distinct emails and accounts per purpose', why: 'Each shared identifier is a correlation point an adversary can exploit. Separate identifiers for separate contexts reduce how much a single leak reveals.' },
  { id: 'service_migration', tier: 'intermediate', flags: [], title: 'Migrate off privacy-hostile platforms where you can', why: 'The services you use voluntarily are themselves observers. Choosing services whose business model does not depend on harvesting your data removes an entire adversary category.' },

  // Advanced
  { id: 'tor_tails', tier: 'advanced', flags: [], title: 'Use Tor Browser, and Tails for the highest-sensitivity sessions', why: 'Tor shields a session from your ISP and any network-level observer. Tails boots from USB, routes everything through Tor, and leaves no trace on the host machine.' },
  { id: 'qubes_whonix', tier: 'advanced', flags: [], title: 'Consider Qubes OS or Whonix for compartmentalization', why: 'Isolating applications in separate virtual machines means a compromised browser cannot reach files or keys in another compartment.' },
  { id: 'grapheneos', tier: 'advanced', flags: [], title: 'Consider GrapheneOS for your phone', why: 'Hardened Android with improved sandboxing and verified boot, with Google Play sandboxed instead of integrated at the system level.' },
  { id: 'separate_devices', tier: 'advanced', flags: [], title: 'Maintain separate, cash-purchased devices for separate identities', why: 'Serious compartmentalization means different identities never share a device or the same network path.' },
  { id: 'self_hosting', tier: 'advanced', flags: [], title: 'Self-host email or files if you have the capacity', why: 'Mail-in-a-Box or Nextcloud give maximum control, at the cost of ongoing maintenance. Only worth it if you have the time and technical comfort.' },
  { id: 'firmware_security', tier: 'advanced', flags: [], title: 'Set a firmware password and enable verified boot', why: 'Physical security underpins digital privacy; this prevents booting from unauthorized media and confirms the bootloader has not been tampered with.' },

  // Sovereign host
  { id: 'personal_server', tier: 'sovereign_host', flags: [], title: 'Run a small personal server', why: 'A single-board computer, mini PC, or repurposed old laptop running Start9 or Umbrel packages self-hosted services with privacy-first defaults.' },
  { id: 'bitcoin_node', tier: 'sovereign_host', flags: [], title: 'Run your own Bitcoin full node', why: 'Your wallet queries your own node instead of a commercial provider that can see every address you care about.' },
  { id: 'nostr_relay', tier: 'sovereign_host', flags: [], title: 'Run your own Nostr relay', why: 'Your social traffic does not have to transit someone else’s relay unless you choose to cross-post.' },
  { id: 'encrypted_backups', tier: 'sovereign_host', flags: [], title: 'Keep encrypted backups with keys only you hold', why: 'Encrypt before the backup leaves the box, so external copies can live on cloud storage or a friend’s drive without the holder being able to read them.' },
  { id: 'local_ai', tier: 'sovereign_host', flags: [], title: 'Run local AI inference for sensitive queries', why: 'A prompt processed by a locally run model (via Ollama or llama.cpp) never leaves your device, so no provider’s terms of service govern what happens to it.' },

  // Conditional: spyware risk
  { id: 'spyware_updates', tier: 'conditional', flags: ['spyware_risk'], title: 'Keep messaging apps and your OS updated promptly', why: 'Commercial spyware typically exploits zero-click vulnerabilities in messaging clients and media parsers; prompt updates close the window.' },
  { id: 'lockdown_mode', tier: 'conditional', flags: ['spyware_risk'], title: 'Enable Lockdown Mode (or your platform’s equivalent hardened mode)', why: 'Disables several attack-surface features in exchange for reduced functionality, specifically to blunt commercial spyware.' },
  { id: 'reboot_periodically', tier: 'conditional', flags: ['spyware_risk'], title: 'Reboot your device periodically', why: 'Some spyware loses persistence across reboots, so a regular restart has real defensive value.' },
  { id: 'watch_anomalies', tier: 'conditional', flags: ['spyware_risk'], title: 'Treat unexplained battery drain or network activity as a signal, not noise', why: 'These are among the few user-visible indicators of a compromised endpoint.' },
  { id: 'hardened_device', tier: 'conditional', flags: ['spyware_risk'], title: 'Consider a hardened device reserved for sensitive work', why: 'Kept separate from your device for ordinary life, and replaced on a fixed schedule, this limits the blast radius of a successful compromise.' },

  // Conditional: forensic extraction
  { id: 'strong_passphrase', tier: 'conditional', flags: ['forensic_extraction_risk'], title: 'Use a high-entropy full-disk encryption passphrase', why: 'This sets the cost floor against forensic extraction tools used on seized devices; a short or reused passphrase gives that floor away.' },
  { id: 'usb_restricted_mode', tier: 'conditional', flags: ['forensic_extraction_risk'], title: 'Enable USB restricted mode', why: 'Disables the USB data path once the device is locked, denying forensic extraction tools their usual exploitation window.' },
  { id: 'power_off_device', tier: 'conditional', flags: ['forensic_extraction_risk'], title: 'Power your device off in risky situations rather than leaving it locked-but-running', why: 'A powered-off device is in a stronger cryptographic state than a locked-but-running one, because keys that could remain in memory are eliminated.' },

  // Conditional: coercion
  { id: 'deniable_encryption', tier: 'conditional', flags: ['coercion_risk'], title: 'Consider deniable encryption with hidden volumes', why: 'Tools like VeraCrypt let a single container hold two passwords, each opening different content, so a coerced disclosure reveals plausible content while hiding what actually matters.' },
  { id: 'dead_man_switch', tier: 'conditional', flags: ['coercion_risk'], title: 'Set up a dead-man switch for key material', why: 'Destroys keys or sends alerts if not periodically reset, which deters some forms of detention-based coercion.' },
  { id: 'threshold_keys', tier: 'conditional', flags: ['coercion_risk'], title: 'Split key material with a threshold scheme', why: 'When no single person holds everything an adversary needs, coercing one person stops being sufficient.' },
];
