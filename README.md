# Personal Portfolio Website (B.Tech Student)

![Portfolio Preview](public/images/portfolio-preview.jpg)

A modern, minimalist, responsive portfolio built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **EmailJS**.

## Quick Start

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Customization Guide

All content is centralized in a single file:

- **`src/data/portfolio.js`** — Update your name, degree, branch, college, CGPA, skills, projects, experience, verified coding stats, achievements, leadership roles, and social links.
- **Portrait Photo** — Add your headshot at `public/images/portrait.jpg` and set `personal.avatarUrl` to `"/images/portrait.jpg"` in `src/data/portfolio.js`.
- **Project Screenshots** — Optionally place screenshots in `public/images/` and set `thumbnailUrl` on any project. Otherwise, built-in architectural UI previews render automatically.
- **Resume PDF** — Place your signed resume at `public/resume.pdf` (the Resume section also includes an ATS-friendly **Print / Save PDF** view that formats cleanly on A4).
- **Contact Form (EmailJS)** — Copy `.env.example` to `.env` and fill in your EmailJS Service ID, Template ID, and Public Key:
  ```env
  VITE_EMAILJS_SERVICE_ID=your_service_id
  VITE_EMAILJS_TEMPLATE_ID=your_template_id
  VITE_EMAILJS_PUBLIC_KEY=your_public_key
  ```
