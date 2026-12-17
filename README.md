# Data for Decisions Consultancy Website

The official website for **Data for Decisions (D4D) Consultancy**, a multidisciplinary research and consultancy firm based in Juba, South Sudan. D4D provides research, monitoring and evaluation, data analysis, capacity development, geographic information systems, and IT solutions that help organizations make informed decisions.

Built with React 19, Vite, and Tailwind CSS.

## Prerequisites

- **Node.js** 20 or later
- **npm** 10 or later

Check your versions:

```bash
node -v
npm -v
```

## 1. Install dependencies

From the project root:

```bash
npm install
```

## 2. Set up contact form email delivery

The contact form sends submissions to an inbox via [Web3Forms](https://web3forms.com); no custom backend is required.

1. Create or obtain a Web3Forms access key for `D4Dquality20@gmail.com`.
2. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

3. Add the access key:

   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your-access-key-here
   ```

4. Restart the development server so Vite receives the environment variable.

The `.env` file is gitignored. Configure a separate key for each deployment environment.

## 3. Run the development server

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

## 4. Build for production

```bash
npm run build
```

The optimized static site is generated in `dist/`.

## 5. Preview the production build

```bash
npm run preview
```

## 6. Lint the code

```bash
npm run lint
```

## Project structure

```text
src/
├── assets/          Images, videos, icons, and logos
├── components/
│   ├── layout/      Navbar, Footer, and scroll helpers
│   ├── home/        Hero, statistics, services, partners, and testimonials
│   ├── gallery/     Gallery grid, filters, and video modal
│   ├── contact/     Contact form and contact details
│   └── common/      Shared cards, headings, buttons, and SEO
├── pages/           Route-level page components
├── services/        API and contact form integration
├── data/            Consultancy content and site configuration
├── utils/           Small shared helpers
├── App.jsx          Route definitions
└── main.jsx         Application entry point
```

## Updating organization content

Organization details are centralized in `src/data/siteConfig.js`, including contact details, address, office hours, social links, mission, vision, and values.

Replace placeholder media under `public/images/placeholders/` and `public/videos/placeholders/` with approved D4D media, then update the paths in `src/data/*.js` if filenames change.

## Connecting the backend

The contact form currently uses Web3Forms through `src/services/api.js`. If a Django REST Framework backend is introduced, update `submitContactForm` to POST to `/api/contact/`; `ContactForm.jsx` can continue calling the same service function.

## Deploying

`npm run build` creates a static `dist/` directory suitable for Netlify, Vercel, S3/CloudFront, or another static host. Configure SPA fallback/rewrite rules to serve `index.html` for unknown routes.
