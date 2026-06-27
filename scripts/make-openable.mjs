import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const distDir = resolve(root, 'dist');
const openDir = resolve(root, '..', 'open');
const indexPath = resolve(distDir, 'index.html');

let html = readFileSync(indexPath, 'utf8');

html = html
  .replace('<html lang="en">', '<html lang="fa" dir="rtl">')
  .replace('<script type="module" ', '<script defer ')
  .replaceAll(' crossorigin', '');

writeFileSync(indexPath, html);

for (const fileName of readdirSync(resolve(distDir, 'assets'))) {
  if (!fileName.endsWith('.js')) continue;

  const scriptPath = resolve(distDir, 'assets', fileName);
  const script = readFileSync(scriptPath, 'utf8').replace(
    /""\+new URL\("([^"]+)",import\.meta\.url\)\.href/g,
    '"./assets/$1"',
  );

  writeFileSync(scriptPath, script);
}

if (existsSync(openDir)) {
  rmSync(openDir, { recursive: true, force: true });
}

mkdirSync(openDir, { recursive: true });
cpSync(distDir, openDir, { recursive: true });

writeFileSync(
  resolve(openDir, 'README-OPEN.txt'),
  'برای دیدن سایت، فایل index.html همین پوشه را باز کن.\nاگر مرورگرت جلوی پخش خودکار آهنگ را گرفت، یک بار روی صفحه یا دکمه نامه کلیک کن.\n',
);
