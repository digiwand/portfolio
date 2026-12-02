import { createHash } from 'node:crypto';
import type { NextConfig } from 'next';

import { themeInitScript } from './src/styles/theme/theme-init-script';

const isDev = process.env.NODE_ENV === 'development';

// The theme init script in _document is the only inline script; allow it by hash instead of 'unsafe-inline'.
const themeInitScriptHash = `'sha256-${createHash('sha256').update(themeInitScript).digest('base64')}'`;

const contentSecurityPolicy = [
  "default-src 'self'",
  // reCAPTCHA v2: https://developers.google.com/recaptcha/docs/faq#im-using-content-security-policy-csp-on-my-website.-how-can-i-configure-it-to-work-with-recaptcha
  `script-src 'self' ${themeInitScriptHash} https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/${
    isDev ? " 'unsafe-eval'" : ''}`,
  // React and Tailwind/motion emit inline style attributes, and _document/Tabs render <style> tags.
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://api.emailjs.com",
  'frame-src https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
