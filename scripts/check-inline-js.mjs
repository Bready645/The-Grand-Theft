import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const html = fs.readFileSync('index.html', 'utf8');
const documents = html.match(/<!doctype html>/gi) || [];
if (documents.length !== 1) {
  console.error(`Expected one HTML document, found ${documents.length}.`);
  process.exit(1);
}
const match = html.match(/<script\\b(?![^>]*\\bsrc\\s*=)[^>]*>([\\s\\S]*?)<\\/script>/i);
if (!match) {
  console.error('Could not find the inline game script.');
  process.exit(1);
}
const tempFile = path.join(os.tmpdir(), 'tgt-inline-check.js');
fs.writeFileSync(tempFile, match[1]);
const result = spawnSync(process.execPath, ['--check', tempFile], { stdio: 'inherit' });
fs.rmSync(tempFile, { force: true });
if (result.error) throw result.error;
process.exit(result.status ?? 1);
