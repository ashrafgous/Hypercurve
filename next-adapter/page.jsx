// Next.js App Router sample. See the integration notes in README.md.
import LandingPage from './studio/LandingPage';
import { title, description, url, openGraph, twitter, icons, schemaText } from './studio/seo.mjs';

export const metadata = {
  title: { absolute: title },
  description, alternates: { canonical: url }, openGraph, twitter, icons,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaText }} />
      <LandingPage />
    </>
  );
}
