import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="description" content="Bon Vie Home Builders — Custom homes built on your land in Hattiesburg, MS and across the Pine Belt. VA and FHA approved. Build in as little as six weeks." />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
