import Script from "next/script";

/**
 * Google Analytics 4 + Google Tag Manager, env-gated. Set the IDs in Vercel
 * (Project → Settings → Environment Variables) and redeploy; nothing renders
 * until they're present:
 *   NEXT_PUBLIC_GA_ID   = G-XXXXXXXXXX   (GA4 Measurement ID)
 *   NEXT_PUBLIC_GTM_ID  = GTM-XXXXXXX    (optional, Tag Manager container)
 *
 * LOADED ON FIRST INTERACTION (Lighthouse pass, 2026-12-16). gtag.js is 188 KB
 * and ran ~360 ms of long tasks during page load; next/script also preloaded
 * it at high priority, so it competed with the fonts for the hero headline
 * and pushed simulated LCP to 3.7 s. Now only a tiny inline stub runs at load:
 * it defines dataLayer/gtag so page_view and any track() calls queue up, and
 * the real library is fetched on the visitor's first scroll, tap, key or mouse
 * move (every real visitor does one of those). The queue replays when it
 * arrives, so no event is lost. Vercel Analytics still counts every visit.
 *
 * NOT ON SAFARI (Matt, 2026-12-16). Safari's privacy protection blocks
 * googletagmanager.com and then shows "If this page is not displaying as
 * expected, reduce advanced privacy protections" over our page. Safari
 * (iPhone, iPad, Mac; not Chrome/Firefox/Edge on iOS) never fetches GA, so no
 * banner. Vercel Analytics, first-party, still counts those visits.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

function loaderScript(): string {
  const srcs: string[] = [];
  if (GA_ID) srcs.push(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
  if (GTM_ID) srcs.push(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  return [
    "window.dataLayer=window.dataLayer||[];",
    "function gtag(){dataLayer.push(arguments);}window.gtag=gtag;",
    GA_ID ? `gtag('js',new Date());gtag('config','${GA_ID}');` : "",
    GTM_ID ? "dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});" : "",
    // Safari: stop here (the stub above keeps track() calls harmless).
    `(function(){var ua=navigator.userAgent;if(/Safari/.test(ua)&&!/Chrome|Chromium|CriOS|FxiOS|EdgiOS|EdgA|OPiOS|Android/.test(ua))return;var done=false,ev=['scroll','pointerdown','keydown','touchstart','mousemove'];`,
    `function go(){if(done)return;done=true;ev.forEach(function(e){removeEventListener(e,go,true)});`,
    `${JSON.stringify(srcs)}.forEach(function(u){var s=document.createElement('script');s.async=true;s.src=u;document.head.appendChild(s);});}`,
    `ev.forEach(function(e){addEventListener(e,go,{capture:true,passive:true})});})();`,
  ].join("");
}

export default function GoogleTags() {
  if (!GA_ID && !GTM_ID) return null;
  return (
    <Script id="analytics-on-interaction" strategy="afterInteractive">
      {loaderScript()}
    </Script>
  );
}
