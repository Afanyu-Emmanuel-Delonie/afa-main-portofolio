import '../index.css';

export const metadata = {
  metadataBase: new URL('https://afanyu.netlify.app'),
  title: 'Afanyu Emmanuel – Product-Minded Software Engineer & UI/UX Designer, Kigali',
  description: 'Afanyu Emmanuel is a product-minded software engineer and UI/UX designer in Kigali, Rwanda, building scalable web and mobile apps that solve real business problems.',
  keywords: ['Afanyu Emmanuel', 'software engineer Kigali', 'UI/UX designer Rwanda', 'web and mobile apps'],
  authors: [{ name: 'Afanyu Emmanuel' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    title: 'Afanyu Emmanuel – Product-Minded Software Engineer & UI/UX Designer, Kigali',
    description: 'Product-minded software engineer and UI/UX designer in Kigali, Rwanda, building scalable web and mobile apps that solve real business problems.',
    url: '/',
    siteName: 'Afanyu Emmanuel',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', creator: '@afanyu_dev', images: ['/og-image.png'] },
  icons: { icon: '/favicon.png', apple: '/favicon.png' },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://afanyu.netlify.app/#person',
  name: 'Afanyu Emmanuel',
  jobTitle: 'Software Engineer & UI/UX Designer',
  url: 'https://afanyu.netlify.app',
  image: 'https://afanyu.netlify.app/og-image.png',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kigali',
    addressCountry: 'RW',
  },
  sameAs: [
    'https://github.com/Afanyu-Emmanuel-Delonie',
    'https://www.linkedin.com/in/afanyu-emmanuel/',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
