import { ASSETS } from "@/constants/assets";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const publicDir = path.resolve("public");
const dataDir = path.resolve("src/data");

const files = [
    "home.json",
    "about.json",
    "experience.json",
    "project.json",
    "leadership.json",
    "product.json",
    "skills.json",
    "contact.json",
];

const assetKeys = ["illustration", "image", "logo", "resume"];

const imageExtensions = /\.(jpg|jpeg|png|svg|webp)$/i;

const maxImageSize = 500 * 1024;

const assets = new Set<string>();

function collectAssets(value: unknown): void {
    if (Array.isArray(value)) {
        value.forEach(collectAssets);
        return;
    }

    if (typeof value !== "object" || value === null) {
        return;
    }

    for (const [key, item] of Object.entries(value)) {
        if (typeof item === "string") {
            if (assetKeys.includes(key)) {
                assets.add(item);
            }

            if (key === "href" && item.endsWith(".pdf")) {
                assets.add(item);
            }
        }

        collectAssets(item);
    }
}

for (const file of files) {
    const data = JSON.parse(readFileSync(path.join(dataDir, file), "utf-8"));

    collectAssets(data);
}

assets.add(ASSETS.RESUME);

const missingAssets: string[] = [];
const largeAssets: string[] = [];

for (const asset of assets) {
    const filePath = path.resolve(publicDir, `.${asset}`);
    const relativePath = path.relative(publicDir, filePath);

    if (
        !asset.startsWith("/") ||
        relativePath.startsWith("..") ||
        !existsSync(filePath)
    ) {
        missingAssets.push(asset);
        console.error(`✗ Missing: ${asset}`);
        continue;
    }

    if (imageExtensions.test(asset)) {
        const size = statSync(filePath).size;

        if (size > maxImageSize) {
            const sizeKB = (size / 1024).toFixed(2);

            largeAssets.push(asset);

            console.warn(`⚠ Large image: ${asset} (${sizeKB} KB)`);
        }
    }

    console.log(`✓ Found: ${asset}`);
}

if (missingAssets.length > 0) {
    console.error(`\n${missingAssets.length} asset(s) are missing.`);

    process.exit(1);
}

console.log(`\nAll ${assets.size} portfolio assets validated successfully.`);

if (largeAssets.length > 0) {
    console.warn(`${largeAssets.length} image(s) exceed the 500 KB limit.`);
}
