
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, 'public/images');
const MAX_WIDTH = 1920;
const QUALITY = 80;

async function processDirectory(directory) {
    const files = fs.readdirSync(directory);

    for (const file of files) {
        const filePath = path.join(directory, file);
        const stats = fs.statSync(filePath);

        if (stats.isDirectory()) {
            await processDirectory(filePath);
        } else if (/\.(jpg|jpeg|png)$/i.test(file)) {
            await optimizeImage(filePath);
        }
    }
}

async function optimizeImage(filePath) {
    console.log(`Processing: ${filePath}`);
    try {
        const image = sharp(filePath);
        const metadata = await image.metadata();

        let pipeline = image;

        // Resize if too big
        if (metadata.width > MAX_WIDTH) {
            console.log(`  Resizing from ${metadata.width}px to ${MAX_WIDTH}px`);
            pipeline = pipeline.resize(MAX_WIDTH);
        }

        // Compress
        if (metadata.format === 'jpeg' || metadata.format === 'jpg') {
            pipeline = pipeline.jpeg({ quality: QUALITY });
        } else if (metadata.format === 'png') {
            pipeline = pipeline.png({ quality: QUALITY, compressionLevel: 8 });
        }

        const buffer = await pipeline.toBuffer();
        const tempPath = filePath + '.tmp';
        fs.writeFileSync(tempPath, buffer);

        // Try to rename, if fails, wait and retry
        try {
            fs.renameSync(tempPath, filePath);
            console.log(`  Done: ${filePath}`);
        } catch (renameErr) {
            console.log(`  Rename failed, retrying delete+rename for: ${filePath}`);
            try {
                fs.unlinkSync(filePath);
                fs.renameSync(tempPath, filePath);
                console.log(`  Done (retry): ${filePath}`);
            } catch (retryErr) {
                console.error(`  Failed to overwrite ${filePath}:`, retryErr.message);
                // Clean up temp
                if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
            }
        }
    } catch (err) {
        console.error(`  Error processing ${filePath}:`, err.message);
    }
}

console.log('Starting image optimization...');
processDirectory(targetDir).then(() => {
    console.log('Image optimization complete.');
}).catch(err => {
    console.error('Fatal error:', err);
});
