# Study Copilot

A study workspace for notes, topic explanations, questions and timed assessments. The bundled database normalization lesson includes a six-page PDF and 45 practice questions.

## Run locally

Install Python 3.12 or newer, Node.js and the Vercel CLI. Run `vercel dev` from this directory. Set GEMINI_API_KEY as an environment variable for the Python function. Keep secrets outside Git. Use the Vercel production environment for the hosted key.

## Data handling

The browser stores notes, drafts and grades locally. Text PDFs up to 4 MB go to a Python function for extraction. AI features send notes, questions and written responses to Gemini. Avoid sensitive data. Clearing browser storage removes saved progress. AI marking is approximate.

## Deployment

Deploy the repository root on Vercel. Static content lives under public. The Python function is in api/study.py. The service has a per-instance burst limit. Use provider quotas for global usage limits.
