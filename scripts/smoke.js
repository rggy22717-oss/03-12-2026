'use strict';

const url = process.env.SMOKE_URL;

if (!url) {
  console.error('SMOKE_URL is required. Set it to the deployed website URL.');
  process.exit(2);
}

(async () => {
  let target;
  try {
    target = new URL(url);
    if (!['http:', 'https:'].includes(target.protocol)) throw new Error('Only HTTP(S) URLs are supported.');
  } catch (error) {
    console.error(`Invalid SMOKE_URL: ${error.message}`);
    process.exit(2);
  }

  try {
    const response = await fetch(target, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`);
    const html = await response.text();
    if (!html.includes('Проверяй процесс') || !html.includes('CI/CD')) {
      throw new Error('Expected DevOps Lab page content was not found.');
    }
    console.log(`Smoke test passed: ${target.origin} returned HTTP ${response.status} and expected page content.`);
  } catch (error) {
    console.error(`Smoke test failed: ${error.message}`);
    process.exit(1);
  }
})();
