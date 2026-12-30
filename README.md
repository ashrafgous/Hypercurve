# Hypercurve — complete landing page

## Open the preview
After extracting the ZIP, open View-locally.html in your browser. The preview includes the images, font, styles, and interactivity. Booking links need internet access. This file is a snapshot, not the file to edit.

## Run the React project
Use Node 22.12+ or 24 and npm in the directory containing package.json:

    npm ci
    npm run dev

Edit src/LandingPage.jsx and src/components/. Shared styles are in src/hypercurve.css. The hero, closing CTA, services, Why us and motion overrides are in src/studio.css. The font is local and the artwork is in public/studio. Build with npm run build; npm run preview serves the built result. The build emits HTML with the content already rendered, then React hydrates it. Deploy the contents of dist/ at the root of a static host. To regenerate the optional offline snapshot after building, run:

    node scripts/portable.mjs View-locally.html

## Integrate into an existing Next.js App Router project
The existing project provides React, React DOM and Next. You don't need Vite or a new Tailwind setup in it. Try this on a branch first and keep your existing layout and metadata as needed.

1. In the Next project run: npm install lucide-react simple-icons@15
2. Use app/ (or src/app/). Create studio/ inside that directory and copy src/LandingPage.jsx, src/seo.mjs, src/hypercurve.css, src/studio.css, and the entire src/components/ directory into it. Do not copy src/main.jsx.
3. Merge the supplied public/ folder into the public/ folder at your project root, including the image, logo, font and license files. Preserve their paths. Check for filename conflicts first.
4. Use next-adapter/page.jsx as the example for your app/page.jsx or import the component into your own page. The interactive components have their own "use client" boundaries. Remove duplicate navigation and footers from the surrounding layout. Set body margin to 0, and check for global resets or dark theme overrides.
5. Run your Next build and preview your own site before deploying. The included compiled version is the standalone Vite build, not a Next build.

## Artwork and motion
The browser title and tab icons are configured in src/seo.mjs. The branded H also ships in public/favicon.ico for older browsers. The hero uses software.webp. The closing booking area uses launch.webp. These decorative WebPs, the three example concepts and the local font are in public/studio/. The tabbed showcase supports arrow keys, Home and End. Motion.jsx handles one-time viewport animations. Native anchor links handle in-page navigation and history; studio and shared styles respect the reduced-motion preference. The app has no animation runtime dependency.

## Before going live
- Confirm the 21-day scoped MVP offer, sample schedule, USD prices and support terms. The sprint appears in Hero, Process, Pricing, WhyUs and FAQ. Update these together if your offer changes.
- Check src/components/config.js for the booking destination and navigation links. Open the calendar as a visitor and confirm event availability, duration and timezone.
- The illustrations show product concepts, not prior client engagements. Replace in Services.jsx with approved work when you have it, including the alternative text and labels.
- No account credentials, tracking pixels or site analytics are included. To measure conversion, compare completed bookings per unique landing-page visitor with the previous page. A booking-link click alone does not mean a completed booking. Pricing links expose data-package for attribution.
- Icon notices and the font license are in public/licenses. The technology logos identify tools, not client endorsements.

## Brand assets and tooltips
Use public/identity/wordmark.svg for the horizontal logo. The standalone social profile and transparent PNGs are in the accompanying brand kit. The six technology definitions live in src/components/Stack.jsx. Hover, focus or tap a name for a definition; Escape, a second tap or clicking elsewhere closes it.

## Search and social previews
The default canonical domain is https://hypercurve.co/. If the final public URL differs (including www), change src/seo.mjs or set SITE_URL to the HTTPS origin before building. The private preview does not change the public site. The Vite build adds the title, description, canonical, organization, site and service schema, social cards, robots.txt and sitemap.xml. Review the 21-day offer in the social image if you change the launch terms.

Next.js: copy src/seo.mjs into the studio directory beside LandingPage.jsx. Use next-adapter/page.jsx to reuse the metadata. If you have no existing sitemap or robots route, copy dist/robots.txt and dist/sitemap.xml into public/ after setting SITE_URL and building. If you already have them, merge the homepage entry and preserve the rest of the existing site. Check for competing icons or metadata in your root layout.
