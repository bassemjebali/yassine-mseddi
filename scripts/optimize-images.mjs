import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT_DIR = process.cwd();
const RAW_DIR = path.join(ROOT_DIR, 'assets-raw');
const OPT_DIR = path.join(ROOT_DIR, 'public', 'assets', 'opt');
const MANIFEST_PATH = path.join(ROOT_DIR, 'src', 'data', 'imageManifest.ts');
const INDEX_HTML_PATH = path.join(ROOT_DIR, 'index.html');

const SUPPORTED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff']);
const THUMB_WIDTH = 240;
const RESPONSIVE_STEPS = [480, 768, 1200, 1920, 2400, 2560];
const WEBP_QUALITY = 94;

const EXISTING_KEY_ALIASES = new Map([
  ['about/about_studio_atelier_1795872422516.jpg', '/src/assets/images/about_studio_atelier_1795872422516.jpg'],
]);

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else if (SUPPORTED_EXTS.has(path.extname(entry.name).toLowerCase())) {
      results.push(fullPath);
    }
  }
  return results.sort();
}

function resolveManifestKey(relPath) {
  const normalized = relPath.split(path.sep).join('/');
  if (EXISTING_KEY_ALIASES.has(normalized)) {
    return EXISTING_KEY_ALIASES.get(normalized);
  }
  if (normalized.startsWith('projects/')) {
    const fileName = normalized.slice('projects/'.length);
    const aistudioPath = path.join(ROOT_DIR, 'public', 'assets', 'aistudio', fileName);
    if (fs.existsSync(aistudioPath)) {
      return `/assets/aistudio/${fileName}`;
    }
    return `/assets/projects/${fileName}`;
  }
  if (normalized.startsWith('team/')) {
    return `/assets/team/${normalized.slice('team/'.length)}`;
  }
  if (normalized.startsWith('hero/')) {
    const fileName = normalized.slice('hero/'.length);
    const srcImagesPath = path.join(ROOT_DIR, 'src', 'assets', 'images', fileName);
    if (fs.existsSync(srcImagesPath)) {
      return `/src/assets/images/${fileName}`;
    }
    return `/assets/hero/${fileName}`;
  }
  if (normalized.startsWith('about/')) {
    return `/assets/about/${normalized.slice('about/'.length)}`;
  }
  return `/assets/${normalized}`;
}

function buildDescriptiveSlug(relPath, usedSlugs) {
  const normalized = relPath.split(path.sep).join('/');
  const ext = path.extname(normalized);
  const withoutExt = normalized.slice(0, -ext.length);

  let rawSlug = withoutExt;
  const presentationMatch = path.basename(withoutExt).match(/^Yassine_Mseddi_Architecte_Pr_sentation__(\d+)__/i);
  if (presentationMatch) {
    rawSlug = `project-plate-${presentationMatch[1]}`;
  } else if (normalized.startsWith('hero/hero_mediterranean_luxury_villa_')) {
    rawSlug = 'hero-mediterranean-luxury-villa';
  } else if (normalized.startsWith('hero/hero_mediterranean_villa_')) {
    rawSlug = 'hero-mediterranean-villa';
  } else if (normalized.startsWith('about/about_studio_atelier_')) {
    rawSlug = 'about-studio-atelier';
  } else if (normalized.startsWith('projects/')) {
    rawSlug = normalized.slice('projects/'.length, -ext.length);
  }

  let slug = rawSlug
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  if (!slug) slug = 'image';

  if (usedSlugs.has(slug)) {
    let counter = 2;
    while (usedSlugs.has(`${slug}-${counter}`)) {
      counter += 1;
    }
    slug = `${slug}-${counter}`;
  }
  usedSlugs.add(slug);
  return slug;
}

function computeTargetWidths(nativeWidth) {
  const widths = RESPONSIVE_STEPS.filter((w) => w <= nativeWidth);
  if (!widths.includes(nativeWidth)) {
    widths.push(nativeWidth);
  }
  return [...new Set(widths)].sort((a, b) => a - b);
}

async function encodeVariant(inputPath, outputPath, targetWidth, nativeWidth) {
  const pipeline = sharp(inputPath, { failOn: 'none' }).rotate();
  if (targetWidth < nativeWidth) {
    pipeline.resize({
      width: targetWidth,
      withoutEnlargement: true,
      kernel: sharp.kernel.lanczos3,
    });
  }
  await pipeline
    .webp({
      quality: WEBP_QUALITY,
      alphaQuality: 100,
      effort: 6,
      smartSubsample: true,
      smartDeblock: true,
      preset: 'photo',
    })
    .toFile(outputPath);
}

