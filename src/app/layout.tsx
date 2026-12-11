import type { Metadata, Viewport } from 'next';
import { Oswald, Source_Sans_3 } from 'next/font/google';
import cn from 'classnames';

import Analytics from '@/components/Analytics';
import Footer from '@/components/Footer';
import SiteHeader from '@/components/SiteHeader';
import { clubDetails } from '@/lib/clubDetails';
import { defaultShareImage, siteTitle, titleTemplate } from '@/lib/metadata';

import '@/styles/global.scss';
import style from './layout.module.scss';

// Oswald is condensed and hard to read at body sizes: use it for headings,
// navigation and buttons only, and a plainer font for running text.
const headingFont = Oswald({ subsets: ['latin'], variable: '--font-heading' });
const bodyFont = Source_Sans_3({ subsets: ['latin'] });

export const metadata: Metadata = {
  // Turns relative URLs, such as sharing images, into full addresses on the live site.
  metadataBase: new URL('https://swanseacity.no'),
  title: { default: siteTitle, template: titleTemplate },
  description: clubDetails.description,
  openGraph: {
    title: siteTitle,
    description: clubDetails.description,
    images: defaultShareImage,
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/favicon/favicon.ico',
    apple: { url: '/favicon/apple-touch-icon.png', sizes: '180x180' },
  },
  manifest: '/favicon/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#000000',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="nb">
      <body className={cn(bodyFont.className, headingFont.variable)}>
        <div className={style.layout}>
          <a className={style.skipLink} href="#main">
            Hopp til innhold
          </a>
          <SiteHeader headerClassName={style.header} navClassName={style.nav} />
          <main id="main" tabIndex={-1} className={style.main}>
            {children}
          </main>
          <Footer className={style.footer} />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
