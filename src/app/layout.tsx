import type { Metadata, Viewport } from 'next';
import { Montserrat, Poppins } from 'next/font/google';
import { Toaster } from '@hummingbirdui/react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Reveal } from '@/components/layout/Reveal';
import { StoreProvider } from '@/lib/cart';
import { site } from '@/lib/data';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

// the logo wordmark only
const montserrat = Montserrat({ subsets: ['latin'], weight: '700', variable: '--font-montserrat', display: 'swap' });

export const metadata: Metadata = {
  title: { default: site.title, template: `%s – ${site.name}` },
  description: site.description,
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        {/* lets CSS hide not-yet-revealed sections only when JS is running */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      {/* suppressHydrationWarning: browser extensions (Grammarly, ColorZilla, ...) add attributes to <body> */}
      <body className="font-sans" suppressHydrationWarning>
        <StoreProvider>
          <a
            href="#main"
            className="sr-only z-50 bg-primary px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Toaster position="bottom-right" />
          <Reveal />
        </StoreProvider>
      </body>
    </html>
  );
}
