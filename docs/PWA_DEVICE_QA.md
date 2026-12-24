# PWA device acceptance checklist

Run this against an HTTPS Preview deployment built from the integrated static-export + PWA branch. Do not use the current production domain until the customer approves the migration.

## Android — Chrome

- [ ] Open the Preview URL in Chrome and confirm the install prompt appears at an appropriate time.
- [ ] Install the app and confirm the Crown icon and app name are correct.
- [ ] Launch from the home screen and confirm standalone display (no browser address bar).
- [ ] Browse the home page and at least two product pages while online.
- [ ] Reload the app and confirm it remains usable.
- [ ] Add one product to the enquiry bag, reload once while online, then switch to airplane mode and confirm the previously visited public pages load from cache and the enquiry bag still contains the selected item (localStorage is device/browser-local, not server-synced).
- [ ] Visit an unvisited product page offline and confirm the offline fallback is shown rather than a broken or blank screen.
- [ ] Restore connectivity and confirm WhatsApp enquiry links open correctly.
- [ ] Deploy a new Preview build with a changed service-worker cache version; confirm the update prompt and that old cache versions are removed.

## iOS — Safari

- [ ] Open the HTTPS Preview URL in Safari.
- [ ] Use Share → Add to Home Screen.
- [ ] Confirm the 180px Apple touch icon, app name and standalone launch.
- [ ] Repeat the online/offline navigation checks above.
- [ ] Confirm the app returns to the latest version after a service-worker update/relaunch.

## Privacy and cache inspection

Use browser developer tools where available:

- [ ] Cache Storage contains only public home/product pages, static assets and the offline fallback.
- [ ] No admin, API, orders, auth, account or checkout response is cached.
- [ ] Responses marked private, no-store or no-cache are not cached.
- [ ] The service worker script itself is revalidated (Cache-Control: no-cache).
- [ ] Old crown-pwa cache versions are removed after activation of a new version.

## Known limitations — do not sign off as complete

- Enquiry-bag state persists in browser localStorage on that device; it is not synced across devices or to a server. Verify restoration offline on each supported browser.
- WhatsApp handoff requires connectivity.
- The app does not create or confirm orders.
- A service-worker update can only be validated after deploying a new Preview build.

Record device model, OS/browser version, test date, build commit and any failed step before approving production rollout.
