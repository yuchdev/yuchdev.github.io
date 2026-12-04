/**
 * Regenerates derived fields in articles/index.json:
 *   - image paths
 *   - preview + reading_time (so the blog list never needs an article's Markdown)
 *
 * Usually run as part of the full pre-render:
 *   node scripts/prerender.js
 *
 * On its own it only touches the manifest:
 *   node scripts/update_manifest.js
 *   node scripts/update_manifest.js --check   # exit 1 if the manifest is stale
 */
const fs = require('fs');
const path = require('path');
const { computePostSummary } = require('./lib/markdown.js');

const root = path.join(__dirname, '..');
const manifestPath = path.join(root, 'articles', 'index.json');

function buildManifest() {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

    const updated = manifest.map(post => {
        const name = post.file.replace('.md', '');
        const markdown = fs.readFileSync(path.join(root, 'articles', post.file), 'utf8');
        const summary = computePostSummary(markdown);
        return {
            ...post,
            image: {
                thumbnail: `images/articles/thumbnails/${name}.webp`,
                fullsize: `images/articles/fullsize/${name}.webp`
            },
            preview: summary.preview,
            reading_time: summary.reading_time
        };
    });

    return JSON.stringify(updated, null, 2) + '\n';
}

if (require.main === module) {
    const output = buildManifest();
    if (process.argv.includes('--check')) {
        if (fs.readFileSync(manifestPath, 'utf8') !== output) {
            console.error('articles/index.json is stale. Run: node scripts/prerender.js');
            process.exit(1);
        }
        console.log('Manifest is up to date.');
    } else {
        fs.writeFileSync(manifestPath, output);
        console.log('Manifest updated successfully.');
    }
}

module.exports = { buildManifest };
