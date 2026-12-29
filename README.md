# Mayur Rathod — Portfolio

A responsive portfolio for Mayur Rathod, built with semantic HTML, CSS, and vanilla JavaScript on Vite. The 2027 refresh uses a clean, enterprise-inspired layout with a light default theme, blue accents, and an optional dark theme.

## Visual direction

The portfolio presents software development, Python and applied AI/ML projects, project-based freelance experience, skills, education, and credentials. Project cards open accessible detail dialogs with technology tags and GitHub repository links. Project scope is disclosed as educational prototypes; production deployment, performance metrics, and client outcomes are not claimed without evidence. No résumé download link is shown.

## Run locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

The production site is generated in `dist/`. Configure a static host such as Netlify to publish that directory.

## Selected projects

The project section links to individual GitHub repositories from each project detail pop-up:

- AI Snake Game and AI Tic-Tac-Toe
- Gemini AI Chatbot
- AI Cybersecurity Anomaly Detection
- AI Entertainment Recommendation
- Transportation Traffic Prediction
- Real Estate Price Prediction
- Finance Stock Prediction
- AI Healthcare Disease Prediction (educational demo)

The portfolio intentionally has no résumé download link. The ATS-formatted 2027 CV is saved as `public/Mayur_Rathod_ATS_CV_2027.pdf` and copied into `dist/` during production builds; the earlier résumé PDF remains unchanged. The contact form opens the visitor's default email app with the message filled in; it does not submit to a web service.
