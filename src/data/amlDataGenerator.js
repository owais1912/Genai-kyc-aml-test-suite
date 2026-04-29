/**
 * AML Synthetic Data Generator
 * Generates realistic transaction data for Anti-Money Laundering scenarios
 * TechSpark Solutions - KYC & AML Banking Platform
 */
const { faker } = require('@faker-js/faker');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '..', '..', 'output');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'aml_synthetic_data.json');

const TXN_TYPES = ['Wire Transfer', 'Cash Deposit', 'Cash Withdrawal', 'ACH Transfer', 'Crypto Exchange', 'Check Deposit', 'International Wire'];
const CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'CHF', 'AED', 'SGD'];
const HIGH_RISK_JURISDICTIONS = ['Iran', 'North Korea', 'Myanmar', 'Syria', 'Cuba', 'Venezuela', 'Libya'];
const NORMAL_JURISDICTIONS = ['US', 'UK', 'Germany', 'Canada', 'France', 'Japan', 'Australia', 'Singapore'];
const AML_SCENARIOS = ['Clean', 'Structuring', 'Layering', 'ShellCompany', 'RoundTrip', 'RapidMovement', 'HighRiskJurisdiction', 'UnusualActivity'];
const SCENARIO_WEIGHTS = [0.50, 0.10, 0.08, 0.07, 0.06, 0.08, 0.06, 0.05];

function weightedRandom(items, weights) {
  const r = Math.random(); let cum = 0;
  for (let i = 0; i < items.length; i++) { cum += weights[i]; if (r <= cum) return items[i]; }
  return items[items.length - 1];
}

function generateAccount(isHighRisk = false) {
  const jurisdiction = isHighRisk
    ? faker.helpers.arrayElement(HIGH_RISK_JURISDICTIONS)
    : faker.helpers.arrayElement(NORMAL_JURISDICTIONS);
  return {
    accountId: 'ACC-' + faker.string.numeric(10),
    accountHolder: faker.person.fullName(),
    bank: faker.company.name() + ' Bank',
    jurisdiction,
    accountType: faker.helpers.arrayElement(['Personal', 'Business', 'Trust', 'Shell Entity'])
  };
}

function generateTransaction(index, scenario = null) {
  if (!scenario) scenario = weightedRandom(AML_SCENARIOS, SCENARIO_WEIGHTS);
  const isHighRisk = ['HighRiskJurisdiction', 'ShellCompany'].includes(scenario);
  const sender = generateAccount(isHighRisk);
  const receiver = generateAccount(scenario === 'RoundTrip' ? isHighRisk : false);

  let amount, suspiciousIndicators = [], sarRequired = false;

  switch (scenario) {
    case 'Structuring':
      amount = faker.number.float({min: 8000, max: 9999, fractionDigits: 2});
      suspiciousIndicators = ['Multiple sub-threshold transactions', 'Same-day deposits across branches', 'Round amounts'];
      sarRequired = true;
      break;
    case 'Layering':
      amount = faker.number.float({min: 50000, max: 500000, fractionDigits: 2});
      suspiciousIndicators = ['Rapid transfers between entities', 'Multiple intermediary accounts', 'Complex ownership structure'];
      sarRequired = true;
      break;
    case 'ShellCompany':
      amount = faker.number.float({min: 100000, max: 2000000, fractionDigits: 2});
      receiver.accountType = 'Shell Entity';
      suspiciousIndicators = ['No clear business purpose', 'Nominee directors', 'Registered in secrecy jurisdiction'];
      sarRequired = true;
      break;
    case 'RoundTrip':
      amount = faker.number.float({min: 25000, max: 300000, fractionDigits: 2});
      suspiciousIndicators = ['Funds returned to originator', 'Circular transaction pattern', 'No economic purpose'];
      sarRequired = true;
      break;
    case 'RapidMovement':
      amount = faker.number.float({min: 15000, max: 200000, fractionDigits: 2});
      suspiciousIndicators = ['Multiple transfers within 24hrs', 'Immediate outgoing after incoming', 'Velocity anomaly'];
      sarRequired = true;
      break;
    case 'HighRiskJurisdiction':
      amount = faker.number.float({min: 5000, max: 100000, fractionDigits: 2});
      suspiciousIndicators = ['FATF grey/black list jurisdiction', 'Sanctions screening match', 'Enhanced due diligence required'];
      sarRequired = true;
      break;
    case 'UnusualActivity':
      amount = faker.number.float({min: 20000, max: 150000, fractionDigits: 2});
      suspiciousIndicators = ['Deviates from customer profile', 'Sudden increase in activity', 'Inconsistent with stated income'];
      sarRequired = true;
      break;
    default: // Clean
      amount = faker.number.float({min: 100, max: 9000, fractionDigits: 2});
      suspiciousIndicators = [];
      sarRequired = false;
  }

  const largeTransaction = amount > 10000;

  return {
    transactionId: `TXN-${String(index+1).padStart(6, '0')}`,
    timestamp: faker.date.recent({days: 90}).toISOString(),
    transactionType: faker.helpers.arrayElement(TXN_TYPES),
    amount, currency: faker.helpers.arrayElement(CURRENCIES),
    sender, receiver,
    amlAnalysis: {
      scenario, riskLevel: scenario === 'Clean' ? 'Low' : (sarRequired ? 'Critical' : 'Medium'),
      suspiciousIndicators, sarRequired, largeTransaction,
      alertGenerated: scenario !== 'Clean',
      alertId: scenario !== 'Clean' ? 'ALT-' + faker.string.numeric(8) : null,
      sar: sarRequired ? {
        sarId: 'SAR-' + faker.string.numeric(8),
        filingDate: faker.date.recent({days: 30}).toISOString().split('T')[0],
        status: faker.helpers.arrayElement(['Filed', 'Pending Review', 'Under Investigation']),
        narrative: `Suspicious ${scenario} activity detected involving ${sender.accountHolder}`
      } : null
    },
    metadata: {
      processedAt: faker.date.recent({days: 1}).toISOString(),
      reviewedBy: scenario !== 'Clean' ? faker.person.fullName() : null,
      channel: faker.helpers.arrayElement(['Online Banking', 'Branch', 'ATM', 'Mobile App', 'Wire Room'])
    }
  };
}

function generateAMLData(count = 200) {
  console.log(`\n🔍 AML Synthetic Data Generator\n${'─'.repeat(50)}`);
  console.log(`Generating ${count} AML transaction records...\n`);

  const transactions = [];
  const stats = {};
  AML_SCENARIOS.forEach(s => stats[s] = 0);

  for (let i = 0; i < count; i++) {
    const t = generateTransaction(i);
    transactions.push(t);
    stats[t.amlAnalysis.scenario]++;
  }

  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, {recursive: true});
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(transactions, null, 2));

  console.log(`✅ Generated ${count} AML transactions → ${OUTPUT_FILE}`);
  console.log(`📊 Scenario Distribution:`);
  Object.entries(stats).forEach(([k, v]) => console.log(`   ${k}: ${v} (${((v/count)*100).toFixed(1)}%)`));
  console.log(`\n📋 Sample:`, JSON.stringify(transactions[0], null, 2));

  return transactions;
}

module.exports = { generateTransaction, generateAMLData, generateAccount };

if (require.main === module) {
  generateAMLData(parseInt(process.argv[2]) || 200);
}
