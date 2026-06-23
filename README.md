# Portfolio Website

Professional multi-page portfolio website for Yallappagouda Patil, implemented as a static front-end project using HTML, CSS, and small amounts of client-side JavaScript. The site presents a personal introduction, profile summary, technical skills, selected projects, and contact information without relying on a backend service, database, or build pipeline.

## Table Of Contents
- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Business Goals](#business-goals)
- [Features](#features)
- [System Architecture](#system-architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running Locally](#running-locally)
- [Application Flow](#application-flow)
- [User Workflow](#user-workflow)
- [Data Flow Diagram](#data-flow-diagram)
- [API Documentation](#api-documentation)
- [Database Design](#database-design)
- [Authentication Flow](#authentication-flow)
- [AI/ML Pipeline](#aiml-pipeline)
- [Deployment](#deployment)
- [Docker Setup](#docker-setup)
- [Testing](#testing)
- [CI/CD](#cicd)
- [Security Considerations](#security-considerations)
- [Performance Optimizations](#performance-optimizations)
- [Troubleshooting](#troubleshooting)
- [Contributors](#contributors)
- [License](#license)
- [README Maintenance Rules](#readme-maintenance-rules)
- [Changelog](#changelog)

## Overview
This repository contains a static portfolio website composed of five manually authored HTML pages:

- `index.html`: recruiter-focused landing page with a short hero, high-impact achievement cards, proof highlights, and a concise timeline.
- `about.html`: biography, education, location, roles, technology interests, and HackerRank progress widgets.
- `skills.html`: visual skill grid for languages, frameworks, cloud, AI/ML, and blockchain.
- `projects.html`: curated project showcase with four major projects, tech badges, screenshot placeholders, and GitHub links.
- `contact.html`: "Hire Me" form UI and read-only contact details for email, GitHub, and LinkedIn.

The current codebase is entirely front-end. There is no backend application, package manifest, server-side rendering layer, database schema, containerization, or deployment automation in this repository.

## Problem Statement
Professionals need a simple public-facing site to summarize identity, experience, skills, projects, and contact channels in a format that is easy to host and quick to browse.

## Business Goals
- Present a concise personal brand and technical profile.
- Highlight experience, strengths, and project breadth for recruiters, collaborators, and hiring teams.
- Provide direct access to resume and contact channels.
- Keep hosting and maintenance simple by using a static architecture.

## Features
### User-Facing Features
- Multi-page navigation across Home, About, Techstack, Projects, and Contact.
- Evidence-first home page with a 300 x 300 circular portrait and short achievement-led hero section.
- Focus areas limited to academics, research, internship, major projects, leadership, hackathons, technical skills, certifications, and contact.
- About page with education, location, role details, and tagged areas of interest.
- Skills gallery with recognizable technology icons.
- Project gallery covering web, AI/ML, blockchain, and data-oriented work.
- Contact page with visible email, GitHub, and LinkedIn details.
- Selective clickable certification cards for major credentials only.
- Short visual proof cards for high-value awards, certificates, and leadership evidence.
- Lightweight image modal for proof cards.
- Compact timeline for recent academic, research, and achievement milestones.

### UI Features
- Responsive sticky navigation with hamburger-menu support on smaller screens.
- Highlight cards, proof cards, project cards, and timeline cards.
- Automatic image fallback placeholders for missing proof assets.
- Modal-based image expansion for selected proof images.
- Font Awesome icon usage across pages.

### Content Features
- Resume asset exposed at `assets/resume.pdf`.
- Structured proof slots mapped to selected award, hackathon, leadership, and certificate filenames.
- Dedicated asset folders for awards, hackathons, leadership, projects, and certificates.
- Organization logos included in the About page.
- External project links for GitHub and demo destinations.

### Current Functional Limitations
- The contact form is visual only and does not submit to any backend or email service.
- No global client-side routing; navigation is page-to-page HTML linking.
- Many proof-image and certificate file slots are scaffolded but require the real media files to be added to the corresponding asset folders.
- Project cards currently link to the main GitHub profile unless project-specific repository URLs are added later.

## System Architecture
The project uses a static-site architecture with direct browser rendering.

```mermaid
graph TD
  User --> Browser
  Browser --> Home[index.html]
  Browser --> About[about.html]
  Browser --> Skills[skills.html]
  Browser --> Projects[projects.html]
  Browser --> Contact[contact.html]
  Home --> SharedCSS[style.css]
  Home --> SharedJS[script.js]
  Home --> EvidenceAssets[assets/photos + assets/certificates]
  Home --> BaseAssets[assets/images + assets/resume.pdf]
  Browser --> ExternalCDN[Font Awesome / Google Fonts / Icons8]
```

### Architecture Notes
- Each page is independently rendered by the browser.
- `index.html` now acts as the primary recruiter-facing portfolio experience and pulls shared behavior from `script.js`.
- `style.css` now provides the main visual system for the evidence-driven home page.
- `script.js` powers smooth scrolling, mobile navigation, fallback images, proof-image modal viewing, and contact-form preview messaging.
- External dependencies are loaded from CDNs at runtime.

## Tech Stack

| Layer | Technology | Usage |
| --- | --- | --- |
| Frontend | HTML5 | Page structure and content |
| Styling | CSS3 | Shared visual system, glass cards, responsive layout, proof cards, timeline, and base page styling |
| Interaction | Vanilla JavaScript | Smooth scrolling, mobile nav, image fallbacks, proof-image modal, and contact-form preview handling |
| Icons | Font Awesome CDN | UI icons |
| Fonts | Google Fonts | `Poppins` on selected pages |
| External Images | Icons8 CDN | Skill icons in `skills.html` |
| Static Assets | JPG, PNG, PDF | Profile photo, logos, evidence placeholders, certificates, and resume assets |
| Hosting Model | Static file hosting | Compatible with GitHub Pages, Netlify, Vercel static hosting, or any web server |

## Project Structure

```text
portfolio-main/
|-- about.html
|-- contact.html
|-- index.html
|-- projects.html
|-- README.md
|-- script.js
|-- skills.html
|-- style.css
`-- assets/
    |-- certificates/
    |-- photos/
    |   |-- awards/
    |   |-- hackathons/
    |   |-- leadership/
    |   `-- projects/
    |-- resume.pdf
    `-- images/
        |-- codex.jpg
        |-- meriise.png
        `-- profile.jpg
```

### Folder And File Guide
- `index.html`: primary recruiter-first entry point with a short hero, achievement cards, focused proof section, and compact timeline.
- `about.html`: personal profile and achievements page.
- `skills.html`: visual technology showcase.
- `projects.html`: portfolio projects catalog.
- `contact.html`: contact details and non-functional inquiry form.
- `style.css`: shared stylesheet for the visual portfolio system and reusable page-level styling.
- `script.js`: active client-side logic for navigation, image fallbacks, modal viewing, and contact-form preview behavior.
- `assets/images/`: local images used by the home and about pages.
- `assets/photos/`: structured image folders for awards, hackathons, leadership, and project screenshots.
- `assets/certificates/`: reserved certificate document slots referenced by the evidence cards.
- `assets/resume.pdf`: downloadable/viewable resume asset linked from the home page.

## Installation
No package manager setup is required because the repository contains static files only.

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Move into the project directory:

```bash
cd portfolio-main
```

3. Open `index.html` directly in a browser, or serve the directory with a static web server.

## Environment Variables
There are no environment variables in the current repository.

| Variable | Description |
| --- | --- |
| None | This project does not read from `.env`, process environment, or secret configuration files |

## Running Locally
### Option 1: Open Directly
Open `index.html` in any modern browser.

### Option 2: Serve With Python

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/`.

### Option 3: Serve With VS Code Live Server
- Open the folder in VS Code.
- Start a Live Server session on `index.html`.

## Application Flow
The site does not have business-logic workflows typical of a full-stack product. The current end-to-end flow centers on quick profile scanning, proof review, project browsing, and direct contact.

```mermaid
flowchart TD
  Start[User opens site] --> Home[Home page]
  Home --> Hero[Hero achievements and portrait]
  Hero --> Evidence[Achievement cards and proof highlights]
  Evidence --> Timeline[Compact timeline]
  Home --> Nav{Choose page or section}
  Nav --> About[About page]
  Nav --> Skills[Skills page]
  Nav --> Projects[Projects page]
  Nav --> Contact[Contact page]
  Home --> Resume[Open resume PDF]
  Projects --> ExternalLinks[Open GitHub or demo links]
  Contact --> ManualOutreach[Copy contact details or fill visual form]
```

## User Workflow
- Visitor lands on the home page and immediately sees the portrait-led hero section and top achievement highlights.
- Visitor scans focused proof cards for awards, certificates, and leadership evidence.
- Visitor can open selected proof images in a modal for closer viewing.
- Visitor uses desktop navigation or the mobile menu to move between pages.
- Visitor checks the About page for education, location, current roles, and achievements.
- Visitor reviews technical skills from the grid on the Techstack page.
- Visitor explores showcased projects and follows outbound links.
- Visitor opens the resume or uses the contact page for outreach details.

## Data Flow Diagram
Because the site is static, data flow is minimal and mostly content delivery.

```mermaid
graph LR
  LocalFiles[Local HTML/CSS/JS files] --> BrowserRender[Browser rendering]
  BrowserRender --> UserView[Displayed UI]
  EvidenceFolders[assets/photos + assets/certificates] --> BrowserRender
  CDNAssets[CDN fonts/icons] --> BrowserRender
  LocalMedia[Local image and PDF assets] --> BrowserRender
  UserView --> OutboundLinks[External GitHub, demo, LinkedIn links]
```

## API Documentation
There are no API endpoints in the current repository.

| Field | Status |
| --- | --- |
| Backend Server | Not present |
| REST API | Not present |
| GraphQL API | Not present |
| Form Submission Endpoint | Not present |
| Authentication API | Not present |

## Database Design
There is no database integration in the current implementation.

| Area | Status |
| --- | --- |
| Relational Database | Not present |
| NoSQL Database | Not present |
| ORM | Not present |
| Migrations | Not present |
| Schema Files | Not present |

## Authentication Flow
Authentication is not implemented in this repository.

```mermaid
flowchart LR
  User --> PublicPages[Public portfolio pages]
  PublicPages --> NoAuth[No login, session, JWT, or OAuth]
```

## AI/ML Pipeline
No AI or ML pipeline exists in this repository itself.

Important distinction:
- The portfolio content references AI/ML projects on the Projects page.
- Those project descriptions are informational only.
- No model files, inference code, embeddings, vector stores, prompt pipelines, or AI services are shipped in this codebase.

## Deployment
### Current State
- No deployment manifests or platform configuration files are included.
- The project is suitable for any static hosting provider.

### Recommended Static Hosting Targets
- GitHub Pages
- Netlify
- Vercel static deployment
- Nginx or Apache serving the project directory
- Any object-storage plus CDN setup for static files

### Basic Production Deployment Steps
1. Upload the repository contents to a static hosting platform.
2. Ensure `index.html` is configured as the default document.
3. Preserve the `assets/` folder structure so image and PDF links remain valid.
4. Verify outbound links and resume path after deployment.

## Docker Setup
Docker is not configured in the current repository.

| Item | Status |
| --- | --- |
| `Dockerfile` | Not present |
| `docker-compose.yml` / `compose.yaml` | Not present |
| Container networking | Not present |
| Image build instructions | Not present |

## Testing
Automated tests are not present.

### Manual Verification Checklist
- Open each HTML page and confirm it renders without missing local assets.
- Confirm `index.html` anchor navigation and page links resolve correctly.
- Check the mobile menu toggle on the home page under a narrow viewport.
- Open proof cards that contain images and confirm the modal viewer appears.
- Confirm missing proof images gracefully fall back to placeholder visuals instead of breaking the layout.
- Open `assets/resume.pdf` from the "View Resume" button.
- Validate that project, GitHub, LinkedIn, and contact links open correctly.
- Confirm the contact form renders properly, while understanding it currently has no submission behavior.

## CI/CD
No CI/CD workflows are included in the repository.

| Capability | Status |
| --- | --- |
| GitHub Actions | Not present |
| Lint pipeline | Not present |
| Test pipeline | Not present |
| Deployment pipeline | Not present |

## Security Considerations
- No secrets are embedded through environment-variable configuration because no env-based config exists.
- The site is public-only and does not process authentication credentials on the client or server.
- The visible contact form can create a false expectation of submission; if kept, it should either be wired to a secure backend or clearly labeled as non-submitting.
- External CDN assets introduce third-party availability and supply-chain considerations.
- Client-side modal behavior should be retested whenever proof markup or image sources change.
- External links should be reviewed regularly to avoid broken or misleading destinations.
- If deployed publicly, content-security policy, HTTPS, and link hardening should be handled by the host platform.

## Performance Optimizations
### Already Beneficial
- Static HTML pages have no client-side framework runtime.
- Local media assets reduce dependence on complex asset pipelines.
- A single shared CSS and JS entry for the home experience improves reuse.
- Simple page structure keeps rendering overhead low.

### Improvement Opportunities
- Consolidate inline styles into `style.css` to improve maintainability and caching.
- Minify CSS, HTML, and images for production distribution.
- Optimize image sizes and formats for faster load times.
- Add `loading="lazy"` to non-critical images where appropriate.
- Reduce duplicated Font Awesome imports on the home page.

## Future Improvements
- [ ] Connect the contact form to a backend, serverless function, or email service.
- [ ] Replace placeholder project repository and demo URLs with real destinations.
- [ ] Extract repeated header and navigation markup into reusable partials if moving to a templating system.
- [ ] Normalize styling into a single clean stylesheet.
- [ ] Add accessibility improvements such as landmark roles, focus states, and form labels tied to inputs.
- [ ] Introduce automated linting and basic UI validation.
- [ ] Add deployment automation for a chosen static-hosting target.
- [ ] Add a favicon, SEO metadata, and social preview tags.

## Troubleshooting
### Resume Link Does Not Open
- Verify that `assets/resume.pdf` exists and the deployment preserved the `assets/` directory.

### Images Do Not Render
- Confirm case-sensitive file names match the HTML references in `assets/images/`.

### Mobile Menu Does Not Work
- The menu logic exists only inside `index.html`; ensure the inline script remains present if the page is refactored.

### Contact Form Does Nothing
- This is expected in the current implementation because no submit handler or backend endpoint is defined.

### Proof Images Show Placeholders
- This is expected until the requested proof files are added to the corresponding folders under `assets/photos/` and `assets/certificates/`.

### Project Links Need Per-Project Repositories
- `projects.html` currently points to the main GitHub profile. Replace those links with project-specific repositories when available.

### Styling Looks Inconsistent Across Pages
- All main pages now use the shared design system. If any page still looks off after deployment, clear cache and reload the stylesheet.

## Contributors
- Yallappagouda Patil

## License
No license file is present in the repository. All usage rights remain undefined until a license is explicitly added.

## README Maintenance Rules
This README is intended to remain the single source of truth for the repository in its current scope.

When the codebase changes, update only the affected sections:
- Update `Project Structure` when files or folders are added, moved, or removed.
- Update `Tech Stack` when new libraries, CDNs, frameworks, or hosting requirements are introduced.
- Update `Features`, `Application Flow`, and `System Architecture` when UI behavior or navigation changes.
- Update `API Documentation`, `Database Design`, and `Authentication Flow` only if those layers are actually added to the repository.
- Update `Environment Variables` if any runtime configuration is introduced.
- Add a new entry to the changelog with the date and a concise summary of documentation changes.

## Changelog
- 2026-06-22: Redesigned all existing portfolio pages with a shorter recruiter-focused UI, removed sports and cultural content, and aligned the site around academics, research, internship, projects, leadership, hackathons, skills, certifications, and contact.
- 2026-06-22: Added a visual evidence system to the home page with achievement sections, certificate cards, gallery modal, timeline, and structured evidence asset folders.
- 2026-06-22: Created the initial repository README based on the current codebase, documenting the static-site architecture, asset structure, flows, limitations, and maintenance rules.
