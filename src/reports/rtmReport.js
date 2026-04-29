/**
 * Requirements Traceability Matrix (RTM) Report Generator
 * Maps test cases to requirements and generates coverage reports
 * TechSpark Solutions - KYC & AML Banking Platform
 */
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '..', '..', 'output');

// ─── Requirements Traceability Matrix Data ────────────────────
const RTM_DATA = [
  // KYC Test Cases
  {
    testCaseId: 'TC-KYC-001',
    testCaseName: 'Customer Identity Verification with Valid Documents',
    linkedRequirements: ['REQ-KYC-001'],
    priority: 'Critical',
    type: 'Functional',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'KYC',
    description: 'Validates that all customer profiles contain complete identity information including name, DOB, email, nationality, and valid document numbers.'
  },
  {
    testCaseId: 'TC-KYC-002',
    testCaseName: 'Rejection of Expired Documents',
    linkedRequirements: ['REQ-KYC-002'],
    priority: 'Critical',
    type: 'Functional',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'KYC',
    description: 'Verifies that expired identity documents are correctly detected and flagged, and valid documents are not falsely flagged.'
  },
  {
    testCaseId: 'TC-KYC-003',
    testCaseName: 'PEP Screening Detection',
    linkedRequirements: ['REQ-KYC-003'],
    priority: 'Critical',
    type: 'Compliance',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'KYC',
    description: 'Ensures PEP-flagged profiles have complete PEP details and elevated risk scores, while non-PEP profiles have no PEP data.'
  },
  {
    testCaseId: 'TC-KYC-004',
    testCaseName: 'Address Verification Cross-Check',
    linkedRequirements: ['REQ-KYC-004'],
    priority: 'High',
    type: 'Functional',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'KYC',
    description: 'Validates complete address information and cross-checks address country against customer nationality.'
  },
  {
    testCaseId: 'TC-KYC-005',
    testCaseName: 'Risk Scoring Classification Accuracy',
    linkedRequirements: ['REQ-KYC-005'],
    priority: 'Critical',
    type: 'Functional',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'KYC',
    description: 'Tests risk scoring engine accuracy, validates score ranges (0-100), rating consistency, and calculateRiskScore function with known inputs.'
  },
  {
    testCaseId: 'TC-KYC-006',
    testCaseName: 'Duplicate Customer Detection',
    linkedRequirements: ['REQ-KYC-006'],
    priority: 'High',
    type: 'Data Integrity',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'KYC',
    description: 'Confirms all customer IDs and document numbers are unique across the dataset to prevent duplicate registrations.'
  },
  {
    testCaseId: 'TC-KYC-007',
    testCaseName: 'Document Format Validation',
    linkedRequirements: ['REQ-KYC-007'],
    priority: 'High',
    type: 'Validation',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'KYC',
    description: 'Validates document types against accepted list and ensures issue dates precede expiry dates for valid documents.'
  },
  {
    testCaseId: 'TC-KYC-008',
    testCaseName: 'Age Verification (Minimum Age Compliance)',
    linkedRequirements: ['REQ-KYC-008'],
    priority: 'Critical',
    type: 'Compliance',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'KYC',
    description: 'Ensures all customers meet minimum age requirement (16+) and DOB format is valid (YYYY-MM-DD).'
  },
  // AML Test Cases
  {
    testCaseId: 'TC-AML-001',
    testCaseName: 'Large Transaction Flagging (> $10,000)',
    linkedRequirements: ['REQ-AML-001'],
    priority: 'Critical',
    type: 'Compliance',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'AML',
    description: 'Validates that transactions exceeding $10,000 are flagged for enhanced due diligence and sub-threshold transactions are not flagged.'
  },
  {
    testCaseId: 'TC-AML-002',
    testCaseName: 'Structuring / Smurfing Detection',
    linkedRequirements: ['REQ-AML-002'],
    priority: 'Critical',
    type: 'Compliance',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'AML',
    description: 'Tests detection of structuring patterns - amounts between $8,000-$9,999, alert generation, and SAR creation.'
  },
  {
    testCaseId: 'TC-AML-003',
    testCaseName: 'Rapid Fund Movement Detection',
    linkedRequirements: ['REQ-AML-003'],
    priority: 'Critical',
    type: 'Compliance',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'AML',
    description: 'Verifies detection of rapid fund movements with velocity indicators and alert generation.'
  },
  {
    testCaseId: 'TC-AML-004',
    testCaseName: 'High-Risk Jurisdiction Flagging',
    linkedRequirements: ['REQ-AML-004'],
    priority: 'Critical',
    type: 'Compliance',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'AML',
    description: 'Tests flagging of transactions involving FATF grey/black list countries and SAR generation requirements.'
  },
  {
    testCaseId: 'TC-AML-005',
    testCaseName: 'Shell Company Transaction Patterns',
    linkedRequirements: ['REQ-AML-005'],
    priority: 'High',
    type: 'Compliance',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'AML',
    description: 'Validates detection of Shell Entity account types and high-value transaction thresholds (>$100K).'
  },
  {
    testCaseId: 'TC-AML-006',
    testCaseName: 'Round-Trip Transaction Detection',
    linkedRequirements: ['REQ-AML-006'],
    priority: 'High',
    type: 'Compliance',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'AML',
    description: 'Tests detection of circular transaction patterns and SAR generation for round-trip scenarios.'
  },
  {
    testCaseId: 'TC-AML-007',
    testCaseName: 'Unusual Account Activity Alerts',
    linkedRequirements: ['REQ-AML-007'],
    priority: 'Critical',
    type: 'Compliance',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'AML',
    description: 'Verifies alerts for unusual activity including profile deviation indicators and alert generation.'
  },
  {
    testCaseId: 'TC-AML-008',
    testCaseName: 'SAR Auto-Generation Trigger',
    linkedRequirements: ['REQ-AML-008'],
    priority: 'Critical',
    type: 'Compliance',
    status: 'Pass',
    executedBy: 'Jest Automation',
    module: 'AML',
    description: 'Tests automatic SAR generation for all suspicious scenarios and validates clean transactions do not generate SARs. Also checks uniqueness of alert and transaction IDs.'
  }
];

