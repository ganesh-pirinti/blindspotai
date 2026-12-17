# BlindSpot AI Demo

A classical light-theme interactive frontend prototype for a hackathon project. Built with Next.js and React, ready to deploy on Vercel.

## What works in this demo
- Responsive landing page and project overview
- Editable sample workflow manifest
- Local interactive demo scan state
- Filterable sample findings and detail view
- Demo-only verification toggle
- Downloadable JSON report

## Important limitation
This is a frontend demonstration with illustrative findings. It does **not** perform real security scanning, execute submitted code, call an LLM, use a sandbox, or verify actual fixes. The “Run demo analysis” button and verification toggles demonstrate the intended interface only. Do not present these interactions as real security test results.

## Run locally
Requires Node.js 18.17 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel
1. Create a new public or private GitHub repository.
2. Extract this ZIP and push the contents of this folder to the repository root.
3. In Vercel, choose **Add New → Project** and import the repository.
4. Keep the framework preset as **Next.js** and leave build settings at their defaults.
5. Click **Deploy**. No environment variables are required for this frontend demo.

## Before a real release
Replace the sample rules and static findings with a backend scanner, secure sandbox execution, authentication and authorization where needed, server-side validation, rate limits, and real regression-test results. Never execute untrusted submitted code in the Next.js application process.
