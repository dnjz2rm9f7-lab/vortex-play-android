import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.vortexplay.app',
  appName: 'Vortex Play',
  // Bundle the site locally in www/ — no server.url to the live site.
  // The app works from the bundled files (songs still stream from
  // YouTube / Apple previews, so an internet connection is still
  // needed to actually play music).
  webDir: 'www',
  backgroundColor: '#0b1026',
  android: {
    allowMixedContent: false,
  },
};

export default config;
