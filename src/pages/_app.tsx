import "@/styles/globals.css";

import Head from "next/head";
import type { AppProps } from "next/app";
import { Analytics } from "@vercel/analytics/react";

export default function App({ Component, pageProps, router }: AppProps) {
  return (
    <>
      {router.pathname !== "/" && (
        <Head>
          <meta name="robots" content="noindex, follow" />
        </Head>
      )}
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}
