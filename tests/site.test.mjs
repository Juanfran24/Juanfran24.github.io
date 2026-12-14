import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const home = existsSync('dist/index.html') ? readFileSync('dist/index.html', 'utf8') : '';

test('the static homepage presents the current profile and CV', () => {
  assert.ok(home.includes('Frontend Engineer · Web &amp; Mobile'));
  assert.ok(home.includes('View selected work'));
  assert.ok(home.includes('Download CV'));
  assert.ok(home.includes('href="/cv/Juan_Esteban_Franco_Frontend_Engineer.pdf"'));
  assert.ok(existsSync('dist/cv/Juan_Esteban_Franco_Frontend_Engineer.pdf'));
  assert.ok(!home.includes('300K+') && !home.includes('Illustrative preview'));
  assert.equal(home.split('B2 (56/100)').length, 2);
  assert.doesNotMatch(home, /<script(?![^>]*application\/ld\+json)/);
});

test('Easy Expenses and Nuestro Partido have unique shareable anchors and visible details', () => {
  assert.ok(home.indexOf('id="easy-expenses"') < home.indexOf('id="nuestro-partido"'));
  assert.ok(home.includes('Download Android MVP (v1.0)'));
  assert.ok(home.includes('Visit app'));
  assert.ok(!home.includes('Live demo') && !home.includes('Watch walkthrough'));
  for (const [slug, heading] of [['easy-expenses', 'Easy Expenses'], ['nuestro-partido', 'Nuestro Partido']]) {
    assert.equal(home.split(`id="${slug}"`).length, 2);
    const card = home.match(new RegExp(`<article[^>]+id="${slug}"[^>]*>([\\s\\S]*?)</article>`))?.[1];
    assert.ok(card, `Missing project card for ${slug}`);
    assert.ok(card.includes(heading));
    assert.match(card, /<a\b[^>]*>View source\b/);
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
