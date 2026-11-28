// Fails if articles/index.json previews are out of date with the Markdown sources.
// Fix with: node scripts/update_manifest.js
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { buildManifest } = require('../scripts/update_manifest.js');

const manifestPath = path.join(__dirname, '..', 'articles', 'index.json');
const current = fs.readFileSync(manifestPath, 'utf8');

assert.strictEqual(current, buildManifest(), 'articles/index.json is stale: run node scripts/update_manifest.js');

for (const post of JSON.parse(current)) {
    assert.ok(Array.isArray(post.preview) && post.preview.length > 0, `${post.slug}: missing preview`);
    assert.ok(post.reading_time >= 1, `${post.slug}: missing reading_time`);
}

console.log('Manifest tests passed.');
