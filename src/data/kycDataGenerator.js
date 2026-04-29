/**
 * KYC Synthetic Data Generator
 * TechSpark Solutions - KYC & AML Banking Platform
 */
const { faker } = require('@faker-js/faker');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '..', '..', 'output');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'kyc_synthetic_data.json');

const DOC_TYPES = ['Passport', 'National ID', "Driver's License", 'Residence Permit'];
const RISK_RATINGS = ['Low', 'Medium', 'High'];
const EMPLOYMENT = ['Employed', 'Self-Employed', 'Unemployed', 'Retired', 'Student'];
const INCOME = ['$0-$25K', '$25K-$50K', '$50K-$100K', '$100K-$250K', '$250K+'];
const VERIFY_STATUS = ['Verified', 'Pending', 'Rejected', 'Expired', 'Under Review'];
const COUNTRIES = ['US', 'UK', 'Canada', 'Germany', 'France', 'Japan', 'Australia', 'India', 'Brazil', 'Nigeria'];
const HIGH_RISK = ['Iran', 'North Korea', 'Myanmar', 'Syria', 'Yemen'];

function generateDocNumber(type) {
  if (type === 'Passport') return faker.string.alpha({length:2, casing:'upper'}) + faker.string.numeric(7);
  if (type === 'National ID') return faker.string.numeric(12);
  return faker.string.alpha({length:1, casing:'upper'}) + faker.string.numeric(8);
}

function calculateRiskScore(profile) {
  let score = 0;
  if (profile.isPEP) score += 40;
  if (HIGH_RISK.includes(profile.nationality)) score += 30;
  if (profile.incomeRange === '$250K+') score += 10;
  if (profile.employmentStatus === 'Self-Employed') score += 5;
  if (profile.verificationStatus === 'Expired' || profile.verificationStatus === 'Rejected') score += 15;
  return Math.min(score, 100);
}

function generateKYCProfile(index) {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const docType = faker.helpers.arrayElement(DOC_TYPES);
  const isPEP = Math.random() < 0.05;
  const nationality = isPEP
    ? faker.helpers.arrayElement([...COUNTRIES, ...HIGH_RISK])
    : faker.helpers.arrayElement(COUNTRIES);
  const isExpired = Math.random() < 0.08;
  const verificationStatus = faker.helpers.arrayElement(VERIFY_STATUS);
  const employmentStatus = faker.helpers.arrayElement(EMPLOYMENT);
  const incomeRange = faker.helpers.arrayElement(INCOME);
  const dob = faker.date.birthdate({min:16, max:80, mode:'age'}).toISOString().split('T')[0];

  const riskScore = calculateRiskScore({ isPEP, nationality, incomeRange, employmentStatus, verificationStatus });
  const riskRating = riskScore >= 40 ? 'High' : riskScore >= 15 ? 'Medium' : 'Low';

  return {
    customerId: `CUS-${String(index+1).padStart(5,'0')}`,
    personalInfo: {
      firstName, lastName, fullName: `${firstName} ${lastName}`,
      dateOfBirth: dob, gender: faker.person.sex(),
      email: faker.internet.email({firstName, lastName}).toLowerCase(),
      phone: faker.phone.number(), nationality
    },
    identityDocument: {
      documentType: docType,
      documentNumber: generateDocNumber(docType),
      issuingCountry: nationality,
      issueDate: faker.date.past({years:5}).toISOString().split('T')[0],
      expiryDate: isExpired
        ? faker.date.past({years:1}).toISOString().split('T')[0]
        : faker.date.future({years:5}).toISOString().split('T')[0],
      isExpired
    },
    address: {
      street: faker.location.streetAddress(), city: faker.location.city(),
      state: faker.location.state(), postalCode: faker.location.zipCode(),
      country: nationality
    },
    employment: { status: employmentStatus, employer: faker.company.name(), jobTitle: faker.person.jobTitle(), incomeRange },
    riskAssessment: {
      riskRating, riskScore, isPEP,
      pepDetails: isPEP ? {
        position: faker.helpers.arrayElement(['Government Official','Senior Military','Political Party Leader','Judge']),
        relationship: faker.helpers.arrayElement(['Direct','Family Member','Close Associate'])
      } : null
    },
    verification: {
      status: verificationStatus,
      verifiedBy: faker.person.fullName(),
      verifiedAt: faker.date.recent({days:30}).toISOString(),
      nextReviewDate: faker.date.future({years:1}).toISOString().split('T')[0]
    },
    metadata: {
      createdAt: faker.date.past({years:2}).toISOString(),
      updatedAt: faker.date.recent({days:90}).toISOString(),
      source: faker.helpers.arrayElement(['Online Portal','Branch Visit','Mobile App','Agent Referral'])
    }
  };
}

function generateKYCData(count = 50) {
  console.log(`\n🔐 KYC Synthetic Data Generator\n${'─'.repeat(50)}`);
  console.log(`Generating ${count} KYC customer profiles...\n`);

  const profiles = [];
  const stats = {low:0, medium:0, high:0, pep:0, expired:0};

  for (let i = 0; i < count; i++) {
    const p = generateKYCProfile(i);
    profiles.push(p);
    stats[p.riskAssessment.riskRating.toLowerCase()]++;
    if (p.riskAssessment.isPEP) stats.pep++;
    if (p.identityDocument.isExpired) stats.expired++;
  }

  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, {recursive:true});
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(profiles, null, 2));

  console.log(`✅ Generated ${count} KYC profiles → ${OUTPUT_FILE}`);
  console.log(`📊 Risk: Low=${stats.low} | Med=${stats.medium} | High=${stats.high}`);
  console.log(`   PEP: ${stats.pep} | Expired Docs: ${stats.expired}\n`);
  console.log('📋 Sample:', JSON.stringify(profiles[0], null, 2));

  return profiles;
}

module.exports = { generateKYCProfile, generateKYCData, calculateRiskScore };

if (require.main === module) {
  generateKYCData(parseInt(process.argv[2]) || 50);
}
