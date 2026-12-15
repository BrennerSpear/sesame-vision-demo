import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="application-name" content="Vision Assistant" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Vision Assistant" />
        <meta
          name="description"
          content="Real-time vision assistant that captions what your camera sees"
        />
        <meta property="og:title" content="Vision Assistant" />
        <meta property="og:description" content="Real-time vision assistant that captions what your camera sees" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://sesame-vision-demo.brennerspear.com/og.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Vision Assistant" />
        <meta name="twitter:description" content="Real-time vision assistant that captions what your camera sees" />
        <meta name="twitter:image" content="https://sesame-vision-demo.brennerspear.com/og.png" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#4f46e5" />

        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
