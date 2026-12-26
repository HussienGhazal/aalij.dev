import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const nginxDir = path.join(root, 'build-nginx');

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const manifestPath = path.join(distDir, '.vite', 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

// Locate exact hashed primary hero WOFF2 per locale and main CSS href
const assetsDir = path.join(distDir, 'assets');
const assetFiles = fs.readdirSync(assetsDir);

const enHeroFont = assetFiles.find((f) => /plus-jakarta-sans-latin-700-normal.*\.woff2$/.test(f));
const arHeroFont = assetFiles.find((f) => /ibm-plex-sans-arabic-arabic-700-normal.*\.woff2$/.test(f));
const cssFile = manifest['index.html']?.css?.[0] || `assets/${assetFiles.find((f) => f.endsWith('.css'))}`;

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

function buildSeoHead(locale) {
  const isAr = locale === 'ar';
  const title = isAr
    ? 'حسين غزال — مطوّر برمجيات | Aalij.dev'
    : 'Hussien Ghazal — Software Developer | Aalij.dev';
  const desc = isAr
    ? 'الموقع الشخصي لحسين غزال (Aalij.dev) — مطوّر برمجيات أبني تطبيقات Flutter التي تعمل دون اتصال، وخوادم Go وLaravel، وواجهات React، وبيئات Docker.'
    : 'Portfolio of Hussien Ghazal (Aalij.dev) — Software Developer building offline-first Flutter apps, Go and Laravel backends, React dashboards, and Docker workflows.';
  const canonical = isAr ? 'https://aalij.dev/ar/' : 'https://aalij.dev/';
  const ogImg = isAr ? 'https://aalij.dev/og-image-ar.png' : 'https://aalij.dev/og-image-en.png';
  const ogLocale = isAr ? 'ar_SY' : 'en_US';
  const ogAlt = isAr ? 'en_US' : 'ar_SY';
  const preloadHref = isAr
    ? arHeroFont ? `/assets/${arHeroFont}` : ''
    : enHeroFont ? `/assets/${enHeroFont}` : '';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: 'Hussien Ghazal',
        alternateName: 'حسين غزال',
        jobTitle: 'Software Developer',
        url: 'https://aalij.dev/',
        email: 'mailto:info@aalij.dev',
        sameAs: [
          'https://www.linkedin.com/in/hussien-ghazal/',
          'https://github.com/HussienGhazal'
        ],
        knowsAbout: ['Flutter', 'Dart', 'Go', 'Laravel', 'React', 'TypeScript', 'Docker', 'CI/CD']
      },
      {
        '@type': 'ProfilePage',
        url: canonical,
        inLanguage: isAr ? 'ar' : 'en',
        name: title,
        mainEntity: { '@type': 'Person', name: 'Hussien Ghazal' }
      }
    ]
  };

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    `<meta name="author" content="Hussien Ghazal | Aalij.dev" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<link rel="alternate" hreflang="en" href="https://aalij.dev/" />`,
    `<link rel="alternate" hreflang="ar" href="https://aalij.dev/ar/" />`,
    `<link rel="alternate" hreflang="x-default" href="https://aalij.dev/" />`,
    preloadHref
      ? `<link rel="preload" as="font" type="font/woff2" href="${preloadHref}" crossorigin />`
      : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Aalij.dev" />`,
    `<meta property="og:locale" content="${ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${ogAlt}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:image" content="${ogImg}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${ogImg}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  ]
    .filter(Boolean)
    .join('\n    ');
}

function renderLocalePage(locale) {
  const isAr = locale === 'ar';
  const appHtml = render(locale);
  return template
    .replace('<html lang="en" dir="ltr" class="scroll-smooth">', `<html lang="${isAr ? 'ar' : 'en'}" dir="${isAr ? 'rtl' : 'ltr'}" class="scroll-smooth">`)
    .replace('<!--SEO_HEAD-->', buildSeoHead(locale))
    .replace('<!--APP_HTML-->', appHtml);
}

// 1. Write prerendered EN (/) and AR (/ar/)
const enHtml = renderLocalePage('en');
const arHtml = renderLocalePage('ar');
fs.writeFileSync(path.join(distDir, 'index.html'), enHtml, 'utf8');
fs.mkdirSync(path.join(distDir, 'ar'), { recursive: true });
fs.writeFileSync(path.join(distDir, 'ar', 'index.html'), arHtml, 'utf8');

// 2. Extract exact inline dark-mode script (excluding JSON-LD / src=)
function extractInlineThemeScript(html) {
  const match = html.match(/<script>([\s\S]*?)<\/script>/);
  if (!match) throw new Error('Missing inline dark-mode script');
  return match[1];
}

const themeScriptBody = extractInlineThemeScript(enHtml);
const scriptHash = crypto.createHash('sha256').update(themeScriptBody, 'utf8').digest('base64');

// 3. Write ZERO-JS bilingual dist/404.html (never loads React hydration bundle!)
const notFoundHtml = `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light dark" />
    <meta name="robots" content="noindex, nofollow" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>404 — Page Not Found | Aalij.dev</title>
    <script>${themeScriptBody}</script>
    <link rel="stylesheet" href="/${cssFile}" />
  </head>
  <body class="bg-canvas text-ink antialiased min-h-[100dvh] flex items-center justify-center p-6">
    <main class="max-w-lg w-full editorial-card rounded-2xl p-8 text-center space-y-5 shadow-editorial">
      <div class="font-mono-code text-sm font-semibold text-cure">404</div>
      <div class="space-y-2">
        <h1 class="text-2xl font-bold text-ink">Page not found</h1>
        <p class="text-sm text-ink-secondary">The page you requested does not exist or has moved.</p>
      </div>
      <div dir="rtl" class="pt-4 border-t border-line space-y-1">
        <p class="text-lg font-bold text-ink">الصفحة غير موجودة</p>
        <p class="text-xs text-ink-secondary">الرابط الذي فتحته غير متاح أو تم نقله.</p>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a href="/" class="px-5 py-2.5 rounded-xl bg-cure text-cure-ink text-sm font-semibold hover:opacity-90">English Home</a>
        <a href="/ar/" dir="rtl" class="px-5 py-2.5 rounded-xl bg-canvas border border-line-strong text-ink text-sm font-semibold hover:bg-elevated">الرئيسية بالعربية</a>
      </div>
    </main>
  </body>
