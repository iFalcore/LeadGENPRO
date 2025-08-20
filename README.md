# Lead Gen Pro — Merged (Material Tailwind + Legacy App)

This project combines a Material Tailwind React shell (with dark mode) and your original Lead Gen Pro app under `/leadgen`.

## Quick start
```bash
npm install
cp .env.example .env.local   # edit VITE_API_URL to your backend (e.g. http://localhost:4000)
npm run dev
```

Routes:
- /auth/sign-in, /auth/sign-up
- /dashboard, /companies, /activity, /settings
- /leadgen  ← loads your legacy `src/leadgen/updated_app.js`

## Legacy files copied into `src/leadgen/`
- api_service.js
- auth_context.js
- companies_search_page.js
- env_file.sh
- protected_route.js
- updated_app.js
- updated_dashboard_home.js
- updated_package_frontend.json
- updated_routes.js
- updated_signin.js
- updated_signup.js
