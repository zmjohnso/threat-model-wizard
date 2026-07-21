const QUESTIONS = [
  // Section 1: Profession & Public Profile
  {
    id: 'profession',
    section: 'Profession & Public Profile',
    prompt: 'Which best describes your profession or role?',
    type: 'single',
    options: [
      { value: 'journalist', label: 'Journalist' },
      { value: 'lawyer', label: 'Lawyer' },
      { value: 'medical', label: 'Medical professional' },
      { value: 'activist', label: 'Activist / organizer' },
      { value: 'developer', label: 'Developer / technologist' },
      { value: 'business_owner', label: 'Business owner' },
      { value: 'general_public', label: 'None of these / general public' },
      { value: 'other', label: 'Other' },
    ],
  },
  {
    id: 'public_profile',
    section: 'Profession & Public Profile',
    prompt: 'Do you publish, post, or appear online under your real name, or otherwise maintain a public profile?',
    type: 'boolean',
  },
  {
    id: 'controversial',
    section: 'Profession & Public Profile',
    prompt: 'Have you made public statements or taken public positions that could draw hostile attention (political, religious, whistleblowing, etc.)?',
    type: 'boolean',
  },

  // Section 2: Relationships & Jurisdiction
  {
    id: 'jurisdiction_compel',
    section: 'Relationships & Jurisdiction',
    prompt: 'As far as you know, can courts in your jurisdiction compel you to disclose a password or encryption key?',
    type: 'single',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
      { value: 'unsure', label: "I'm not sure" },
    ],
  },
  {
    id: 'exposed_relationships',
    section: 'Relationships & Jurisdiction',
    prompt: 'Do family members or business partners have a public online presence that could expose or implicate you?',
    type: 'boolean',
  },

  // Section 3: Assets at Risk
  {
    id: 'assets_at_risk',
    section: 'Assets at Risk',
    prompt: 'What would cause serious harm if exposed? Select all that apply.',
    type: 'multi',
    options: [
      { value: 'financial_credentials', label: 'Financial credentials' },
      { value: 'private_comms', label: 'Private communications' },
      { value: 'medical_records', label: 'Medical records' },
      { value: 'location_patterns', label: 'Location patterns' },
      { value: 'other', label: 'Something else' },
      { value: 'none_specific', label: 'Nothing specific comes to mind' },
    ],
  },
  {
    id: 'financial_situation',
    section: 'Assets at Risk',
    prompt: 'How would you describe your financial situation?',
    type: 'single',
    options: [
      { value: 'notable_wealth', label: 'Notable wealth or high income' },
      { value: 'average', label: 'Average' },
      { value: 'limited', label: 'Limited' },
    ],
  },

  // Section 4: Adversary Focus
  {
    id: 'adversary_focus',
    section: 'Adversary Focus',
    prompt: 'Which adversary worries you most?',
    type: 'single',
    options: [
      { value: 'local_network', label: 'A local network observer (e.g. shared WiFi)' },
      { value: 'passive_dragnet', label: 'Passive dragnet surveillance & data brokers' },
      { value: 'platform_surveillance', label: 'The platforms/services I already use' },
      { value: 'targeted_corporate', label: 'A corporation actively investigating me' },
      { value: 'targeted_state', label: 'Law enforcement or a state agency investigating me' },
    ],
  },
  {
    id: 'consequence_severity',
    section: 'Adversary Focus',
    prompt: 'If your worst-case exposure happened, what would the consequence be?',
    type: 'single',
    options: [
      { value: 'embarrassment', label: 'Embarrassment' },
      { value: 'financial_loss', label: 'Financial loss' },
      { value: 'legal_jeopardy', label: 'Legal jeopardy' },
      { value: 'physical_danger', label: 'Physical danger' },
    ],
  },

  // Section 5: Current Practices & Goals
  {
    id: 'password_hygiene',
    section: 'Current Practices & Goals',
    prompt: 'Do you currently use a password manager with unique passwords per account?',
    type: 'boolean',
  },
  {
    id: 'encrypted_messaging',
    section: 'Current Practices & Goals',
    prompt: 'Do you currently use end-to-end encrypted messaging (e.g. Signal) for sensitive conversations?',
    type: 'boolean',
  },
  {
    id: 'financial_surveillance_goal',
    section: 'Current Practices & Goals',
    prompt: 'Are you interested in reducing financial surveillance (e.g. Bitcoin/Lightning privacy practices)?',
    type: 'boolean',
  },
  {
    id: 'identity_separation_goal',
    section: 'Current Practices & Goals',
    prompt: 'Are you interested in separating distinct identities (e.g. professional vs. personal vs. sensitive activity)?',
    type: 'boolean',
  },
  {
    id: 'sovereign_host_interest',
    section: 'Current Practices & Goals',
    prompt: 'Are you interested in self-hosting your own infrastructure (Bitcoin node, Nostr relay, backups, local AI)?',
    type: 'boolean',
  },
];
