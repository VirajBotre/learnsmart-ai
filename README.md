# LearnSmart AI – SDG 4 Prototype

A responsive, static front-end prototype for an AI-based personalized learning assistant.

## Run locally
1. Extract the ZIP.
2. Open the `learnsmart-ai` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

## Deploy on Vercel
1. Create a GitHub repository (for example, `learnsmart-ai`).
2. Upload `index.html`, `style.css`, and `script.js` to the repository root.
3. Sign in at https://vercel.com/ using GitHub.
4. Select **Add New → Project**, then import the `learnsmart-ai` repository.
5. Framework Preset: **Other**.
6. Build Command: leave empty; Output Directory: `.` (or leave the default if Vercel detects the static site).
7. Select **Deploy**. Vercel will provide a public URL.

## Current prototype features
- Responsive student dashboard
- Sample learning statistics and topic mastery bars
- Suggested learning activity
- Interactive Python knowledge-check quiz with feedback
- Mobile navigation

## Important
This is currently a front-end demonstration using sample data. It does not yet include real student accounts, a database, a trained ML model, or live AI-generated content. Those can be added in the next development phase.
