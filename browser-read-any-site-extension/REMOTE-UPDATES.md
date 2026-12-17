# Browser Read remote visual updates

The Browser Read Any Site client fetches site-specific CSS from the authenticated
`/api/extension-site-styles` endpoint. The endpoint returns only styles explicitly
allowlisted for the requesting extension ID and host.

For Formação Social Media, edit `lib/remote-site-styles.js` and increment the
style `revision`. The installed extension fetches the stylesheet at page load,
forces a server check on browser/profile startup, at page load, every 30 seconds
while the dedicated course tab is visible, and on visibility or restored page events.
Concurrent requests share a lookup; the last valid stylesheet is kept as a fallback
during temporary network failures. Updates require network connectivity and are not
instantaneous server push. No extension restart is required for style changes.

This remote channel is deliberately limited to CSS. It does not download or
execute remote JavaScript. Changes to extension logic, permissions, manifest
capabilities, or new browser APIs still require a reviewed extension package
update. The current ZIP-only distribution has no signing key or update URL for
a native Chromium CRX auto-update channel.
