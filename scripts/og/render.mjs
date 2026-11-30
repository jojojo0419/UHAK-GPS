// Renders scripts/og/og-default.html → public/og/og-default.png (1200×630) with headless Chrome.
// Usage: node scripts/og/render.mjs   (set CHROME=/path/to/chrome if it isn't in the default macOS spot)
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, 'og-default.html');
const output = resolve(here, '../../public/og/og-default.png');
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

mkdirSync(dirname(output), { recursive: true });
execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1200,630',
  '--virtual-time-budget=5000', // let Google Fonts and the photo load
  `--screenshot=${output}`,
  pathToFileURL(source).href,
], { stdio: 'inherit' });

console.log(`Wrote ${output}`);
