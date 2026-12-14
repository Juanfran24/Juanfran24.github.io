import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const home = existsSync('dist/index.html') ? readFileSync('dist/index.html', 'utf8') : '';

test('the static homepage presents the current profile and CV', () => {
  assert.match(home, /Mobile &amp; Frontend Engineer/);
  assert.match(home, /href="\/cv\/Profile-linkedin.pdf"/);
  assert.ok(existsSync('dist/cv/Profile-linkedin.pdf'));
  assert.doesNotMatch(home, /<script(?![^>]*application\/ld\+json)/);
});

test('both projects have unique shareable anchors and visible details', () => {
  for (const [slug, heading] of [['easy-expenses', 'Easy Expenses'], ['nuestro-partido', 'Nuestro Partido']]) {
    assert.equal(home.split(`id="${slug}"`).length, 2);
    const card = home.match(new RegExp(`<article[^>]+id="${slug}"[^>]*>([\\s\\S]*?)</article>`))?.[1];
    assert.ok(card, `Missing project card for ${slug}`);
    assert.ok(card.includes(heading));
    assert.match(card, /<strong>Technical decision:<\/strong>/);
    assert.doesNotMatch(card, /<details\b/);
  }
  assert.doesNotMatch(home, /href="(?:\/projects\/|undefined"|null"|")/);
  assert.ok(!existsSync('dist/projects'));
});

test('GitHub Pages deploys the static artifact from main', () => {
  const workflow = readFileSync('.github/workflows/deploy.yml', 'utf8');
  assert.match(workflow, /branches: \[main\]/);
  assert.match(workflow, /path: dist/);
  assert.match(workflow, /uses: actions\/deploy-pages@/);
});
