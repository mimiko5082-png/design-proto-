// The scheduled notifications show today's verse, so the Functions bundle needs the verse catalogue.
// Functions deploy only firebase/functions, so it keeps a copy; tests/fcm-delivery.test.mjs checks it matches.
import { copyFileSync } from 'node:fs';
copyFileSync(new URL('../haiku-catalog.js', import.meta.url), new URL('../firebase/functions/haiku-catalog.mjs', import.meta.url));
console.log('Copied haiku-catalog.js to firebase/functions/haiku-catalog.mjs');