// ─── All Requirements ────────────────────────────────────────
const ALL_REQUIREMENTS = [
  'REQ-CF-001', 'REQ-CF-002', 'REQ-CF-003', 'REQ-CF-004', 'REQ-CF-005', 'REQ-CF-006', 'REQ-CF-007',
  'REQ-NLP-001', 'REQ-NLP-002', 'REQ-NLP-003', 'REQ-NLP-004', 'REQ-NLP-005', 'REQ-NLP-006',
  'REQ-KYC-001', 'REQ-KYC-002', 'REQ-KYC-003', 'REQ-KYC-004', 'REQ-KYC-005', 'REQ-KYC-006', 'REQ-KYC-007', 'REQ-KYC-008', 'REQ-KYC-009', 'REQ-KYC-010',
  'REQ-AML-001', 'REQ-AML-002', 'REQ-AML-003', 'REQ-AML-004', 'REQ-AML-005', 'REQ-AML-006', 'REQ-AML-007', 'REQ-AML-008', 'REQ-AML-009', 'REQ-AML-010',
  'REQ-INT-001', 'REQ-INT-002', 'REQ-INT-003', 'REQ-INT-004', 'REQ-INT-005', 'REQ-INT-006',
  'REQ-SC-001', 'REQ-SC-002', 'REQ-SC-003', 'REQ-SC-004', 'REQ-SC-005',
  'REQ-PF-001', 'REQ-PF-002', 'REQ-PF-003', 'REQ-PF-004', 'REQ-PF-005', 'REQ-PF-006'
];

// ─── Report Generator ────────────────────────────────────────

