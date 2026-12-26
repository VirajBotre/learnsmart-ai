# LearnSmart AI — upgraded SDG 4 learning platform prototype

A responsive front-end prototype for a student learning platform supporting **SDG 4: Quality Education**.

## Features in this version
- Responsive dashboard and mobile navigation
- 10 subject areas with searchable subject cards, topics and level filters
- Subject-wise quizzes with difficulty filters, 5/10-question settings, instant marking and explanations
- Quiz history, average score, best score and progress dashboard (saved in browser localStorage)
- JavaScript Code Lab with a restricted sandboxed iframe for running JavaScript
- Study Buddy with sample rule-based explanations
- Demo sign-up/sign-in flow, local profile and sign-out
- Dark mode

## Run locally
1. Extract the ZIP.
2. Open the `learnsmart-ai` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

No build command or framework is required.

## Deploy on Vercel
1. Push these files to your GitHub repository.
2. In Vercel, import the repository.
3. Choose **Other** as Framework Preset.
4. Leave Build Command empty and set Output Directory to `.`.
5. Deploy. Future pushes to the connected branch trigger redeployment.

## Important prototype limitations
- **Authentication is a demo only.** The browser stores demo account data in localStorage. It is not secure authentication and must not be used with real passwords or sensitive information. Use Supabase Auth (or another production authentication provider) before public launch.
- **Progress is stored only in the current browser.** It is not synced across devices or users. Add a database and row-level security for persistent student accounts.
- **Study Buddy is rule-based demo logic, not a live AI model.** To add real AI responses, call an AI provider from a Vercel serverless function or another secure backend. Never put secret API keys in `script.js`.
- **Only JavaScript execution is enabled in Code Lab.** Python, Java, C and C++ are shown as future integrations. To run them, integrate a code execution provider such as Judge0 through a secure backend. Do not send private API credentials from the browser.
- Subject notes and quiz questions are starter content. Review and expand the curriculum before using it as a formal educational resource.

## Suggested next production steps
1. Connect Supabase Auth and a database for profiles, quiz attempts and saved progress.
2. Add a secure serverless AI endpoint for the Study Buddy.
3. Add a server-side code runner integration for Python, Java, C and C++.
4. Expand question banks, add lesson notes, accessibility checks and educator review.
