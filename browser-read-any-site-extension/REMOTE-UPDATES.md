# Browser Read remote visual updates

The Browser Read Any Site client fetches site-specific CSS from the authenticated
`/api/extension-site-styles` endpoint. The endpoint returns only styles explicitly
allowlisted for the requesting extension ID and host.

For Formação Social Media, edit `lib/remote-site-styles.js` and increment the
style `revision`. The installed extension fetches the stylesheet at page load,
rechecks it every five minutes while the tab is visible, and refreshes it when
the tab becomes visible again. A five-minute service-worker cache reduces
duplicate requests and preserves the last valid stylesheet during temporary
network failures.

This remote channel is deliberately limited to CSS. It does not download or
execute remote JavaScript. Changes to extension logic, permissions, manifest
capabilities, or new browser APIs still require a reviewed extension package
update. The current ZIP-only distribution has no signing key or update URL for
a native Chromium CRX auto-update channel.
