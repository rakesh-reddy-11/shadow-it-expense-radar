export interface ExpenseRecord {
  id: string;
  employee_name: string;
  employee_email: string;
  department: string;
  vendor_name: string;
  category: string;
  amount_usd: number;
  billing_frequency: 'monthly' | 'yearly' | 'quarterly' | 'one-time';
  date: string;
  payment_method: string;
  detected_via: 'cloud_oauth' | 'endpoint_agent' | 'expense_receipt';
  device_id?: string;
  process_name?: string;
}

export type RiskLevel = 'high' | 'medium' | 'low';

export interface FlaggedVendor {
  vendor_name: string;
  category: string;
  employees_using: string[];
  total_users_count: number;
  monthly_amount: number;
  annualized_spend: number;
  billing_frequency: string;
  risk_score: number;
  risk_level: RiskLevel;
  flags: string[];
  explanation: string;
  suggested_action: string;
  detected_sources: ('cloud_oauth' | 'endpoint_agent' | 'expense_receipt')[];
  sample_processes: string[];
  departments: string[];
}

export interface EndpointTelemetry {
  id: string;
  timestamp: string;
  device_id: string;
  user_name: string;
  process_name: string;
  domain_visited: string;
  detected_app: string;
  status: 'flagged' | 'approved' | 'investigating';
  risk_score: number;
}

export interface AnalysisSummary {
  total_dollars_at_risk: number;
  total_flagged_vendors_count: number;
  high_risk_count: number;
  medium_risk_count: number;
  low_risk_count: number;
  total_monitored_apps: number;
  total_monitored_devices: number;
  top_category_at_risk: string;
  avg_risk_score: number;
  flagged_vendors: FlaggedVendor[];
  approved_vendors_list: string[];
  ai_executive_insights: string[];
}

export const DEFAULT_APPROVED_VENDORS = [
  'Slack',
  'Notion',
  'Figma',
  'AWS',
  'Google Workspace',
  'Zoom',
  'GitHub',
  'Linear',
  'Salesforce',
  'HubSpot',
];

