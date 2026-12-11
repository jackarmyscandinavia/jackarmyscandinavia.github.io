import Script from 'next/script';

// Set in .env.production, so local development does not send visits to Google Analytics.
const gaId = process.env.NEXT_PUBLIC_GA_ID;

/** Google Analytics (gtag.js). Renders nothing when no measurement ID is set. */
export default function Analytics() {
  if (!gaId) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}
