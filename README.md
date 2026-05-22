# Sunay Revad Portfolio

A responsive personal portfolio built with React and Vite. It highlights my Generative AI software development work, featured projects, certifications, resume, and contact links.

## Live Site

[View Portfolio](https://sunay4826.github.io/Portfolio-Website/)

## About

- **Name:** Sunay Revad
- **Role:** Generative AI Software Developer • DSA Enthusiast
- **Education:** B.Tech ICT student at DA-IICT
- **Email:** sunayrevad2005@gmail.com
- **Portfolio:** [sunay4826.github.io/Portfolio-Website](https://sunay4826.github.io/Portfolio-Website)

## Tech Stack

- **Frontend:** React, Vite, React Router, Tailwind CSS
- **UI & Motion:** Material UI, Lucide React, Framer Motion, AOS, SweetAlert2
- **Languages:** JavaScript, TypeScript, Python, C, C++, SQL
- **Tools:** Git, GitHub, Postman, VS Code, npm
- **Deployment:** GitHub Pages

## Features

- Responsive single-page portfolio layout
- Animated welcome screen and background visuals
- Project showcase with detail pages
- Certificate gallery with image and PDF support
- Resume link from the public assets folder
- Centralized profile, project, and certificate data
- GitHub Pages routing support through Vite base config

## Featured Projects

- **Brochure:** Website-to-brochure generator with smart RAG mode, Gemini, Cheerio, Zod, and Next.js.
- **SkyLynx:** MERN flight booking system with role-based workflows, REST APIs, and responsive booking flows.
- **AI Finance Platform:** AI-powered finance dashboard using Next.js, Prisma, PostgreSQL, Clerk, Gemini, AWS S3, and Vercel.
- **Remote Blogging Platform:** Full-stack blogging platform with Hono, Prisma, PostgreSQL, Cloudflare Workers, and Vercel.
- **Advanced PiPify:** Picture-in-picture productivity tool built with Python and Streamlit.
- **Movie Recommendation System:** Streamlit recommendation app using content-based and collaborative filtering.

## Project Structure

```text
public/
├── certificates/       # Certificate images and PDFs
├── projects/           # Project screenshots and artwork
├── profile.jpg         # Profile image
└── Sunay_Revad_Resume.pdf

src/
├── Pages/              # Main page sections
├── components/         # Reusable UI components
├── data/               # Profile, projects, and certificates data
├── App.jsx             # Routes and page composition
├── index.css           # Global styles
└── main.jsx            # React entry point
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone https://github.com/Sunay4826/Portfolio-Website.git
cd Portfolio-Website
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Customization

Update personal information in `src/data/profile.js`.

Update portfolio projects in `src/data/projects.js` and add project images to `public/projects/`.

Update certificates in `src/data/certificates.js` and add certificate images or PDFs to `public/certificates/`.

The app is configured for GitHub Pages with:

```js
base: "/Portfolio-Website/"
```

If you deploy to a different repository or domain path, update `vite.config.js`, `BrowserRouter` basename in `src/App.jsx`, and any public asset URLs that include `/Portfolio-Website/`.

## Deployment

Build the project and deploy the generated `dist/` folder:

```bash
npm run build
```

For GitHub Pages, publish the production build to the configured Pages branch or workflow for this repository.

## Contact

- **Email:** [sunayrevad2005@gmail.com](mailto:sunayrevad2005@gmail.com)
- **LinkedIn:** [Sunay Revad](https://www.linkedin.com/in/sunay-revad-564a22343/)
- **GitHub:** [@Sunay4826](https://github.com/Sunay4826)

## License

This project is open source and available under the MIT License.

---

Built by Sunay Revad.
