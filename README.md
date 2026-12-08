
# Avyalie's Korean

A Korean language learning website presenting the instructor, courses, teaching approach and Korean culture.

## Live Website

https://shreepragya.github.io/avyalie-s-korean-website/

## Repository

https://github.com/Shreepragya/avyalie-s-korean-website

## Built With

- React
- TypeScript
- Vite
- CSS
- GitHub
- GitHub Actions
- GitHub Pages


# Avyalie's Korean

**Discover Korean. Experience the Culture. Master the Language.**

Website for **Avyalie's Korean**, an independent Korean language learning and strategic TOPIK II preparation initiative led by Avyalie Chaturvedi.

---

## Project Structure

- `index.html` — Entry HTML, SEO & OpenGraph metadata, and Google Fonts (`Cormorant Garamond`, `DM Sans`, `Noto Serif KR`, `Noto Sans KR`).
- `src/index.css` — Contemporary Korean Heritage palette, editorial typography, Hanji textures, and accessible reduced-motion CSS.
- `src/config/siteConfig.ts` — Central configuration file for Google Forms URLs, Instagram handle, contact details, and image paths.
- `src/components/` — Modular sections (`Navbar`, `HeroSection`, `InstructorSection`, `CoursesSection`, `MethodologySection`, `CultureExperienceSection`, `WhyAvyalieSection`, `EnrolmentSection`, `Footer`, `EditorialImage`).
- `src/assets/images/` — Curated Korean architectural and cultural photography.
- `public/assets/images/` — Target folder for the instructor's uploaded Hanbok portrait (`avyalie-hanbok.jpg`).

---

## Customisation Guide

All editable links, contact details, and image paths are centralised in **`src/config/siteConfig.ts`**:

### 1. Replace Google Forms URLs
Open `src/config/siteConfig.ts` and replace the three placeholders under `forms` with your live `https://docs.google.com/forms/...` links:
- `basicCourseUrl`: replace `'BASIC_COURSE_FORM_URL'`
- `topikIIUrl`: replace `'TOPIK_II_FORM_URL'`
- `generalEnquiryUrl`: replace `'GENERAL_ENQUIRY_FORM_URL'`

Once replaced with valid `https://` URLs, every registration and enquiry button opens the corresponding Google Form in a new browser tab.

### 2. Contact Details & Instagram
In `src/config/siteConfig.ts` under `contact`, update:
- `instagramHandle`
- `instagramUrl`
- `email`
- `teachingModeNote`

### 3. Instructor Photograph
The instructor portrait is stored at:
```text
public/assets/images/awyaya-chaturvedi-hanbok.jpeg
```
*(Or update `SITE_CONFIG.images.instructorPortrait` in `src/config/siteConfig.ts` to match your chosen filename.)*

---

## Local Development

```bash
npm install
npm run dev
```

Build static files for production:

```bash
npm run build
```

---

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. If deploying to a project repository URL (`https://<username>.github.io/<repo-name>/`), add `base: '/<repo-name>/'` inside `defineConfig` in `vite.config.ts` and update `public/` image paths in `src/config/siteConfig.ts` if needed. (If using a custom domain or `https://<username>.github.io/`, no `base` change is needed.)
3. In your GitHub repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The included `.github/workflows/deploy.yml` workflow will automatically build `dist/` and publish to GitHub Pages on every push to `main`.
