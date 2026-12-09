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
  const artemisHashes = new Set(['4fc37227', '7e4aea27', 'ce3413bd', 'ee19a5ad', 'd77e4003']);
  const heraHashes = new Set([
    '39aaa2f1',
    'bfc4edce',
    '88e40e4f',
    '7f362039',
    '58df7e4e',
    'ffeb4246',
    '8a54b49e',
  ]);
  const demeterHashes = new Set([
    '9f42cb24',
    '83aa21f5',
    'c273a63a',
    '95d18c41',
    '8941ea4f',
    'd1687d98',
  ]);
  const hestiaHashes = new Set([
    'aba5c2f9',
    '0613b330',
    '1d87d3d7',
    'fcb25b83',
    'f50c6bf2',
  ]);
  const aresHashes = new Set([
    'b626222c',
    'a7fd894a',
    '43460c63',
    '2005e756',
    '5f55ecfa',
    '344870e6',
    'd12d2bab',
    '0bb1ac53',
    'bac78867',
    'dba5670f',
    '3a3f45a9',
    'a9968db9',
  ]);
  const hebeHashes = new Set([
    '20dd2c3a',
    '0526ec13',
    '6327184f',
    '83a0099c',
    '403cce61',
  ]);
  const persephoneHashes = new Set([
    '5aee2890',
    '4f024f52',
    'b942235d',
    '782610ba',
    '969fef58',
    'cc13a394',
  ]);
  const dionysosHashes = new Set([
    '401c4c57',
    'bf5049cc',
    '6397233a',
    '9e39375a',
    '72612400',
  ]);
  const aphroditeHashes = new Set([
    '89934660',
    '40fc219b',
    '8f286b69',
  ]);
  const rheaHashes = new Set([
    '3006671e',
    'e4d636b1',
    'e3afe7cf',
    'e35b0df9',
  ]);
  const jasonHashes = new Set([
    '1ca1fcee',
    'cbab9d66',
    '6d06ef96',
    'a986bde5',
  ]);
  const hephaistosMap = new Map([
    ['7acac845', 'villa-hephaistos-100'],
    ['7287b670', 'villa-hephaistos-101'],
    ['388f73ee', 'villa-hephaistos-102'],
    ['03449a6b', 'villa-hephaistos-103'],
    ['01ff6bdd', 'villa-hephaistos-104'],
  ]);
  const achilleMap = new Map([
    ['c5ec594d', 'villa-achille-105'],
    ['c9d71055', 'villa-achille-106'],
    ['6b966d7b', 'villa-achille-107'],
    ['5d3d2c45', 'villa-achille-108'],
    ['a98adca1', 'villa-achille-109'],
  ]);
  const presentationMatch = path
    .basename(withoutExt)
    .match(/^Yassine_Mseddi_Architecte_Pr_sentation__(\d+)__([a-f0-9]+)$/i);
  const timestampedPresentationMatch = path
    .basename(withoutExt)
    .match(/^Yassine_Mseddi_Architecte_Pr_sentation_-_[^_]+_([a-f0-9]+)$/i);
  if (presentationMatch) {
    const [, plateNum, plateHash] = presentationMatch;
    const normalizedHash = plateHash.toLowerCase();
    if (artemisHashes.has(normalizedHash)) {
      rawSlug = `villa-artemis-${plateNum}`;
    } else if (heraHashes.has(normalizedHash)) {
      rawSlug = `villa-hera-${plateNum}`;
    } else if (demeterHashes.has(normalizedHash)) {
      rawSlug = `villa-demeter-${plateNum}`;
    } else if (hestiaHashes.has(normalizedHash)) {
      rawSlug = `villa-hestia-${plateNum}`;
    } else if (aresHashes.has(normalizedHash)) {
      rawSlug = `villa-ares-${plateNum}`;
    } else if (hebeHashes.has(normalizedHash)) {
      rawSlug = `villa-hebe-${plateNum}`;
    } else if (persephoneHashes.has(normalizedHash)) {
      rawSlug = `villa-persephone-${plateNum}`;
    } else if (dionysosHashes.has(normalizedHash)) {
      rawSlug = `villa-dionysos-${plateNum}`;
    } else if (aphroditeHashes.has(normalizedHash)) {
      rawSlug = `villa-aphrodite-${plateNum}`;
    } else if (rheaHashes.has(normalizedHash)) {
      rawSlug = `villa-rhea-${plateNum}`;
    } else if (jasonHashes.has(normalizedHash)) {
      rawSlug = `villa-jason-${plateNum}`;
    } else if (hephaistosMap.has(normalizedHash)) {
      rawSlug = hephaistosMap.get(normalizedHash);
    } else if (achilleMap.has(normalizedHash)) {
      rawSlug = achilleMap.get(normalizedHash);
    } else {
      rawSlug = `project-plate-${plateNum}`;
    }
  } else if (timestampedPresentationMatch) {
    const tsHash = timestampedPresentationMatch[1].toLowerCase();
    if (hephaistosMap.has(tsHash)) {
      rawSlug = hephaistosMap.get(tsHash);
    } else if (achilleMap.has(tsHash)) {
      rawSlug = achilleMap.get(tsHash);
    }
  } else if (normalized.startsWith('hero/hero_atelier_architecture_')) {
    rawSlug = 'hero-atelier-architecture';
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
