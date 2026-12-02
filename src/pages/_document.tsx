import {
  Head, Html, Main, NextScript,
} from 'next/document';

import { DEFAULT_THEME } from 'styles/theme/colors';
import { generateThemeCss } from 'styles/theme/css-vars';
import { themeInitScript } from 'styles/theme/theme-init-script';

export default function Document() {
  return (
    <Html lang="en" data-theme={DEFAULT_THEME}>
      <Head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <style id="theme-tokens" dangerouslySetInnerHTML={{ __html: generateThemeCss() }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
