# Jigar Mandal — Developer Portfolio

A concise, responsive portfolio for Jigar Mandal, a full-stack developer focused on React, Node.js, Next.js, TypeScript, MongoDB, and AI-powered products.

## Highlights

- Dark and light themes with reduced-motion support
- Skills, experience, education, certifications, and achievements sections
- Filterable project gallery with real screenshots and project details
- Interactive developer terminal
- Validated contact form with PostgreSQL-backed message storage
- Mobile-friendly navigation and accessible controls

## Featured Projects

1. **PlotPerfect** — Real-estate discovery and property listings
2. **DevHire AI** — AI-assisted career tools for job seekers
3. **Savora Feast** — Food discovery and ordering experience
4. **NovyFlex** — Customizable fashion shopping experience

Project summaries, live links, source links, technologies, and screenshot references are maintained in `src/data/projects.ts`.

## Tech Stack

- **Framework:** React 19, TypeScript, TanStack Start, TanStack Router
- **Styling:** Tailwind CSS 4 and Framer Motion
- **Data:** TanStack Query and PostgreSQL through Lovable Cloud
- **Forms:** React Hook Form and Zod
- **Testing:** Vitest and Testing Library

## Run Locally

Requires [Bun](https://bun.sh/) and access to the project's environment variables.

```sh
bun install
bun run dev
```

The development server runs on `http://localhost:8080`.

## Available Commands

```sh
bun run dev        # Start the development server
bun run build      # Create a production build
bun run test       # Run the test suite once
bun run test:watch # Run tests in watch mode
bun run lint       # Check the codebase with ESLint
```

## Update Portfolio Content

Portfolio content is separated from presentation components:

| Content | File |
| --- | --- |
| Personal details, navigation, and introduction | `src/data/portfolio.ts` |
| Skills and AI tools | `src/data/skills.ts` |
| Work experience and internships | `src/data/experience.ts` |
| Projects and repository links | `src/data/projects.ts` |
| Education, certifications, and achievements | `src/data/education.ts` |

Components in `src/components/portfolio/` render this content. Project screenshots are stored in `public/projects/<project-slug>/`.

## Project Structure

```text
src/
├── components/portfolio/  # Portfolio sections and interactive UI
├── data/                  # Editable portfolio content
├── integrations/          # Backend clients and configuration
├── lib/                   # Contact-form schema and server functions
├── routes/                # Application routes and page metadata
└── test/                  # Automated tests
public/
└── projects/              # Real project screenshots
```

## Contact Form

The contact form validates submissions before sending them to a server function. A success message appears only after the message is stored in PostgreSQL. Environment credentials are required and must never be committed to version control.

## GitHub

[github.com/jig717](https://github.com/jig717)
