import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), 'utf8');
const exists = (path) => existsSync(join(root, path));

test('storefront is configured for static export without a Next server runtime', () => {
  const config = read('apps/storefront/next.config.ts');
  assert.match(config, /output:\s*'export'/);
  assert.match(config, /unoptimized:\s*true/);
  assert.doesNotMatch(config, /async headers\s*\(/);
});

test('server-only and dynamic customer routes are not shipped in the public storefront', () => {
  const removedRoutes = [
    'apps/storefront/src/app/api/analytics/route.ts',
    'apps/storefront/src/app/api/orders/route.ts',
    'apps/storefront/src/app/orders/[orderNumber]/page.tsx',
    'apps/storefront/src/app/admin/layout.tsx',
    'apps/storefront/src/app/admin/page.tsx',
    'apps/storefront/src/app/admin/orders/page.tsx',
    'apps/storefront/src/app/admin/analytics/page.tsx',
    'apps/storefront/src/app/design-system/page.tsx',
  ];
  for (const route of removedRoutes) assert.equal(exists(route), false, route);
});

test('unverified commerce rules and synthetic stock data are not reintroduced', () => {
  const domain = read('packages/commerce-domain/src/index.ts');
  const pincodeChecker = read('apps/storefront/src/components/pincode-checker.tsx');
  const productPage = read('apps/storefront/src/app/products/[slug]/page.tsx');

  assert.doesNotMatch(domain, /FREE_SHIPPING_THRESHOLD|COUPON_REGISTRY|compareAtPriceInPaise|availability: 'in_stock'/);
  assert.doesNotMatch(productPage, /InStock/);
  assert.match(pincodeChecker, /We do not simulate courier coverage/);
});

test('PWA install assets are present and correctly referenced', () => {
  const manifest = read('apps/storefront/src/app/manifest.ts');
  const prompt = read('apps/storefront/src/components/pwa-install-prompt.tsx');
  assert.ok(manifest.includes('/crown-pwa-icon-192.png'));
  assert.ok(manifest.includes('/crown-pwa-icon-512.png'));
  assert.ok(exists('apps/storefront/public/crown-pwa-icon-180.png'));
  assert.ok(exists('apps/storefront/public/crown-pwa-icon-192.png'));
  assert.ok(exists('apps/storefront/public/crown-pwa-icon-512.png'));
  assert.match(prompt, /beforeinstallprompt/);
  assert.match(prompt, /appinstalled/);
  assert.match(prompt, /Not now/);
  assert.match(prompt, /Later/);
});

test('service worker never intercepts private, mutating or cross-origin requests', () => {
  const worker = read('apps/storefront/public/sw.js');
  assert.ok(worker.includes("request.method !== 'GET'"));
  assert.ok(worker.includes('url.origin !== self.location.origin'));
  assert.ok(worker.includes("['/admin', '/api', '/orders'"));
  assert.ok(worker.includes("request.mode === 'navigate'"));
});

test('featured motion stage and menu board do not resurrect retired offers or unsupported claims', () => {
  const stage = read('apps/storefront/src/components/royal-motion-stage.tsx');
  const menu = read('apps/storefront/src/components/royal-menu-board.tsx');
  const home = read('apps/storefront/src/app/page.tsx');

  assert.match(stage, /SIGNATURE_FRAGRANCES/);
  assert.doesNotMatch(stage, /Saudi Combo|Arabic Combo|Crown Mini|Sacred Trio|Auspicious Gift|Alcohol-free devotional|Buy any 3/);
  assert.doesNotMatch(menu, /Original Fragrance For Every Moment|Quality Checked|Premium Quality|Best Price|Trusted Brand|Authentic Menu Card|Pure Oils|Fancy bottle ₹50|100% Faithful Digital Twin|Order Combo Set/);
  assert.doesNotMatch(menu, /comboOffer|comboSelection|#combosection|client-authentic-menu-poster|crown-menu-poster/);
  assert.doesNotMatch(home, /I would like to order/);
  assert.ok(!home.includes('<span>Order</span>'));
  assert.ok(!home.includes('#combosection'));
  assert.equal((home.match(/id="combostudio"/g) ?? []).length, 1);
});

test('the public AEO endpoint is a build-time GET route only', () => {
  const route = read('apps/storefront/src/app/api/aeo/route.ts');
  assert.match(route, /dynamic\s*=\s*'force-static'/);
  assert.match(route, /export function GET\s*\(/);
  assert.doesNotMatch(route, /export async function (POST|PUT|PATCH|DELETE)/);
});

test('retired menu and combo artwork is not shipped as public storefront media', () => {
  for (const asset of [
    'apps/storefront/public/brand/arabic-combo-786.jpg',
    'apps/storefront/public/brand/crown-mini-399.jpg',
    'apps/storefront/public/brand/islamic-attar-trio-550.jpg',
    'apps/storefront/public/brand/client-authentic-menu-poster.jpg',
    'apps/storefront/public/brand/crown-menu-poster.jpg',
  ]) {
    assert.equal(exists(asset), false, asset);
  }
});

test('Cloudflare Pages response headers are present', () => {
  const headers = read('apps/storefront/public/_headers');
  for (const header of [
    'X-Frame-Options: SAMEORIGIN',
    'X-Content-Type-Options: nosniff',
    'Referrer-Policy: strict-origin-when-cross-origin',
    'Permissions-Policy:',
    'Cache-Control: public, max-age=31536000, immutable',
    'Content-Type: application/json; charset=utf-8',
  ]) assert.ok(headers.includes(header), header);
});

test('Vercel transition config preserves security and content-type headers', () => {
  const config = JSON.parse(read('vercel.json'));
  const global = config.headers.find((entry) => entry.source === '/(.*)');
  assert.ok(global, 'global security header rule');
  for (const key of ['X-Frame-Options', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy']) {
    assert.ok(global.headers.some((header) => header.key === key), key);
  }
  assert.ok(config.headers.some((entry) => entry.source === '/api/aeo' && entry.headers.some((header) => header.key === 'Content-Type' && header.value.startsWith('application/json'))));
});

test('robots and footer do not advertise removed order endpoints', () => {
  const robots = read('apps/storefront/src/app/robots.ts');
  const footer = read('apps/storefront/src/components/footer.tsx');
  assert.match(robots, /\/admin\//);
  assert.doesNotMatch(robots, /api\/orders|api\/analytics/);
  assert.doesNotMatch(footer, /\/orders\//);
});