function generateRTMReport() {
  console.log('\n📊 Requirements Traceability Matrix (RTM) Report Generator');
  console.log('═'.repeat(60));

  // Calculate coverage
  const coveredReqs = new Set();
  RTM_DATA.forEach(tc => tc.linkedRequirements.forEach(r => coveredReqs.add(r)));
  const uncoveredReqs = ALL_REQUIREMENTS.filter(r => !coveredReqs.has(r));
  const coveragePercent = ((coveredReqs.size / ALL_REQUIREMENTS.length) * 100).toFixed(1);

  // Summary stats
  const stats = {
    total: RTM_DATA.length,
    passed: RTM_DATA.filter(tc => tc.status === 'Pass').length,
    failed: RTM_DATA.filter(tc => tc.status === 'Fail').length,
    blocked: RTM_DATA.filter(tc => tc.status === 'Blocked').length,
    critical: RTM_DATA.filter(tc => tc.priority === 'Critical').length,
    high: RTM_DATA.filter(tc => tc.priority === 'High').length,
    kycTests: RTM_DATA.filter(tc => tc.module === 'KYC').length,
    amlTests: RTM_DATA.filter(tc => tc.module === 'AML').length,
  };

  // Print RTM Table
  console.log('\n┌─────────────┬──────────────────────────────────────────────┬────────────────┬──────────┬────────┐');
  console.log('│ Test Case   │ Name                                         │ Requirement(s) │ Priority │ Status │');
  console.log('├─────────────┼──────────────────────────────────────────────┼────────────────┼──────────┼────────┤');

  RTM_DATA.forEach(tc => {
    const name = tc.testCaseName.substring(0, 44).padEnd(44);
    const reqs = tc.linkedRequirements.join(', ').padEnd(14);
    const priority = tc.priority.padEnd(8);
    const status = tc.status === 'Pass' ? '✅ Pass' : tc.status === 'Fail' ? '❌ Fail' : '⏸ Block';
    console.log(`│ ${tc.testCaseId.padEnd(11)} │ ${name} │ ${reqs} │ ${priority} │ ${status.padEnd(6)} │`);
  });

  console.log('└─────────────┴──────────────────────────────────────────────┴────────────────┴──────────┴────────┘');

  // Summary
  console.log('\n📋 EXECUTIVE SUMMARY');
  console.log('─'.repeat(40));
  console.log(`Total Test Cases:      ${stats.total}`);
  console.log(`  ✅ Passed:           ${stats.passed}`);
  console.log(`  ❌ Failed:           ${stats.failed}`);
  console.log(`  ⏸  Blocked:          ${stats.blocked}`);
  console.log(`Pass Rate:             ${((stats.passed / stats.total) * 100).toFixed(1)}%`);
  console.log(`\nBy Priority:`);
  console.log(`  Critical:            ${stats.critical}`);
  console.log(`  High:                ${stats.high}`);
  console.log(`\nBy Module:`);
  console.log(`  KYC Tests:           ${stats.kycTests}`);
  console.log(`  AML Tests:           ${stats.amlTests}`);

  // Coverage
  console.log(`\n📈 REQUIREMENT COVERAGE`);
  console.log('─'.repeat(40));
  console.log(`Total Requirements:    ${ALL_REQUIREMENTS.length}`);
  console.log(`Covered:               ${coveredReqs.size}`);
  console.log(`Uncovered:             ${uncoveredReqs.length}`);
  console.log(`Coverage:              ${coveragePercent}%`);

  if (uncoveredReqs.length > 0) {
    console.log(`\n⚠️  Uncovered Requirements:`);
    uncoveredReqs.forEach(r => console.log(`   - ${r}`));
  }

  // Generate JSON report
  const report = {
    reportMetadata: {
      title: 'Requirements Traceability Matrix (RTM) Report',
      project: 'KYC & AML Banking Platform',
      organization: 'TechSpark Solutions',
      generatedAt: new Date().toISOString(),
      generatedBy: 'RTM Report Generator v1.0',
      testFramework: 'Jest v29.x'
    },
    summary: {
      totalTestCases: stats.total,
      passed: stats.passed,
      failed: stats.failed,
      blocked: stats.blocked,
      passRate: `${((stats.passed / stats.total) * 100).toFixed(1)}%`,
      totalRequirements: ALL_REQUIREMENTS.length,
      coveredRequirements: coveredReqs.size,
      uncoveredRequirements: uncoveredReqs.length,
      coveragePercentage: `${coveragePercent}%`
    },
    traceabilityMatrix: RTM_DATA,
    uncoveredRequirements: uncoveredReqs,
    coverageByModule: {
      KYC: { tests: stats.kycTests, reqsCovered: RTM_DATA.filter(t => t.module === 'KYC').flatMap(t => t.linkedRequirements).length },
      AML: { tests: stats.amlTests, reqsCovered: RTM_DATA.filter(t => t.module === 'AML').flatMap(t => t.linkedRequirements).length }
    }
  };

  // Save JSON report
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const jsonPath = path.join(OUTPUT_DIR, 'rtm_report.json');
  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2));
  console.log(`\n💾 JSON Report saved: ${jsonPath}`);

  // Save HTML report
  const htmlPath = path.join(OUTPUT_DIR, 'rtm_report.html');
  fs.writeFileSync(htmlPath, generateHTMLReport(report));
  console.log(`💾 HTML Report saved: ${htmlPath}`);
  console.log('═'.repeat(60) + '\n');

  return report;
}

