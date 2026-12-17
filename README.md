SpendWise AI – LLM Cost Optimizer

An AI-powered platform for analyzing, comparing, and optimizing Large Language Model (LLM) costs.

🚀 Project Overview

SpendWise AI helps users estimate, analyze, and optimize the costs of using Large Language Models.

Users can describe their AI workload in plain English, extract workload information using Google Gemini AI, calculate estimated monthly costs, compare models, and explore cost-saving recommendations.

✨ Key Features

1. Gemini AI Workload Intake

- Convert natural-language descriptions into structured workload information.
- Extract relevant workload parameters.
- Use Google Gemini API for AI-powered intake.

2. Manual Workload Entry

- Enter workload information manually.
- Review workload parameters before calculation.

3. LLM Cost Calculator

- Estimate monthly AI usage costs.
- Calculate costs using workload information.
- Compare estimated model expenses.

4. Cost Optimization

- Explore alternative models.
- Identify potential cost savings.
- Review optimization recommendations.

5. Model Comparison

- Compare estimated costs across models.
- Evaluate different model options for workloads.

6. Report Management

- Save calculated reports.
- Generate public demo links.
- Share reports for review.

🛠️ Technology Stack

- Frontend: React, TypeScript, Vite
- Backend: Node.js API
- AI Integration: Google Gemini API
- Deployment: Vercel
- Version Control: Git and GitHub

🏗️ Project Structure

Spendwise-AI/
│
├── api/
│   └── intake.mjs
│
├── client/
│   ├── api/
│   │   └── intake.mjs
│   ├── server/
│   │   └── intakeHandler.mjs
│   ├── package.json
│   └── vercel.json
│
├── package.json
├── package-lock.json
├── vercel.json
└── README.md

⚙️ Installation and Setup

Prerequisites

- Node.js
- npm
- Google Gemini API key

1. Clone the repository

git clone https://github.com/sandhyasoumiya16-rgb/SpendWisw-AI.git
cd Spendwise-AI

2. Install dependencies

npm ci
npm --prefix client ci

3. Configure Gemini API

Create a Gemini API key through Google AI Studio.

Add the key to Vercel Environment Variables:

GEMINI_API_KEY=your_api_key

Never commit API keys to GitHub or expose them in frontend code.

4. Run the frontend locally

npm --prefix client run dev

5. Build the frontend

npm --prefix client run build

🌐 Live Demo

https://spend-wise-ai-murex.vercel.app/

📂 GitHub Repository

https://github.com/sandhyasoumiya16-rgb/SpendWisw-AI

🔐 Security

- Keep API credentials in secure environment variables.
- Never expose private API keys in public repositories.
- Validate workload inputs before processing.
- Avoid including confidential information in public reports.

🎯 Project Objective

The objective of SpendWise AI is to help developers and businesses make informed decisions about LLM usage by providing cost estimation, model comparisons, and AI-powered optimization recommendations.

👩‍💻 Project Status

Core features implemented and deployed on Vercel.

---

SpendWise AI – Make Smarter AI Spending Decisions.