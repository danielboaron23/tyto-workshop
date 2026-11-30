import type { CapacitorConfig } from "@capacitor/cli";

// The native iOS app wraps the web app in a WKWebView.
// - Bundled (`npm run ios`): ships the static export in `out/`, runs with no dev server.
// - Live (`npm run ios:live`): loads the dev server on port 3005, so code changes show up
//   in the native app as you save. The simulator reaches the Mac's localhost directly.
const live = process.env.TYTO_LIVE === "1";

const config: CapacitorConfig = {
  appId: "com.tyto.workshop",
  appName: "Tyto",
  webDir: "out",
  backgroundColor: "#ffffff",
  ...(live && {
    server: { url: "http://localhost:3005", cleartext: true },
  }),
  ios: {
    // The web app pads for the notch and home indicator itself (env(safe-area-inset-*)).
    contentInset: "never",
    // No Safari-style link previews on long press: it should feel like an app.
    allowsLinkPreview: false,
  },
};

export default config;