function syncHeroPreload(heroMeta) {
  if (!heroMeta || !fs.existsSync(INDEX_HTML_PATH)) return;
  const html = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
  const preloadRegex = /<link\s+rel="preload"\s+as="image"[\s\S]*?fetchpriority="high"\s*\/>/i;
  if (!preloadRegex.test(html)) return;

  const srcSet = heroMeta.widths
    .map((w) => `${heroMeta.basePath}-${w}.webp ${w}w`)
    .join(', ');

  const replacement = [
    '<link',
    '      rel="preload"',
    '      as="image"',
    '      type="image/webp"',
    `      href="${heroMeta.fullSrc}"`,
    `      imagesrcset="${srcSet}"`,
    '      imagesizes="100vw"',
    '      fetchpriority="high"',
    '    />',
  ].join('\n');

  const updated = html.replace(preloadRegex, replacement);
  if (updated !== html) {
    fs.writeFileSync(INDEX_HTML_PATH, updated, 'utf8');
  }
}

async function main() {
  const rawFiles = walkFiles(RAW_DIR);
  if (rawFiles.length === 0) {
    console.error(`No source images found in ${RAW_DIR}`);
    process.exit(1);
  }

  fs.mkdirSync(OPT_DIR, { recursive: true });
  // Remove stale optimized files in public/assets/opt/ before regenerating
  for (const existing of fs.readdirSync(OPT_DIR)) {
    if (existing.endsWith('.webp')) {
      fs.unlinkSync(path.join(OPT_DIR, existing));
    }
  }

  const usedSlugs = new Set();
  const manifest = {};

  for (const inputPath of rawFiles) {
    const relPath = path.relative(RAW_DIR, inputPath);
    const manifestKey = resolveManifestKey(relPath);
    const slug = buildDescriptiveSlug(relPath, usedSlugs);

    const metadata = await sharp(inputPath).rotate().metadata();
    const nativeWidth = metadata.width;
    const nativeHeight = metadata.height;

    if (!nativeWidth || !nativeHeight) {
      console.warn(`Skipping unreadable image: ${relPath}`);
      continue;
    }

    const widths = computeTargetWidths(nativeWidth);
    const hasThumb = nativeWidth > THUMB_WIDTH;
    const basePath = `/assets/opt/${slug}`;

    if (hasThumb) {
      const thumbOut = path.join(OPT_DIR, `${slug}-${THUMB_WIDTH}.webp`);
      await encodeVariant(inputPath, thumbOut, THUMB_WIDTH, nativeWidth);
    }

    for (const width of widths) {
      const outFile = path.join(OPT_DIR, `${slug}-${width}.webp`);
      await encodeVariant(inputPath, outFile, width, nativeWidth);
    }

    const fullWidth = widths[widths.length - 1];
    manifest[manifestKey] = {
      sourcePath: manifestKey,
      width: nativeWidth,
      height: nativeHeight,
      widths,
      basePath,
      thumbWidth: hasThumb ? THUMB_WIDTH : null,
      thumbSrc: hasThumb ? `${basePath}-${THUMB_WIDTH}.webp` : null,
      fullWidth,
      fullSrc: `${basePath}-${fullWidth}.webp`,
      avif: false,
      webp: true,
    };

    console.log(
      `✓ ${relPath} (${nativeWidth}x${nativeHeight}) -> [${widths.join(', ')}]${hasThumb ? ` + thumb(${THUMB_WIDTH})` : ''}`
    );
  }

  const manifestSource = `export interface OptimizedImageMeta {
  sourcePath: string;
  width: number;
  height: number;
  widths: number[];
  basePath: string;
  thumbWidth: number | null;
  thumbSrc: string | null;
  fullWidth: number;
  fullSrc: string;
  avif: boolean;
  webp: boolean;
}

export const IMAGE_MANIFEST: Record<string, OptimizedImageMeta> = ${JSON.stringify(manifest, null, 2)};
`;

  fs.writeFileSync(MANIFEST_PATH, manifestSource, 'utf8');

  const heroEntry = Object.values(manifest).find((m) =>
    m.basePath.startsWith('/assets/opt/hero-')
  );
  syncHeroPreload(heroEntry);

  console.log(`\nGenerated ${Object.keys(manifest).length} manifest entries in src/data/imageManifest.ts`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