</html>
`;
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

// Verify identical inline script hash across all 3 HTML files
for (const [label, html] of [['en', enHtml], ['ar', arHtml], ['404', notFoundHtml]]) {
  const h = crypto.createHash('sha256').update(extractInlineThemeScript(html), 'utf8').digest('base64');
  if (h !== scriptHash) throw new Error(`CSP script hash mismatch in ${label}`);
}

// 4. Write build-nginx/security-headers.conf (OUTSIDE dist/)
fs.mkdirSync(nginxDir, { recursive: true });
const csp = [
  "default-src 'none'",
  `script-src 'self' 'sha256-${scriptHash}'`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests'
].join('; ');

const headersConf = `add_header Content-Security-Policy "${csp};" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
add_header Cross-Origin-Opener-Policy "same-origin" always;
`;
fs.writeFileSync(path.join(nginxDir, 'security-headers.conf'), headersConf, 'utf8');

// 5. Clean up .vite manifest and dist-ssr before gzip
fs.rmSync(path.join(distDir, '.vite'), { recursive: true, force: true });
fs.rmSync(ssrDir, { recursive: true, force: true });

// 6. Generate fresh .gz files AFTER prerender (so gzip_static never serves empty HTML)
function walkAndGzip(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkAndGzip(fp);
    } else if (/\.(html|js|css|svg|xml|txt|json)$/.test(entry.name)) {
      const buf = fs.readFileSync(fp);
      if (buf.length >= 256) {
        fs.writeFileSync(`${fp}.gz`, zlib.gzipSync(buf, { level: 9 }));
      }
    }
  }
}
walkAndGzip(distDir);

console.log(`Prerender complete! EN font: ${enHeroFont}, AR font: ${arHeroFont}`);
console.log(`CSP script hash: sha256-${scriptHash}`);
