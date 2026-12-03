'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('main HTML document has Russian language and responsive viewport', () => {
  const html = read('index.html');
  assert.match(html, /<html lang="ru">/);
  assert.match(html, /name="viewport"/);
  assert.match(html, /<title>DevOps Lab/);
});

test('HTML loads the stylesheet and JavaScript entry point', () => {
  const html = read('index.html');
  assert.match(html, /href="\.\/styles\.css"/);
  assert.match(html, /src="\.\/app\.js"/);
  assert.ok(fs.existsSync(path.join(root, 'styles.css')));
  assert.ok(fs.existsSync(path.join(root, 'app.js')));
});

test('website documents all three required pipeline jobs', () => {
  const html = read('index.html');
  for (const stage of ['Build', 'Test', 'Deploy']) assert.ok(html.includes(stage), `Missing stage: ${stage}`);
});

test('positive and negative verification scenarios are documented', () => {
  const html = read('index.html');
  assert.match(html, /Успешный pipeline/);
  assert.match(html, /Контролируемая ошибка/);
  assert.match(html, /failure-demo/);
});

test('evidence checklist and smoke-test guidance are present', () => {
  const html = read('index.html');
  assert.match(html, /Run ID/);
  assert.match(html, /commit SHA/);
  assert.match(html, /Smoke test/);
  assert.match(html, /SMOKE_URL/);
});

test('build script copies the complete static website', () => {
  const script = read('scripts/build.js');
  for (const file of ['index.html', 'styles.css', 'app.js']) assert.ok(script.includes(file));
});

test('workflow gates deployment on both build and test', () => {
  const workflow = read('.github/workflows/ci-cd.yml');
  assert.match(workflow, /needs:\s*\[build, test\]/);
  assert.match(workflow, /upload-pages-artifact/);
  assert.match(workflow, /deploy-pages/);
});

test('failure simulation is limited to the dedicated training branch', () => {
  const workflow = read('.github/workflows/ci-cd.yml');
  assert.match(workflow, /failure-demo/);
  assert.match(workflow, /SIMULATE_FAILURE/);
});
