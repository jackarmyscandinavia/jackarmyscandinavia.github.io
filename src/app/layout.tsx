import type { Metadata, Viewport } from 'next';
import { Oswald, Source_Sans_3 } from 'next/font/google';
import cn from 'classnames';

import Analytics from '@/components/Analytics';
import Footer from '@/components/Footer';
import SiteHeader from '@/components/SiteHeader';
import { siteMetadata } from '@/lib/metadata';

import '@/styles/global.scss';
import style from './layout.module.scss';

// Oswald is condensed and hard to read at body sizes: use it for headings,
// navigation and buttons only, and a plainer font for running text.
const headingFont = Oswald({ subsets: ['latin'], variable: '--font-heading' });
const bodyFont = Source_Sans_3({ subsets: ['latin'] });

export const metadata: Metadata = siteMetadata;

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
