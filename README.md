# Nammi Bhavana — Personal Data Analyst Portfolio

A modern, responsive personal portfolio website built with **React.js**, **Vite**, **Tailwind CSS**, **Lucide React**, **Recharts**, and **EmailJS**. Designed for an aspiring Data Analyst & Information Technology graduate.

## Features

- **Dark Navy & Purple Glassmorphism Theme** with **Dark / Light Mode Toggle** (persisted in `localStorage`)
- **Sticky Navigation Bar** with active section highlighting, mobile navigation drawer, and **Download Resume** CTA
- **Hero Section** with interactive **Recharts** analytics overview
- **About Me Section** with profile summary and core highlights
- **Technical Skills Section** across Programming, Data Analytics, Data Visualization, and Business Intelligence (no fabricated proficiency percentages)
- **Filterable Projects Section** with technology filtering, clearly labelled placeholder previews, detailed project modal, and placeholder GitHub modal until repository links are added
- **Education Timeline** (`2018–2025`)
- **Certifications Section** with placeholder certificate viewer until verified URLs are added
- **Functional Contact Form** powered by `@emailjs/browser` with field/email validation, honest error reporting, and `mailto:` fallback
- **Deployment Ready** with `vercel.json` and `netlify.toml`

## Project Structure

```text
portfolio/
├── public/
│   ├── favicon.svg
│   └── Nammi_Bhavana_Resume.pdf
├── src/
│   ├── components/
│   │   ├── AboutSection.jsx
│   │   ├── BackToTop.jsx
│   │   ├── CertificationsSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── EducationSection.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectPreviewVisual.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── SectionHeading.jsx
│   │   └── SkillsSection.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useRevealOnScroll.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── netlify.toml
├── package.json
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure EmailJS (for Contact Form)**:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Create an account at [EmailJS](https://www.emailjs.com/), create an Email Service and Email Template, and add your credentials:
     ```env
     VITE_EMAILJS_SERVICE_ID=your_service_id
     VITE_EMAILJS_TEMPLATE_ID=your_template_id
     VITE_EMAILJS_PUBLIC_KEY=your_public_key
     ```
   - Suggested EmailJS template variables used by `ContactSection.jsx`: `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`, `{{to_name}}`.

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   npm run preview
   ```

## Updating Placeholders

- **GitHub URLs, Live URLs, and Certificate URLs**: Open `src/data/portfolioData.js` and replace `githubUrl: null`, `liveUrl: null`, or `certificateUrl: null` with your real URLs.
- **Resume PDF**: Replace `public/Nammi_Bhavana_Resume.pdf` with your latest tailored PDF resume whenever needed.
- **Project Screenshots**: Add your actual dashboard/EDA screenshots to `public/images/` and wire them into `ProjectsSection.jsx` / `ProjectPreviewVisual.jsx`.

## Deployment

### Vercel
1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Set Framework Preset to **Vite**, Build Command to `npm run build`, and Output Directory to `dist`.
4. Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` under **Environment Variables**.
5. Deploy (`vercel.json` is already included).

### Netlify
1. Push this repository to GitHub.
2. Create a new site from Git in [Netlify](https://www.netlify.com/).
3. Build command `npm run build` and publish directory `dist` are preconfigured in `netlify.toml`.
4. Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` under **Site configuration > Environment variables**.
5. Deploy.