export const INITIAL_EXPENSES: ExpenseRecord[] = [
  {
    id: 'exp-1',
    employee_name: 'Alex Rivera',
    employee_email: 'alex.rivera@acme.com',
    department: 'Engineering',
    vendor_name: 'Slack',
    category: 'Communication',
    amount_usd: 1250,
    billing_frequency: 'monthly',
    date: '2026-06-15',
    payment_method: 'Corporate Visa *4829',
    detected_via: 'cloud_oauth',
  },
  {
    id: 'exp-2',
    employee_name: 'Sarah Chen',
    employee_email: 'sarah.chen@acme.com',
    department: 'Design',
    vendor_name: 'Canva',
    category: 'Design & Graphics',
    amount_usd: 120,
    billing_frequency: 'monthly',
    date: '2026-07-01',
    payment_method: 'Personal Amex *1092 (Expensed)',
    detected_via: 'expense_receipt',
    device_id: 'MAC-DESK-092',
    process_name: 'Canva.app',
  },
  {
    id: 'exp-3',
    employee_name: 'Michael Scott',
    employee_email: 'michael.scott@acme.com',
    department: 'Sales',
    vendor_name: 'Coda',
    category: 'Documentation & Notes',
    amount_usd: 350,
    billing_frequency: 'monthly',
    date: '2026-06-28',
    payment_method: 'Corporate Card *8831',
    detected_via: 'endpoint_agent',
    device_id: 'WIN-SALES-402',
    process_name: 'coda_desktop.exe',
  },
  {
    id: 'exp-4',
    employee_name: 'Elena Rostova',
    employee_email: 'elena.r@acme.com',
    department: 'Marketing',
    vendor_name: 'Webflow',
    category: 'Web Development',
    amount_usd: 2400,
    billing_frequency: 'yearly',
    date: '2026-05-10',
    payment_method: 'Corporate Visa *4829',
    detected_via: 'cloud_oauth',
  },
  {
    id: 'exp-5',
    employee_name: 'David Kim',
    employee_email: 'david.kim@acme.com',
    department: 'Product',
    vendor_name: 'Monday.com',
    category: 'Project Management',
    amount_usd: 480,
    billing_frequency: 'monthly',
    date: '2026-07-05',
    payment_method: 'Personal Mastercard *9921',
    detected_via: 'endpoint_agent',
    device_id: 'MAC-PROD-104',
    process_name: 'Monday.app',
  },
  {
    id: 'exp-6',
    employee_name: 'Jessica Taylor',
    employee_email: 'jessica.t@acme.com',
    department: 'Marketing',
    vendor_name: 'Mailchimp',
    category: 'Marketing Automation',
    amount_usd: 650,
    billing_frequency: 'monthly',
    date: '2026-06-19',
    payment_method: 'Corporate Card *8831',
    detected_via: 'expense_receipt',
  },
  {
    id: 'exp-7',
    employee_name: 'David Kim',
    employee_email: 'david.kim@acme.com',
    department: 'Product',
    vendor_name: 'Figma',
    category: 'Design & Graphics',
    amount_usd: 800,
    billing_frequency: 'monthly',
    date: '2026-07-02',
    payment_method: 'Corporate Visa *4829',
    detected_via: 'cloud_oauth',
  },
  {
    id: 'exp-8',
    employee_name: 'Marcus Vance',
    employee_email: 'marcus.v@acme.com',
    department: 'Security',
    vendor_name: 'OpenAI Personal',
    category: 'AI Assistant & LLM',
    amount_usd: 20,
    billing_frequency: 'monthly',
    date: '2026-07-12',
    payment_method: 'Personal Visa *1102',
    detected_via: 'endpoint_agent',
    device_id: 'WIN-SEC-901',
    process_name: 'chatgpt-desktop.exe',
  },
  {
    id: 'exp-9',
    employee_name: 'Priya Sharma',
    employee_email: 'priya.s@acme.com',
    department: 'Engineering',
    vendor_name: 'AWS',
    category: 'Cloud Infrastructure',
    amount_usd: 8500,
    billing_frequency: 'monthly',
    date: '2026-07-01',
    payment_method: 'Corporate Amex *3001',
    detected_via: 'cloud_oauth',
  },
  {
    id: 'exp-10',
    employee_name: 'Tom Holland',
    employee_email: 'tom.h@acme.com',
    department: 'Operations',
    vendor_name: 'Airtable',
    category: 'Documentation & Data',
    amount_usd: 240,
    billing_frequency: 'monthly',
    date: '2026-06-11',
    payment_method: 'Personal Visa *4421',
    detected_via: 'endpoint_agent',
    device_id: 'MAC-OPS-003',
    process_name: 'Airtable.app',
  },
  {
    id: 'exp-11',
    employee_name: 'Lisa Wong',
    employee_email: 'lisa.wong@acme.com',
    department: 'Human Resources',
    vendor_name: 'Typeform',
    category: 'Forms & Surveys',
    amount_usd: 90,
    billing_frequency: 'monthly',
    date: '2026-07-10',
    payment_method: 'Corporate Card *8831',
    detected_via: 'cloud_oauth',
  },
  {
    id: 'exp-12',
    employee_name: 'Chris Pratt',
    employee_email: 'chris.p@acme.com',
    department: 'Sales',
    vendor_name: 'Dropbox Personal',
    category: 'Cloud Storage & Sharing',
    amount_usd: 15,
    billing_frequency: 'monthly',
    date: '2026-07-08',
    payment_method: 'Personal Card *3390',
    detected_via: 'endpoint_agent',
    device_id: 'WIN-SALES-771',
    process_name: 'Dropbox.exe',
  },
  {
    id: 'exp-13',
    employee_name: 'Sarah Chen',
    employee_email: 'sarah.chen@acme.com',
    department: 'Design',
    vendor_name: 'Midjourney',
    category: 'AI Assistant & LLM',
    amount_usd: 60,
    billing_frequency: 'monthly',
    date: '2026-07-14',
    payment_method: 'Personal Visa *1092',
    detected_via: 'endpoint_agent',
    device_id: 'MAC-DESK-092',
    process_name: 'Discord.app (Midjourney Bot)',
  }
];

export const INITIAL_TELEMETRY: EndpointTelemetry[] = [
  {
    id: 'tel-1',
    timestamp: '2 mins ago',
    device_id: 'WIN-SALES-402',
    user_name: 'Michael Scott',
    process_name: 'coda_desktop.exe',
    domain_visited: 'coda.io',
    detected_app: 'Coda',
    status: 'flagged',
    risk_score: 7,
  },
  {
    id: 'tel-2',
    timestamp: '5 mins ago',
    device_id: 'MAC-DESK-092',
    user_name: 'Sarah Chen',
    process_name: 'Canva.app',
    domain_visited: 'canva.com',
    detected_app: 'Canva',
    status: 'flagged',
    risk_score: 8,
  },
  {
    id: 'tel-3',
    timestamp: '12 mins ago',
    device_id: 'WIN-SEC-901',
    user_name: 'Marcus Vance',
    process_name: 'chatgpt-desktop.exe',
    domain_visited: 'chatgpt.com',
    detected_app: 'OpenAI Personal',
    status: 'flagged',
    risk_score: 9,
  },
  {
    id: 'tel-4',
    timestamp: '25 mins ago',
    device_id: 'MAC-PROD-104',
    user_name: 'David Kim',
    process_name: 'Figma.app',
    domain_visited: 'figma.com',
    detected_app: 'Figma',
    status: 'approved',
    risk_score: 0,
  },
  {
    id: 'tel-5',
    timestamp: '41 mins ago',
    device_id: 'WIN-SALES-771',
    user_name: 'Chris Pratt',
    process_name: 'Dropbox.exe',
    domain_visited: 'dropbox.com',
    detected_app: 'Dropbox Personal',
    status: 'flagged',
    risk_score: 8,
  },
];

