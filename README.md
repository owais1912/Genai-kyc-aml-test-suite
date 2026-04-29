# 🏦 KYC & AML Test Framework

> A comprehensive testing framework for a **Know Your Customer (KYC)** and **Anti-Money Laundering (AML)** banking platform, built using **Generative AI**, **JavaScript**, **Faker.js**, and **Jest**.

**Organization:** TechSpark Solutions  
**Role:** Test Manager  

---

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Deliverables](#deliverables)
- [Test Results](#test-results)
- [How Generative AI Was Used](#how-generative-ai-was-used)

---

## Overview

This project demonstrates how **Generative AI** tools can be leveraged to streamline the software testing lifecycle for a banking compliance platform. It covers the entire workflow from requirements gathering to test execution and reporting.

The framework includes:
- 📄 **50+ requirements** across 7 categories
- 👤 **Synthetic KYC data** — 50 realistic customer profiles
- 💰 **Synthetic AML data** — 200 transactions across 8 suspicious activity scenarios
- 🧪 **16 test cases** executed via Jest (35 individual test assertions)
- 📊 **RTM reports** in JSON and HTML format

---

## Project Structure

```
kyc-aml-test-framework/
├── docs/
│   └── requirements.md            # Requirements, Epics, User Stories, Sprint Plans
├── src/
│   ├── data/
│   │   ├── kycDataGenerator.js    # Synthetic KYC data generator (Faker.js)
│   │   └── amlDataGenerator.js    # Synthetic AML data generator (Faker.js)
│   ├── tests/
│   │   ├── kyc.test.js            # 8 KYC test cases (Jest)
│   │   └── aml.test.js            # 8 AML test cases (Jest)
│   └── reports/
│       └── rtmReport.js           # RTM report generator (JSON + HTML)
├── output/                        # Generated data & reports
│   ├── kyc_synthetic_data.json
│   ├── aml_synthetic_data.json
│   ├── rtm_report.json
│   └── rtm_report.html
├── package.json
├── jest.config.js
└── README.md
```

---

## Features

### 🔐 KYC Data Generator
- Generates realistic customer profiles with **Faker.js**
- Includes: personal info, identity documents, address, employment, risk assessment
- **PEP (Politically Exposed Person)** screening simulation (~5% rate)
- **Expired document** detection (~8% rate)
- Automated **risk scoring algorithm** (0–100 scale)

### 🔍 AML Data Generator
- Generates transaction records with **8 AML scenarios**:
  | Scenario | Description |
  |----------|-------------|
  | Clean | Normal legitimate transactions |
  | Structuring | Multiple sub-threshold deposits (smurfing) |
  | Layering | Rapid transfers between entities |
  | Shell Company | Transactions to entities with no business purpose |
  | Round-Trip | Circular fund flows back to originator |
  | Rapid Movement | Multiple transfers within 24 hours |
  | High-Risk Jurisdiction | FATF grey/black list countries |
  | Unusual Activity | Deviations from customer profile |

- Automatic **SAR (Suspicious Activity Report)** generation
- Alert ID tracking and risk level classification

### 🧪 Test Cases (16 Total)

**KYC Tests:**
| ID | Test Case | Requirement |
|----|-----------|-------------|
| TC-KYC-001 | Customer identity verification | REQ-KYC-001 |
| TC-KYC-002 | Expired document rejection | REQ-KYC-002 |
| TC-KYC-003 | PEP screening detection | REQ-KYC-003 |
| TC-KYC-004 | Address verification cross-check | REQ-KYC-004 |
| TC-KYC-005 | Risk scoring classification | REQ-KYC-005 |
| TC-KYC-006 | Duplicate customer detection | REQ-KYC-006 |
| TC-KYC-007 | Document format validation | REQ-KYC-007 |
| TC-KYC-008 | Age verification (minimum age) | REQ-KYC-008 |

**AML Tests:**
| ID | Test Case | Requirement |
|----|-----------|-------------|
| TC-AML-001 | Large transaction flagging (>$10K) | REQ-AML-001 |
| TC-AML-002 | Structuring/smurfing detection | REQ-AML-002 |
| TC-AML-003 | Rapid fund movement detection | REQ-AML-003 |
| TC-AML-004 | High-risk jurisdiction flagging | REQ-AML-004 |
| TC-AML-005 | Shell company patterns | REQ-AML-005 |
| TC-AML-006 | Round-trip transaction detection | REQ-AML-006 |
| TC-AML-007 | Unusual activity alerts | REQ-AML-007 |
| TC-AML-008 | SAR auto-generation trigger | REQ-AML-008 |

### 📊 RTM Report
- Maps all 16 test cases to requirement IDs
- Calculates coverage metrics
- Outputs both **JSON** and **styled HTML** reports

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Node.js** | Runtime environment |
| **@faker-js/faker** | Synthetic data generation |
| **Jest** | Test framework with coverage reporting |
| **JavaScript** | Core programming language |

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (comes with Node.js)

### Installation

```bash
git clone https://github.com/<your-username>/kyc-aml-test-framework.git
cd kyc-aml-test-framework
npm install
```

### Usage

```bash
# Generate synthetic KYC data (50 profiles)
npm run generate:kyc

# Generate synthetic AML data (200 transactions)
npm run generate:aml

# Generate all synthetic data
npm run generate:all

# Run all test cases via Jest
npm test

# Generate RTM report (JSON + HTML)
npm run report:rtm

# Run everything in sequence
npm run run:all
```

### Custom Data Volume

```bash
# Generate 100 KYC profiles
node src/data/kycDataGenerator.js 100

# Generate 500 AML transactions
node src/data/amlDataGenerator.js 500
```

---

## Test Results

```
Test Suites:  2 passed, 2 total
Tests:        35 passed, 35 total
Pass Rate:    100%

Coverage:
  Statements : 96.71% (147/152)
  Branches   : 81.94% (59/72)
  Functions  : 100%   (10/10)
  Lines      : 97.69% (127/130)
```

---

## Deliverables

| # | Deliverable | File | Description |
|---|-------------|------|-------------|
| 1 | Requirements Document | `docs/requirements.md` | 50 requirements, 4 epics, 33 user stories, 5 sprint plans |
| 2 | KYC Synthetic Data | `src/data/kycDataGenerator.js` | Generates 50 customer profiles with risk scoring |
| 3 | AML Synthetic Data | `src/data/amlDataGenerator.js` | Generates 200 transactions with 8 AML scenarios |
| 4 | KYC Test Suite | `src/tests/kyc.test.js` | 8 test cases for KYC processes |
| 5 | AML Test Suite | `src/tests/aml.test.js` | 8 test cases for AML processes |
| 6 | RTM Report Generator | `src/reports/rtmReport.js` | Traceability matrix with coverage analysis |

---

## How Generative AI Was Used

| Phase | AI Contribution |
|-------|-----------------|
| **Requirements Gathering** | Generated 50 comprehensive requirements across 7 categories with unique IDs |
| **Epic & User Story Creation** | Structured 33 user stories into 4 epics with acceptance criteria |
| **Story Point Estimation** | Fibonacci-scale estimation with dependency-aware prioritization |
| **Sprint Planning** | 5 balanced sprints (~40 pts/sprint) with dependency ordering |
| **Conflict Resolution** | Modeled team member departure scenario with velocity adjustment strategy |
| **Synthetic Data Design** | Designed realistic data schemas with edge cases (PEP, expired docs, 8 AML patterns) |
| **Test Case Generation** | Created 16 test cases with 35 assertions, achieving 100% pass rate |
| **RTM Automation** | Automated traceability mapping with coverage gap analysis |

---

## 📝 License

ISC

---

> Built with ❤️ using Generative AI at **TechSpark Solutions**
