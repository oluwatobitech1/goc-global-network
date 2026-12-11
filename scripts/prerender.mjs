/**
 * Build-time pre-rendering (no server, no extra dependencies).
 * Renders <App /> to HTML and writes it into the built index.html, so search engines
 * and link previews see the full page content without running JavaScript.
 *
 * Usage: node scripts/prerender.mjs <outDir>   (default: dist)
 */
import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const outDir = resolve(process.argv[2] ?? 'dist');
const ssrEntry = resolve('dist-ssr/entry-server.js');
const htmlPath = resolve(outDir, 'index.html');

const { render } = await import(pathToFileURL(ssrEntry).href);
const html = await readFile(htmlPath, 'utf8');
const marker = '<!--app-html-->';

if (!html.includes(marker)) throw new Error(`Marker ${marker} not found in ${htmlPath}`);

await writeFile(htmlPath, html.replace(marker, render()));
await rm(resolve('dist-ssr'), { recursive: true, force: true });
console.log(`Pre-rendered ${htmlPath}`);