export function calculateAnnualizedSpend(amount: number, frequency: string): number {
  switch (frequency.toLowerCase()) {
    case 'monthly':
      return amount * 12;
    case 'quarterly':
      return amount * 4;
    case 'yearly':
    case 'annual':
      return amount;
    case 'one-time':
    default:
      return amount;
  }
}

export function analyzeExpenses(
  expenses: ExpenseRecord[],
  approvedVendors: string[]
): AnalysisSummary {
  const approvedSet = new Set(approvedVendors.map((v) => v.toLowerCase().trim()));

  // Group expenses by vendor
  const vendorMap = new Map<string, {
    vendor_name: string;
    category: string;
    expenses: ExpenseRecord[];
    employees: Set<string>;
    departments: Set<string>;
    sources: Set<'cloud_oauth' | 'endpoint_agent' | 'expense_receipt'>;
    processes: Set<string>;
  }>();

  for (const exp of expenses) {
    const key = exp.vendor_name.toLowerCase().trim();
    if (!vendorMap.has(key)) {
      vendorMap.set(key, {
        vendor_name: exp.vendor_name,
        category: exp.category,
        expenses: [],
        employees: new Set(),
        departments: new Set(),
        sources: new Set(),
        processes: new Set(),
      });
    }
    const entry = vendorMap.get(key)!;
    entry.expenses.push(exp);
    entry.employees.add(exp.employee_name);
    entry.departments.add(exp.department);
    entry.sources.add(exp.detected_via);
    if (exp.process_name) entry.processes.add(exp.process_name);
  }

  // Find all category counts across ALL vendors (for duplicate detection)
  const categoryCounts = new Map<string, number>();
  for (const [, data] of vendorMap.entries()) {
    const cat = data.category.toLowerCase().trim();
    categoryCounts.set(cat, (categoryCounts.get(cat) || 0) + 1);
  }

  const flaggedVendors: FlaggedVendor[] = [];
  let totalDollarsAtRisk = 0;

  for (const [, data] of vendorMap.entries()) {
    const isApproved = approvedSet.has(data.vendor_name.toLowerCase().trim());
    if (isApproved) continue; // Approved vendors are safe

    // Calculate spend for this unapproved vendor
    let totalAnnualized = 0;
    let totalMonthly = 0;
    let primaryFrequency = 'monthly';

    for (const exp of data.expenses) {
      const ann = calculateAnnualizedSpend(exp.amount_usd, exp.billing_frequency);
      totalAnnualized += ann;
      totalMonthly += exp.billing_frequency === 'monthly' ? exp.amount_usd : Math.round(ann / 12);
      primaryFrequency = exp.billing_frequency;
    }

    const flags: string[] = [];
    let riskScorePoints = 2; // base score

    // Rule 1: Duplicate Tool Risk
    const catKey = data.category.toLowerCase().trim();
    const countInCat = categoryCounts.get(catKey) || 0;
    if (countInCat > 1) {
      flags.push('Duplicate Tool Risk');
      riskScorePoints += 3;
    }

    // Rule 2: Unapproved Recurring Spend
    const isRecurring = ['monthly', 'quarterly', 'yearly', 'annual'].includes(primaryFrequency.toLowerCase());
    if (isRecurring) {
      flags.push('Unapproved Recurring Spend');
      riskScorePoints += 2;
    }

    // Rule 3: Isolated Tool Risk
    if (data.employees.size === 1) {
      flags.push('Isolated Tool Risk');
      riskScorePoints += 1;
    }

    // Rule 4: Data Exfiltration / Security Sensitive Risk
    const sensitiveCategories = ['ai assistant & llm', 'cloud storage & sharing', 'file transfer'];
    if (sensitiveCategories.includes(catKey) || data.vendor_name.toLowerCase().includes('personal')) {
      flags.push('Data Exfiltration Risk');
      riskScorePoints += 2;
    }

    // Spend-based tier weighting
    if (totalAnnualized > 5000) riskScorePoints += 3;
    else if (totalAnnualized > 1500) riskScorePoints += 2;
    else if (totalAnnualized > 500) riskScorePoints += 1;

    // Clamp score between 1 and 10
    const finalRiskScore = Math.min(10, Math.max(1, riskScorePoints));
    const riskLevel: RiskLevel = finalRiskScore >= 7 ? 'high' : finalRiskScore >= 4 ? 'medium' : 'low';

    // Generate plain-English explanation
    const userNames = Array.from(data.employees).join(', ');
    const userPhrase = data.employees.size === 1 ? `used by ${userNames}` : `used by ${data.employees.size} employees (${userNames})`;
    
    let explanation = `Unapproved ${data.category} application (${data.vendor_name}) ${userPhrase} costing $${totalAnnualized.toLocaleString()}/yr.`;
    if (flags.includes('Duplicate Tool Risk')) {
      explanation += ` Conflicts with existing approved tools in the ${data.category} category.`;
    }
    if (flags.includes('Data Exfiltration Risk')) {
      explanation += ` Poses potential compliance & security leakage risks for company IP.`;
    }

    // Suggested action
    let suggestedAction = `Review account access with ${userNames} and migrate to approved company stack.`;
    if (flags.includes('Duplicate Tool Risk')) {
      suggestedAction = `Consolidate usage into approved stack tools to eliminate duplicate licensing costs.`;
    } else if (flags.includes('Data Exfiltration Risk')) {
      suggestedAction = `Enforce corporate OAuth SSO or block unapproved domain via endpoint browser policies.`;
    }

    flaggedVendors.push({
      vendor_name: data.vendor_name,
      category: data.category,
      employees_using: Array.from(data.employees),
      total_users_count: data.employees.size,
      monthly_amount: totalMonthly,
      annualized_spend: totalAnnualized,
      billing_frequency: primaryFrequency,
      risk_score: finalRiskScore,
      risk_level: riskLevel,
      flags,
      explanation,
      suggested_action: suggestedAction,
      detected_sources: Array.from(data.sources),
      sample_processes: Array.from(data.processes),
      departments: Array.from(data.departments),
    });

    totalDollarsAtRisk += totalAnnualized;
  }

  // Sort flagged vendors by risk_score desc, then annualized_spend desc
  flaggedVendors.sort((a, b) => b.risk_score - a.risk_score || b.annualized_spend - a.annualized_spend);

  const highRiskCount = flaggedVendors.filter((v) => v.risk_level === 'high').length;
  const mediumRiskCount = flaggedVendors.filter((v) => v.risk_level === 'medium').length;
  const lowRiskCount = flaggedVendors.filter((v) => v.risk_level === 'low').length;

  // Find top category at risk
  const catSpendMap = new Map<string, number>();
  for (const v of flaggedVendors) {
    catSpendMap.set(v.category, (catSpendMap.get(v.category) || 0) + v.annualized_spend);
  }
  let topCategory = 'None';
  let maxCatSpend = 0;
  for (const [cat, spend] of catSpendMap.entries()) {
    if (spend > maxCatSpend) {
      maxCatSpend = spend;
      topCategory = cat;
    }
  }

  const avgScore = flaggedVendors.length > 0
    ? Number((flaggedVendors.reduce((acc, v) => acc + v.risk_score, 0) / flaggedVendors.length).toFixed(1))
    : 0;

  // Generate automated AI Insights
  const insights: string[] = [
    `Detected $${totalDollarsAtRisk.toLocaleString()}/year in unmonitored shadow software spend across ${flaggedVendors.length} unapproved vendors.`,
    `Primary risk driver: ${topCategory} (${maxCatSpend > 0 ? `$${maxCatSpend.toLocaleString()}/yr` : ''}) with multiple redundant licenses.`,
    `${highRiskCount} vendors flagged as Critical/High Risk requiring immediate executive audit or IT policy enforcement.`,
    `Endpoint agent telemetry detected ${flaggedVendors.filter(v => v.sample_processes.length > 0).length} active background desktop processes bypassing corporate proxy.`,
  ];

  return {
    total_dollars_at_risk: totalDollarsAtRisk,
    total_flagged_vendors_count: flaggedVendors.length,
    high_risk_count: highRiskCount,
    medium_risk_count: mediumRiskCount,
    low_risk_count: lowRiskCount,
    total_monitored_apps: vendorMap.size,
    total_monitored_devices: 48,
    top_category_at_risk: topCategory,
    avg_risk_score: avgScore,
    flagged_vendors: flaggedVendors,
    approved_vendors_list: approvedVendors,
    ai_executive_insights: insights,
  };
}
