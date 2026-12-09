import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';

// No inline scripts: the theme init script is public/theme-init.js, and the webpack build loads all JS from files.
const scriptSrc = [
  "'self'",
  // reCAPTCHA v2: https://developers.google.com/recaptcha/docs/faq#im-using-content-security-policy-csp-on-my-website.-how-can-i-configure-it-to-work-with-recaptcha
  'https://www.google.com/recaptcha/',
  'https://www.gstatic.com/recaptcha/',
  // React uses eval for dev-only debugging; not needed in production.
  ...(isDev ? ["'unsafe-eval'"] : []),
].join(' ');

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src ${scriptSrc}`,
  // 'unsafe-inline' kept: React/motion style attributes and the <style> tags in _document and Tabs need it.
  // Tradeoff: injected CSS can't run script, so the risk is low; script-src stays strict.
  // TODO: drop it by hashing the <style> tags and moving style attributes to classes or CSS variables.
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
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
  // Skipped in dev: next dev serves _clientMiddlewareManifest.js as application/json, which nosniff refuses.
  ...(isDev ? [] : [{ key: 'X-Content-Type-Options', value: 'nosniff' }]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
