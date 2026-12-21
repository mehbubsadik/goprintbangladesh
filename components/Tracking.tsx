import Script from "next/script";

// Set these at build time (GitHub Actions secrets or repo variables).
// Public IDs only. Nothing secret is read here.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export default function Tracking() {
  return (
    <>
      <Script id="gp-track" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
        window.gpTrack = function(ev){
          try { if (window.gtag && ${JSON.stringify(Boolean(GA_ID))}) window.gtag('event', ev === 'Lead' ? 'generate_lead' : 'contact'); } catch(e){}
          try { if (window.fbq) window.fbq('track', ev); } catch(e){}
        };
        document.addEventListener('click', function(e){
          var a = e.target.closest && e.target.closest('[data-track]');
          if (a) window.gpTrack('Contact');
        });
      `}</Script>

      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">{`
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}</Script>
        </>
      )}

      {PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${PIXEL_ID}');
          fbq('track', 'PageView');
        `}</Script>
      )}
    </>
  );
}
