<p align="center">
<img width="500" height="500" alt="privacy-check-logo-transparent" src="https://github.com/user-attachments/assets/a8a208b6-f5e6-484c-baa9-b967c5ae4b2c" />
</p>


# BYAN – Before You Agree

> Know your rights. Understand your terms.

BYAN (formerly PrivacyCheck) is a web app that analyzes a website's Terms of Service and Privacy Policy. It extracts the important clauses, gives a 0–100 risk score, and writes a short summary in English or Arabic. It is our graduation project.

**Live demo:** www.byan.website

## Features

- **URL analysis:** paste a website link and the app fetches and reads the policy text.
- **Screenshot analysis:** upload up to 10 screenshots of a policy. Text is read in English and Arabic with Tesseract.js (OCR), in the browser.
- **Risk scoring:** a 0–100 score with Low / Moderate Risk / High Risk levels.
- **Clause detection:** data collection, third-party sharing (flagged as PDPL-related), data retention and limits on user rights.
- **AI summaries:** Groq (`gpt-oss-120b`) returns structured JSON, with a keyword-based fallback if the AI fails. Visitors with an access code are analyzed with OpenAI.
- **Custom analysis option:** an optional classifier hosted on Hugging Face sorts clauses into categories.
- **Comparison:** compare two websites side by side on the results page.
- **No accounts:** BYAN does not require sign-up or login. Each result has its own link.
- **Feedback on findings:** visitors can vote on a finding and suggest a category. Votes are reviewed by the team.
- **Popular page:** websites analyzed at least five times are listed with their domain, score and date.
- **Arabic / English:** automatic language detection, translation route, RTL layout.
- **Light / dark mode:** theme saved in the browser.
- **Contact form:** sends e-mail through Resend, with a confirmation e-mail to the visitor.
- **Info pages:** About, How It Works, FAQ, Glossary, Disclaimer, Privacy Policy, Terms of Use and Contact.

## Tech Stack

| Area | Technology |
|---|---|
| Framework | Next.js 16.3.4, React 19.2.8 (TypeScript) |
| Database | Neon (serverless Postgres), `@neondatabase/serverless` |
| AI | Groq API (`gpt-oss-120b`); OpenAI for access-code visitors; Hugging Face classifier for the custom option |
| OCR | Tesseract.js |
| E-mail | Resend |
| Hosting | Vercel |

## Testing

There are two test scripts in `scripts/` (`test-phase1.mjs` and `test-phase2.mjs`). They are not yet part of the npm scripts.

## Project Structure

- `src/app/`: pages and API routes
- `src/database/`: database helpers
- `src/lib/`: shared helpers
- `nlp/`: analysis engine (clause extraction and risk scoring)
- `migrations/`: SQL migrations, run manually
- `scripts/`: test scripts
- `public/`: images and static files

## Team

| Member | Role |
|---|---|
| Shahad Alrashoud | Team lead, AI and analysis engine, project management |
| Gadah Almutairi | Front end |
| Nourah Almudbil | Back end |

**Supervisor:** Dr. Nisreen Innab

## Screenshots

<img width="1123" height="646" alt="image" src="https://github.com/user-attachments/assets/4b618096-b85d-49cd-bab4-a78f7f1637d1" /> homepage

## Disclaimer

BYAN gives automated, informational summaries and is not legal advice. See the [Disclaimer](https://www.byan.website/disclaimer) and [Privacy Policy](https://www.byan.website/privacy) on the website.