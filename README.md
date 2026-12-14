# BYAN: Before You Agree

**Understand the terms before you agree.**

BYAN is an AI-powered policy analysis platform developed as a university graduation project. It helps users understand website Terms of Service and Privacy Policies through simplified explanations, highlighted clauses, and risk assessments.

The platform is designed with Saudi Arabia's Personal Data Protection Law (PDPL) in mind and supports both Arabic and English.

**Live Website:** https://www.byan.website

> BYAN is an automated informational tool. It does not provide legal advice.

## Features

- **Policy Analysis:** Analyze a website's policies from its address, or from pasted policy text.
- **Risk Assessment:** Receive a risk score from 0 to 100, categorized into Low, Moderate Risk, and High Risk.
- **Evidence-Based Findings:** Review flagged clauses with supporting excerpts from the original policy.
- **Policy Comparison:** Compare two policies side by side.
- **Legal Glossary:** Understand legal terminology through simplified explanations.
- **Bilingual Interface:** Full English and Arabic support, including RTL layout.
- **User Feedback:** Submit feedback on individual findings to help evaluate analysis accuracy.
- **No Account Required:** Access the platform without creating an account.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React & TypeScript | Frontend development |
| Tailwind CSS | Styling |
| PostgreSQL (Neon) | Database |
| Groq & OpenAI | AI-powered analysis |
| Custom classifier service | Clause classification for the custom analysis option |
| Resend | Contact-form email delivery |
| Vercel | Hosting and deployment |

## Risk Assessment

BYAN assigns a risk score based on verified findings.

| Severity | Score contribution |
|---|---:|
| High | 20 |
| Medium | 10 |
| Low | 4 |

The overall score is capped at 100.

Risk categories:

- **0–29:** Low
- **30–59:** Moderate Risk
- **60–100:** High Risk

A finding counts only if its supporting excerpt matches the original policy text word for word. Findings that cannot be matched are rejected and excluded from scoring.

## Project Structure

```text
src/
  app/          Pages and API routes
  app/components/  Shared UI components
  database/     Database queries
  lib/          Configuration, shared helpers and API clients
nlp/            Clause extraction, evidence validation and risk scoring
migrations/     SQL migrations, applied in numeric order
```

## Getting Started

### Prerequisites

- Node.js
- npm
- A PostgreSQL database (Neon)
- The API credentials listed below

### Installation

```bash
git clone https://github.com/ShahadAlrashoud/BYAN-BeforeYouAgree.git
cd BYAN-BeforeYouAgree
npm install
```

Create a `.env.local` file in the project root with the variables below.

### Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string |
| `GROQ_API_KEY` | Yes | Groq API access (default AI provider) |
| `OPENAI_API_KEY` | Yes | OpenAI API access |
| `OPENAI_ACCESS_CODE` | Yes | Access code that unlocks OpenAI-based analysis |
| `CLASSIFIER_URL` | Yes | Address of the custom classifier service |
| `IP_HASH_SECRET` | Yes | Secret key used to hash IP addresses |
| `REVIEWER_CODE` | Yes | Access code for reviewers |
| `RESEND_API_KEY` | Yes | Email delivery |
| `CONTACT_FROM_EMAIL` | Yes | Sender address for contact-form email |
| `CONTACT_TO_EMAIL` | Yes | Contact-form recipient |
| `CACHE_TTL_DAYS` | No | Result-cache duration in days (default: 7) |

Feature flags, such as `FLAG_RESULT_CACHE` and `NEW_HOME`, are read in `src/lib/aiConfig.js`. They are off unless set to `true`.

### Database Setup

Apply the SQL files in `migrations/` to your database in numeric order (001 to 004) before the first run.

### Run Locally

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Available Scripts

```bash
npm run dev
npm run build
npm start
npm run lint
```

## Privacy and Data Handling

BYAN does not require users to create accounts.

Analysis results are associated with unique links and can only be opened by the browser that performed the analysis.

IP addresses are stored as keyed hashes for usage-limit enforcement.

When result caching is enabled, URL analysis results may be cached for reuse. The cache duration defaults to seven days and can be configured through `CACHE_TTL_DAYS`. Expired cache entries are no longer served, but this does not mean the underlying records are automatically deleted.

For further details, see the [Privacy Policy](https://www.byan.website/privacy).

## Project Team

**Graduation Project**

Department of Engineering and Computer Science
Almaarefa University
2026

1. [Shahad Alrashoud](https://github.com/ShahadAlrashoud)
2. [Gadah Almutairi](https://github.com/gadah0204-oss)
3. [Nourah Almudbil](https://github.com/Nourah20302030)

**Supervisor:** Dr Nisreen

## License

All rights reserved.
