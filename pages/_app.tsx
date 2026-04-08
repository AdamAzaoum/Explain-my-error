import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Explain My Code Error - Instant Error Analysis & Fixes</title>
        <meta name="description" content="Paste your error message and get instant explanations, causes, and fixes. A developer tool to understand and resolve programming errors quickly." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="keywords" content="error explanation, debugging, code errors, programming help, AI developer tools" />
        <meta property="og:title" content="Explain My Code Error" />
        <meta property="og:description" content="Instantly understand and fix programming errors with AI-powered explanations" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Explain My Code Error" />
        <meta name="twitter:description" content="Instantly understand and fix programming errors with AI-powered explanations" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
