import Script from 'next/script';
import { AppProps } from 'next/app';
import cn from 'classnames';

import ga from 'data/ga.json';
import 'src/styles/main.scss';

import { Oswald, Source_Sans_3 } from 'next/font/google';

// Oswald is condensed and hard to read at body sizes: use it for headings,
// navigation and buttons only, and a plainer font for running text.
const headingFont = Oswald({ subsets: ['latin'], variable: '--font-heading' });
const bodyFont = Source_Sans_3({ subsets: ['latin'] });

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className={cn('fontwrapper', bodyFont.className, headingFont.variable)}>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga.GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', '${ga.GA_MEASUREMENT_ID}');
        `}
      </Script>
      <Component {...pageProps} />
    </div>
  );
}