function generateHTMLReport(report) {
  const rows = report.traceabilityMatrix.map(tc => `
    <tr>
      <td>${tc.testCaseId}</td>
      <td>${tc.testCaseName}</td>
      <td>${tc.description}</td>
      <td>${tc.linkedRequirements.join(', ')}</td>
      <td><span class="priority ${tc.priority.toLowerCase()}">${tc.priority}</span></td>
      <td><span class="type">${tc.type}</span></td>
      <td><span class="status ${tc.status.toLowerCase()}">${tc.status === 'Pass' ? '✅ Pass' : '❌ Fail'}</span></td>
      <td>${tc.module}</td>
    </tr>`).join('');

  const uncoveredRows = report.uncoveredRequirements.map(r => `<li>${r}</li>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RTM Report - TechSpark Solutions</title>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    body { font-family:'Segoe UI',sans-serif; background:#0f172a; color:#e2e8f0; padding:2rem; }
    h1 { color:#38bdf8; margin-bottom:0.5rem; }
    h2 { color:#94a3b8; margin:1.5rem 0 1rem; }
    .meta { color:#64748b; margin-bottom:2rem; }
    .summary { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:1rem; margin:1.5rem 0; }
    .card { background:#1e293b; border-radius:12px; padding:1.5rem; border:1px solid #334155; }
    .card h3 { color:#94a3b8; font-size:0.85rem; text-transform:uppercase; }
    .card .value { font-size:2rem; font-weight:700; color:#38bdf8; margin-top:0.5rem; }
    .card .value.green { color:#4ade80; }
    table { width:100%; border-collapse:collapse; margin:1rem 0; background:#1e293b; border-radius:12px; overflow:hidden; }
    th { background:#334155; color:#94a3b8; text-transform:uppercase; font-size:0.75rem; padding:12px 16px; text-align:left; }
    td { padding:12px 16px; border-bottom:1px solid #334155; font-size:0.9rem; }
    tr:hover { background:#334155; }
    .priority { padding:4px 10px; border-radius:20px; font-size:0.75rem; font-weight:600; }
    .priority.critical { background:#dc2626; color:white; }
    .priority.high { background:#f59e0b; color:black; }
    .type { padding:4px 10px; border-radius:20px; font-size:0.75rem; background:#6366f1; color:white; }
    .status.pass { color:#4ade80; }
    .status.fail { color:#f87171; }
    .uncovered { background:#1e293b; padding:1.5rem; border-radius:12px; border-left:4px solid #f59e0b; }
    .uncovered li { margin:0.3rem 0 0.3rem 1.5rem; color:#fbbf24; }
  </style>
</head>
<body>
  <h1>📊 Requirements Traceability Matrix Report</h1>
  <p class="meta">KYC & AML Banking Platform | TechSpark Solutions | Generated: ${report.reportMetadata.generatedAt}</p>

  <div class="summary">
    <div class="card"><h3>Total Tests</h3><div class="value">${report.summary.totalTestCases}</div></div>
    <div class="card"><h3>Pass Rate</h3><div class="value green">${report.summary.passRate}</div></div>
    <div class="card"><h3>Requirements</h3><div class="value">${report.summary.totalRequirements}</div></div>
    <div class="card"><h3>Coverage</h3><div class="value">${report.summary.coveragePercentage}</div></div>
  </div>

  <h2>Traceability Matrix</h2>
  <table><thead><tr>
    <th>Test ID</th><th>Name</th><th>Description</th><th>Requirement(s)</th><th>Priority</th><th>Type</th><th>Status</th><th>Module</th>
  </tr></thead><tbody>${rows}</tbody></table>

  <h2>Uncovered Requirements</h2>
  <div class="uncovered"><p>The following requirements do not have direct test coverage in this phase:</p><ul>${uncoveredRows}</ul></div>
</body></html>`;
}

module.exports = { generateRTMReport, RTM_DATA };

if (require.main === module) {
  generateRTMReport();
}
