/**
 * Regenerates derived fields in articles/index.json:
 *   - image paths
 *   - preview + reading_time (so blog.html renders from the manifest alone,
 *     without downloading every article's Markdown)
 *
 * Run after adding or editing an article:
 *   node scripts/update_manifest.js
 *   node scripts/update_manifest.js --check   # exit 1 if the manifest is stale
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const manifestPath = path.join(root, 'articles', 'index.json');

/**
 * Loads the preview logic from js/blog.js so the browser and this script
 * share a single implementation. The page-specific parts of blog.js bail out
 * when their DOM anchors are missing, so a stub document is enough.
 */
function loadBlogFunctions() {
    const context = { document: { querySelector: () => null }, console };
    vm.createContext(context);
    vm.runInContext(fs.readFileSync(path.join(root, 'js', 'blog.js'), 'utf8'), context);
    return context;
}

function buildManifest() {
    const { computePostSummary } = loadBlogFunctions();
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
            // Array.from: copy out of the vm realm so it serializes/compares as a plain array
            preview: Array.from(summary.preview),
            reading_time: summary.reading_time
        };
    });

    return JSON.stringify(updated, null, 2) + '\n';
}

if (require.main === module) {
    const output = buildManifest();
    if (process.argv.includes('--check')) {
        if (fs.readFileSync(manifestPath, 'utf8') !== output) {
            console.error('articles/index.json is stale. Run: node scripts/update_manifest.js');
            process.exit(1);
        }
        console.log('Manifest is up to date.');
    } else {
        fs.writeFileSync(manifestPath, output);
        console.log('Manifest updated successfully.');
    }
}

module.exports = { buildManifest };
