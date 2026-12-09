import {
  Head, Html, Main, NextScript,
} from 'next/document';

import { DEFAULT_THEME } from 'styles/theme/colors';
import { generateThemeCss } from 'styles/theme/css-vars';

export default function Document() {
  return (
    <Html lang="en" data-theme={DEFAULT_THEME}>
      <Head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- must run before paint */}
        <script src="/theme-init.js" />
        <style id="theme-tokens" dangerouslySetInnerHTML={{ __html: generateThemeCss() }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
