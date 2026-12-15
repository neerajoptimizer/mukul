import './globals.css';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mukulinfra.com'),
  alternates: { canonical: '/' },
  title: 'Mukul Infra & Developers | Trusted Property Partner – Dholera SIR, Land & Plotting',
  description: 'Mukul Infra & Developers – led by Mukul Anand, 29+ years in real estate. Land, plotting, investment advisory and Dholera SIR smart city opportunities. Smart Investment, Secure Future.',
  openGraph: { title: 'Mukul Infra & Developers – Trusted Property Partner', description: 'Smart Investment, Secure Future. Land, plotting & Dholera SIR guidance by Mukul Anand.', images: ['/logo.jpg'], type: 'website' },
  icons: { icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230a1a35'/%3E%3Cpath d='M10 48V20l22 18 22-18v28h-10V36L32 52 20 36v12z' fill='%23d4af37'/%3E%3C/svg%3E" },
};
export const viewport = { themeColor: '#0a1a35', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
