#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function printHelp() {
  console.log(`PaperCard — Cross-Platform PNG Renderer (Zero Dependencies)

Usage:
  node scripts/render_cards.mjs --post <post-dir> [--count <N> | --cards 1,3,5] [options]

Options:
  --post <dir>       Post directory containing render_cards.html (required)
  --count <N>        Render cards 1..N (auto-detected if omitted)
  --cards <list>     Render specific comma-separated cards (e.g. 2,5,7)
  --width <px>       Logical viewport width (default: 540)
  --height <px>      Logical viewport height (default: 720)
  --scale <factor>   Device scale factor (default: 2 -> 1080x1440)
  --budget <ms>      Virtual time budget in ms (default: 2500)
  --browser <path>   Explicit Chrome / Edge / Chromium binary path
  -h, --help         Show this help message
`);
}

function parseArgs(argv) {
  const args = {
    post: '',
    count: 0,
    cards: [],
    width: 540,
    height: 720,
    scale: 2,
    budget: 2500,
    browser: process.env.CHROME_BIN || process.env.EDGE_BIN || '',
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '-h' || k === '--help') {
      args.help = true;
    } else if (k === '--post' && argv[i + 1]) {
      args.post = argv[++i];
    } else if (k === '--count' && argv[i + 1]) {
      args.count = Number(argv[++i]);
    } else if (k === '--cards' && argv[i + 1]) {
      args.cards = argv[++i]
        .split(',')
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isInteger(n) && n > 0);
    } else if (k === '--width' && argv[i + 1]) {
      args.width = Number(argv[++i]);
    } else if (k === '--height' && argv[i + 1]) {
      args.height = Number(argv[++i]);
    } else if (k === '--scale' && argv[i + 1]) {
      args.scale = Number(argv[++i]);
    } else if (k === '--budget' && argv[i + 1]) {
      args.budget = Number(argv[++i]);
    } else if (k === '--browser' && argv[i + 1]) {
      args.browser = argv[++i];
    } else {
      console.error(`Unknown or incomplete option: ${k}`);
      process.exit(1);
    }
  }
  return args;
}

function whichOnPath(cmd) {
  const finder = process.platform === 'win32' ? 'where' : 'which';
  const res = spawnSync(finder, [cmd], { encoding: 'utf8' });
  if (res.status === 0 && res.stdout) {
    const first = res.stdout.split(/\r?\n/).map((s) => s.trim()).find(Boolean);
    if (first && fs.existsSync(first)) return first;
  }
  return '';
}

function detectBrowser(explicit) {
  if (explicit) {
    if (fs.existsSync(explicit)) return explicit;
    const resolved = whichOnPath(explicit);
    if (resolved) return resolved;
    console.error(`Browser binary not found: ${explicit}`);
    process.exit(1);
  }

  const platform = process.platform;
  const candidates = [];

  if (platform === 'win32') {
    const localApp = process.env.LOCALAPPDATA || '';
    candidates.push(
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      path.join(localApp, 'Google\\Chrome\\Application\\chrome.exe'),
      path.join(localApp, 'Microsoft\\Edge\\Application\\msedge.exe')
    );
  } else if (platform === 'darwin') {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'
    );
  } else {
    for (const bin of [
      'google-chrome',
      'google-chrome-stable',
      'chromium',
      'chromium-browser',
      'microsoft-edge',
      'microsoft-edge-stable',
    ]) {
      const found = whichOnPath(bin);
      if (found) return found;
    }
  }

  for (const c of candidates) {
    if (c && fs.existsSync(c)) return c;
  }

  console.error(
    'No headless Chrome, Edge, or Chromium binary found.\n' +
      'Install Chrome/Edge/Chromium or pass --browser "/path/to/binary" (or set CHROME_BIN).'
  );
  process.exit(1);
}

function inferCardNumbers(htmlPath) {
  const src = fs.readFileSync(htmlPath, 'utf8');
  const cardsBlockIdx = src.indexOf('const cards');
  const slice = cardsBlockIdx >= 0 ? src.slice(cardsBlockIdx) : src;
  const matches = [...slice.matchAll(/^\s*(\d+)\s*:\s*`/gm)];
  const nums = [...new Set(matches.map((m) => Number(m[1])))].sort((a, b) => a - b);
  return nums;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.post) {
    printHelp();
    process.exit(args.help ? 0 : 1);
  }

  const postDir = path.resolve(args.post);
  const htmlFile = path.join(postDir, 'render_cards.html');
  if (!fs.existsSync(htmlFile)) {
    console.error(`Missing render_cards.html in: ${postDir}`);
    process.exit(1);
  }

  let cardList = args.cards;
  if (cardList.length === 0) {
    if (args.count > 0) {
      cardList = Array.from({ length: args.count }, (_, i) => i + 1);
    } else {
      cardList = inferCardNumbers(htmlFile);
      if (cardList.length === 0) {
        console.error('Could not infer card count from render_cards.html. Pass --count <N>.');
        process.exit(1);
      }
    }
  }

  const browser = detectBrowser(args.browser);
  const outDir = path.join(postDir, 'output');
  fs.mkdirSync(outDir, { recursive: true });

  const tmpProfile = path.join(os.tmpdir(), 'paper_card_browser');
  const baseUrl = pathToFileURL(htmlFile).href;

  console.log(`Browser : ${browser}`);
  console.log(`Post    : ${postDir}`);
  console.log(`Output  : ${args.width * args.scale}x${args.height * args.scale} PNG (${cardList.length} card(s))`);

  let failures = 0;
  for (const num of cardList) {
    const padded = String(num).padStart(2, '0');
    const pngPath = path.join(outDir, `card_${padded}.png`);
    const url = `${baseUrl}?card=${num}`;

    const cliArgs = [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--no-first-run',
      '--no-default-browser-check',
      `--user-data-dir=${tmpProfile}`,
      `--window-size=${args.width},${args.height}`,
      `--force-device-scale-factor=${args.scale}`,
      `--virtual-time-budget=${args.budget}`,
      `--screenshot=${pngPath}`,
      url,
    ];

    const res = spawnSync(browser, cliArgs, {
      stdio: 'pipe',
      encoding: 'utf8',
      timeout: 30000,
    });

    if (res.error || !fs.existsSync(pngPath) || fs.statSync(pngPath).size === 0) {
      failures++;
      console.error(`FAILED  : card_${padded}.png (${res.error ? res.error.message : 'no output written'})`);
      if (res.stderr) {
        const snippet = res.stderr.split(/\r?\n/).slice(-4).join('\n');
        console.error(snippet);
      }
    } else {
      const kb = Math.round(fs.statSync(pngPath).size / 1024);
      console.log(`Rendered: card_${padded}.png (${kb} KB) -> ${pngPath}`);
    }
  }

  if (failures > 0) {
    console.error(`\nCompleted with ${failures} failure(s). If running inside a strict sandbox, rerun outside the sandbox.`);
    process.exit(1);
  }
}

main();
