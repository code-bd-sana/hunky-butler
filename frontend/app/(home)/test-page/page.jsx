import Footer from "@/components/homepage/Footer";

const SITE_URL = "https://www.hunkybutlerservice.co.uk";
const TITLE = "Test Page | Hunky Butler Service";
const DESCRIPTION = "Internal test page for checking website changes.";

// Internal test page. Hidden from search engines, and deliberately left out of
// the menus and app/sitemap.js. It is not blocked in app/robots.js, because
// Google has to be able to read the page to see the noindex instruction.
export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SITE_URL + "/test-page" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL + "/test-page",
    siteName: "Hunky Butler Service",
    type: "website",
    images: [{ url: SITE_URL + "/logo.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [SITE_URL + "/logo.png"],
  },
  robots: { index: false, follow: false },
};

export default function TestPage() {
  return (
    <div className='bg-white text-gray-900'>
      <div className='bg-linear-to-r from-[#d70a65] to-[#bf0055] text-white pt-44 pb-24 px-5 rounded-b-[60px] text-center'>
        <h1 className='text-4xl md:text-5xl font-extrabold'>
          It&apos;s working!
        </h1>
      </div>

      {/* The footer's pink banner sits 340px above the footer on phones, where
          the footer has no top margin of its own. This padding keeps it clear
          of the text. From md up, the footer's own margin does that job. */}
      <div className='max-w-3xl mx-auto px-5 pt-16 pb-[400px] md:pb-0 text-center'>
        <p className='text-lg leading-relaxed'>
          This is a test page for checking website changes.
        </p>
      </div>

      <Footer />
    </div>
  );
}
