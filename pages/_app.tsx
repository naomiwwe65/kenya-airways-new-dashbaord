import type { AppProps } from 'next/app';
import '../styles/globals.css';
// Next.js requires global CSS to be imported from _app only.
// Note: Do NOT import any CSS from @mui/x-data-grid. v8 uses emotion styling and
// importing CSS from node_modules causes Next.js build errors.

// For older MUI X versions that shipped CSS, you would import it here globally.
// For v8+ (your case), this is NOT required and must be avoided to prevent Next.js errors.
// Example (do not enable for v8):
// import '@mui/x-data-grid/styles.css';

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}