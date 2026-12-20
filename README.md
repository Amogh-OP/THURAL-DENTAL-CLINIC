# Thukral Dental Clinic Website

Premium orthodontic and dental clinic website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm start
```

## Editing Clinic Details

All editable clinic data lives in one central file: **`src/config/clinic.ts`**.

Update the following fields once verified by the clinic:

1. **Production URL** (`siteUrl` or `NEXT_PUBLIC_SITE_URL` environment variable) for canonical URLs, Open Graph tags, sitemap, and robots.txt.
2. **Doctor Portrait** (`doctor.portraitUrl`): add a real photo to `public/images/` (for example `public/images/dr-anchit-thukral.jpg`) and set `portraitUrl: "/images/dr-anchit-thukral.jpg"`. When left `null`, a sunlit consultation studio visual is displayed instead.
3. **Additional Biography Details** (`doctor.editableDetails`): verified education, dental council registration number, and languages spoken.
4. **Exact Street Address & Landmark** (`contact.streetAddress`, `contact.landmark`, `contact.postalCode`). Until supplied, only `Varanasi, Uttar Pradesh, India` and the verified Google Maps directions link are displayed.
5. **Opening Hours** (`contact.openingHours`): e.g. `[{ days: "Monday – Saturday", hours: "10:00 AM – 7:00 PM" }]`.
6. **Email Address** (`contact.email`): optional verified email address.
7. **Smile Gallery** (`gallery`): strictly hidden by default (`enabled: false`). Only set `enabled: true` after adding real, consented case photographs to `public/images/` and setting `consentVerified: true` on each entry.

## Updating the Braces Treatment Image

The `01 Braces` card currently uses an architectural editorial graphic (`src/components/ui/BracesArtwork.tsx`) so it pairs cohesively with the studio photography. To swap in a real photograph, place the image in `public/images/`, update `treatments[0].image` in `src/config/clinic.ts`, and remove `isEditorialGraphic: true`.

## Deploying to Vercel

1. Push this folder to a Git repository (GitHub, GitLab, or Bitbucket).
2. Import the repository in [Vercel](https://vercel.com/).
3. Set the environment variable `NEXT_PUBLIC_SITE_URL` to your live domain (for example `https://yourdomain.com`).
4. Click **Deploy**.
