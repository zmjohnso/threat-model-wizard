const TIER_ORDER = ['foundation', 'intermediate', 'advanced', 'sovereign_host'];

const TIER_LABELS = {
  foundation: 'Foundation',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
  sovereign_host: 'Sovereign Host',
  conditional: 'Situational',
};

function computeResult(answers) {
  const tiers = new Set(['foundation']);
  const flags = new Set();

  const highAdversary =
    answers.adversary_focus === 'targeted_corporate' ||
    answers.adversary_focus === 'targeted_state';
  const highConsequence =
    answers.consequence_severity === 'legal_jeopardy' ||
    answers.consequence_severity === 'physical_danger';

  if (highAdversary || answers.financial_surveillance_goal || highConsequence) {
    tiers.add('intermediate');
  }

  if (
    answers.adversary_focus === 'targeted_state' ||
    answers.consequence_severity === 'physical_danger' ||
    answers.identity_separation_goal
  ) {
    tiers.add('advanced');
  }

  if (answers.sovereign_host_interest) {
    tiers.add('sovereign_host');
  }

  const journalistLike = ['journalist', 'lawyer', 'activist'].includes(answers.profession);
  if (highAdversary && (answers.public_profile || answers.controversial || journalistLike)) {
    flags.add('spyware_risk');
  }
  if (highConsequence) {
    flags.add('forensic_extraction_risk');
  }
  if (answers.consequence_severity === 'physical_danger' && answers.jurisdiction_compel === 'yes') {
    flags.add('coercion_risk');
  }

  const items = RECOMMENDATIONS.filter((r) => {
    if (r.tier === 'conditional') {
      return r.flags.some((f) => flags.has(f));
    }
    return tiers.has(r.tier);
  });

  return {
    tiers: TIER_ORDER.filter((t) => tiers.has(t)),
    flags: Array.from(flags),
    items,
  };
}

function groupItemsByTier(items) {
  const order = ['foundation', 'intermediate', 'advanced', 'sovereign_host', 'conditional'];
  const grouped = {};
  for (const tier of order) {
    const tierItems = items.filter((i) => i.tier === tier);
    if (tierItems.length) grouped[tier] = tierItems;
  }
  return grouped;
}
