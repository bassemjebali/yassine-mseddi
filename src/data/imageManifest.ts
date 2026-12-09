export interface OptimizedImageMeta {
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

export const IMAGE_MANIFEST: Record<string, OptimizedImageMeta> = {
  "/src/assets/images/about_studio_atelier_1795872422516.jpg": {
    "sourcePath": "/src/assets/images/about_studio_atelier_1795872422516.jpg",
    "width": 896,
    "height": 1200,
    "widths": [
      480,
      768,
      896
    ],
    "basePath": "/assets/opt/about-studio-atelier",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/about-studio-atelier-240.webp",
    "fullWidth": 896,
    "fullSrc": "/assets/opt/about-studio-atelier-896.webp",
    "avif": false,
    "webp": true
  },
  "/src/assets/images/hero_atelier_architecture_1796847516607.jpg": {
    "sourcePath": "/src/assets/images/hero_atelier_architecture_1796847516607.jpg",
    "width": 1376,
    "height": 768,
    "widths": [
      480,
      768,
      1200,
      1376
    ],
    "basePath": "/assets/opt/hero-atelier-architecture",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/hero-atelier-architecture-240.webp",
    "fullWidth": 1376,
    "fullSrc": "/assets/opt/hero-atelier-architecture-1376.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T202626.129_7287b670.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T202626.129_7287b670.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-hephaistos-101",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hephaistos-101-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-hephaistos-101-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T202637.053_388f73ee.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T202637.053_388f73ee.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-hephaistos-102",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hephaistos-102-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-hephaistos-102-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T202641.246_03449a6b.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T202641.246_03449a6b.png",
    "width": 960,
    "height": 546,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-hephaistos-103",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hephaistos-103-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-hephaistos-103-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T202646.124_01ff6bdd.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T202646.124_01ff6bdd.png",
    "width": 960,
    "height": 546,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-hephaistos-104",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hephaistos-104-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-hephaistos-104-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204157.041_c5ec594d.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204157.041_c5ec594d.png",
    "width": 1288,
    "height": 725,
    "widths": [
      480,
      768,
      1200,
      1288
    ],
    "basePath": "/assets/opt/villa-achille-105",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-achille-105-240.webp",
    "fullWidth": 1288,
    "fullSrc": "/assets/opt/villa-achille-105-1288.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204209.325_c9d71055.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204209.325_c9d71055.png",
    "width": 960,
    "height": 541,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-achille-106",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-achille-106-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-achille-106-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204225.905_6b966d7b.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204225.905_6b966d7b.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-achille-107",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-achille-107-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-achille-107-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204229.286_5d3d2c45.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204229.286_5d3d2c45.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-achille-108",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-achille-108-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-achille-108-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204235.545_a98adca1.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation_-_2026-12-09T204235.545_a98adca1.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-achille-109",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-achille-109-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-achille-109-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__100__7acac845.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__100__7acac845.png",
    "width": 1169,
    "height": 773,
    "widths": [
      480,
      768,
      1169
    ],
    "basePath": "/assets/opt/villa-hephaistos-100",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hephaistos-100-240.webp",
    "fullWidth": 1169,
    "fullSrc": "/assets/opt/villa-hephaistos-100-1169.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__10__d0e75e0b.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__10__d0e75e0b.png",
    "width": 1574,
    "height": 844,
    "widths": [
      480,
      768,
      1200,
      1574
    ],
    "basePath": "/assets/opt/project-plate-10",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-10-240.webp",
    "fullWidth": 1574,
    "fullSrc": "/assets/opt/project-plate-10-1574.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__11__7e76015c.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__11__7e76015c.png",
    "width": 705,
    "height": 564,
    "widths": [
      480,
      705
    ],
    "basePath": "/assets/opt/project-plate-11",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-11-240.webp",
    "fullWidth": 705,
    "fullSrc": "/assets/opt/project-plate-11-705.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__12__fa6f930e.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__12__fa6f930e.png",
    "width": 705,
    "height": 564,
    "widths": [
      480,
      705
    ],
    "basePath": "/assets/opt/project-plate-12",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-12-240.webp",
    "fullWidth": 705,
    "fullSrc": "/assets/opt/project-plate-12-705.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__13__4e07f452.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__13__4e07f452.png",
    "width": 512,
    "height": 565,
    "widths": [
      480,
      512
    ],
    "basePath": "/assets/opt/project-plate-13",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-13-240.webp",
    "fullWidth": 512,
    "fullSrc": "/assets/opt/project-plate-13-512.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__14__2ce952f2.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__14__2ce952f2.png",
    "width": 705,
    "height": 516,
    "widths": [
      480,
      705
    ],
    "basePath": "/assets/opt/project-plate-14",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-14-240.webp",
    "fullWidth": 705,
    "fullSrc": "/assets/opt/project-plate-14-705.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__15__dedb1d29.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__15__dedb1d29.png",
    "width": 1920,
    "height": 516,
    "widths": [
      480,
      768,
      1200,
      1920
    ],
    "basePath": "/assets/opt/project-plate-15",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-15-240.webp",
    "fullWidth": 1920,
    "fullSrc": "/assets/opt/project-plate-15-1920.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__16__56e641a5.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__16__56e641a5.png",
    "width": 1366,
    "height": 1072,
    "widths": [
      480,
      768,
      1200,
      1366
    ],
    "basePath": "/assets/opt/project-plate-16",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-16-240.webp",
    "fullWidth": 1366,
    "fullSrc": "/assets/opt/project-plate-16-1366.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__17__da554712.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__17__da554712.png",
    "width": 1110,
    "height": 740,
    "widths": [
      480,
      768,
      1110
    ],
    "basePath": "/assets/opt/project-plate-17",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-17-240.webp",
    "fullWidth": 1110,
    "fullSrc": "/assets/opt/project-plate-17-1110.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__18__cc580e41.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__18__cc580e41.png",
    "width": 811,
    "height": 540,
    "widths": [
      480,
      768,
      811
    ],
    "basePath": "/assets/opt/project-plate-18",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-18-240.webp",
    "fullWidth": 811,
    "fullSrc": "/assets/opt/project-plate-18-811.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__19__f4f56ac1.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__19__f4f56ac1.png",
    "width": 811,
    "height": 540,
    "widths": [
      480,
      768,
      811
    ],
    "basePath": "/assets/opt/project-plate-19",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-19-240.webp",
    "fullWidth": 811,
    "fullSrc": "/assets/opt/project-plate-19-811.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__1__be58d39e.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__1__be58d39e.png",
    "width": 933,
    "height": 1080,
    "widths": [
      480,
      768,
      933
    ],
    "basePath": "/assets/opt/project-plate-1",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-1-240.webp",
    "fullWidth": 933,
    "fullSrc": "/assets/opt/project-plate-1-933.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__20__1b7259b8.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__20__1b7259b8.png",
    "width": 1265,
    "height": 712,
    "widths": [
      480,
      768,
      1200,
      1265
    ],
    "basePath": "/assets/opt/project-plate-20",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-20-240.webp",
    "fullWidth": 1265,
    "fullSrc": "/assets/opt/project-plate-20-1265.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__21__665b09ff.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__21__665b09ff.png",
    "width": 656,
    "height": 369,
    "widths": [
      480,
      656
    ],
    "basePath": "/assets/opt/project-plate-21",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-21-240.webp",
    "fullWidth": 656,
    "fullSrc": "/assets/opt/project-plate-21-656.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__22__496c770c.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__22__496c770c.png",
    "width": 640,
    "height": 360,
    "widths": [
      480,
      640
    ],
    "basePath": "/assets/opt/project-plate-22",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-22-240.webp",
    "fullWidth": 640,
    "fullSrc": "/assets/opt/project-plate-22-640.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__23__dd524d92.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__23__dd524d92.png",
    "width": 656,
    "height": 369,
    "widths": [
      480,
      656
    ],
    "basePath": "/assets/opt/project-plate-23",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-23-240.webp",
    "fullWidth": 656,
    "fullSrc": "/assets/opt/project-plate-23-656.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__24__2d6edbb8.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__24__2d6edbb8.png",
    "width": 633,
    "height": 360,
    "widths": [
      480,
      633
    ],
    "basePath": "/assets/opt/project-plate-24",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-24-240.webp",
    "fullWidth": 633,
    "fullSrc": "/assets/opt/project-plate-24-633.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__25__551c6cc4.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__25__551c6cc4.png",
    "width": 640,
    "height": 360,
    "widths": [
      480,
      640
    ],
    "basePath": "/assets/opt/project-plate-25",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-25-240.webp",
    "fullWidth": 640,
    "fullSrc": "/assets/opt/project-plate-25-640.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__26__455d9f59.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__26__455d9f59.png",
    "width": 633,
    "height": 369,
    "widths": [
      480,
      633
    ],
    "basePath": "/assets/opt/project-plate-26",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-26-240.webp",
    "fullWidth": 633,
    "fullSrc": "/assets/opt/project-plate-26-633.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__27__b677bcd1.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__27__b677bcd1.png",
    "width": 648,
    "height": 352,
    "widths": [
      480,
      648
    ],
    "basePath": "/assets/opt/project-plate-27",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-27-240.webp",
    "fullWidth": 648,
    "fullSrc": "/assets/opt/project-plate-27-648.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__28__f29e9688.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__28__f29e9688.png",
    "width": 656,
    "height": 369,
    "widths": [
      480,
      656
    ],
    "basePath": "/assets/opt/project-plate-28",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-28-240.webp",
    "fullWidth": 656,
    "fullSrc": "/assets/opt/project-plate-28-656.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__29__4fc37227.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__29__4fc37227.png",
    "width": 1270,
    "height": 788,
    "widths": [
      480,
      768,
      1200,
      1270
    ],
    "basePath": "/assets/opt/villa-artemis-29",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-artemis-29-240.webp",
    "fullWidth": 1270,
    "fullSrc": "/assets/opt/villa-artemis-29-1270.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__29__f686727b.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__29__f686727b.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/project-plate-29",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-29-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/project-plate-29-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__2__b96a6bf7.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__2__b96a6bf7.png",
    "width": 826,
    "height": 515,
    "widths": [
      480,
      768,
      826
    ],
    "basePath": "/assets/opt/project-plate-2",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-2-240.webp",
    "fullWidth": 826,
    "fullSrc": "/assets/opt/project-plate-2-826.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__30__604841ff.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__30__604841ff.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/project-plate-30",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-30-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/project-plate-30-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__30__7e4aea27.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__30__7e4aea27.png",
    "width": 1123,
    "height": 541,
    "widths": [
      480,
      768,
      1123
    ],
    "basePath": "/assets/opt/villa-artemis-30",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-artemis-30-240.webp",
    "fullWidth": 1123,
    "fullSrc": "/assets/opt/villa-artemis-30-1123.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__31__4627f630.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__31__4627f630.png",
    "width": 967,
    "height": 544,
    "widths": [
      480,
      768,
      967
    ],
    "basePath": "/assets/opt/project-plate-31",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-31-240.webp",
    "fullWidth": 967,
    "fullSrc": "/assets/opt/project-plate-31-967.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__31__ce3413bd.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__31__ce3413bd.png",
    "width": 798,
    "height": 541,
    "widths": [
      480,
      768,
      798
    ],
    "basePath": "/assets/opt/villa-artemis-31",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-artemis-31-240.webp",
    "fullWidth": 798,
    "fullSrc": "/assets/opt/villa-artemis-31-798.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__32__ee19a5ad.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__32__ee19a5ad.png",
    "width": 1123,
    "height": 540,
    "widths": [
      480,
      768,
      1123
    ],
    "basePath": "/assets/opt/villa-artemis-32",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-artemis-32-240.webp",
    "fullWidth": 1123,
    "fullSrc": "/assets/opt/villa-artemis-32-1123.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__32__eeddd743.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__32__eeddd743.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/project-plate-32",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-32-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/project-plate-32-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__33__cd946d27.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__33__cd946d27.png",
    "width": 1177,
    "height": 806,
    "widths": [
      480,
      768,
      1177
    ],
    "basePath": "/assets/opt/project-plate-33",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-33-240.webp",
    "fullWidth": 1177,
    "fullSrc": "/assets/opt/project-plate-33-1177.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__33__d77e4003.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__33__d77e4003.png",
    "width": 798,
    "height": 538,
    "widths": [
      480,
      768,
      798
    ],
    "basePath": "/assets/opt/villa-artemis-33",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-artemis-33-240.webp",
    "fullWidth": 798,
    "fullSrc": "/assets/opt/villa-artemis-33-798.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__34__1e830a36.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__34__1e830a36.png",
    "width": 744,
    "height": 419,
    "widths": [
      480,
      744
    ],
    "basePath": "/assets/opt/project-plate-34",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-34-240.webp",
    "fullWidth": 744,
    "fullSrc": "/assets/opt/project-plate-34-744.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__34__39aaa2f1.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__34__39aaa2f1.png",
    "width": 1297,
    "height": 865,
    "widths": [
      480,
      768,
      1200,
      1297
    ],
    "basePath": "/assets/opt/villa-hera-34",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hera-34-240.webp",
    "fullWidth": 1297,
    "fullSrc": "/assets/opt/villa-hera-34-1297.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__35__5fde741a.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__35__5fde741a.png",
    "width": 1123,
    "height": 808,
    "widths": [
      480,
      768,
      1123
    ],
    "basePath": "/assets/opt/project-plate-35",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-35-240.webp",
    "fullWidth": 1123,
    "fullSrc": "/assets/opt/project-plate-35-1123.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__35__bfc4edce.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__35__bfc4edce.png",
    "width": 962,
    "height": 539,
    "widths": [
      480,
      768,
      962
    ],
    "basePath": "/assets/opt/villa-hera-35",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hera-35-240.webp",
    "fullWidth": 962,
    "fullSrc": "/assets/opt/villa-hera-35-962.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__36__88e40e4f.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__36__88e40e4f.png",
    "width": 959,
    "height": 539,
    "widths": [
      480,
      768,
      959
    ],
    "basePath": "/assets/opt/villa-hera-36",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hera-36-240.webp",
    "fullWidth": 959,
    "fullSrc": "/assets/opt/villa-hera-36-959.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__36__b8291cd1.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__36__b8291cd1.png",
    "width": 798,
    "height": 540,
    "widths": [
      480,
      768,
      798
    ],
    "basePath": "/assets/opt/project-plate-36",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-36-240.webp",
    "fullWidth": 798,
    "fullSrc": "/assets/opt/project-plate-36-798.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__37__02440ebf.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__37__02440ebf.png",
    "width": 798,
    "height": 545,
    "widths": [
      480,
      768,
      798
    ],
    "basePath": "/assets/opt/project-plate-37",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-37-240.webp",
    "fullWidth": 798,
    "fullSrc": "/assets/opt/project-plate-37-798.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__37__7f362039.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__37__7f362039.png",
    "width": 962,
    "height": 541,
    "widths": [
      480,
      768,
      962
    ],
    "basePath": "/assets/opt/villa-hera-37",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hera-37-240.webp",
    "fullWidth": 962,
    "fullSrc": "/assets/opt/villa-hera-37-962.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__38__1925f0b4.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__38__1925f0b4.png",
    "width": 1177,
    "height": 806,
    "widths": [
      480,
      768,
      1177
    ],
    "basePath": "/assets/opt/project-plate-38",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-38-240.webp",
    "fullWidth": 1177,
    "fullSrc": "/assets/opt/project-plate-38-1177.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__38__58df7e4e.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__38__58df7e4e.png",
    "width": 959,
    "height": 542,
    "widths": [
      480,
      768,
      959
    ],
    "basePath": "/assets/opt/villa-hera-38",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hera-38-240.webp",
    "fullWidth": 959,
    "fullSrc": "/assets/opt/villa-hera-38-959.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__39__c3ea4561.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__39__c3ea4561.png",
    "width": 744,
    "height": 419,
    "widths": [
      480,
      744
    ],
    "basePath": "/assets/opt/project-plate-39",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-39-240.webp",
    "fullWidth": 744,
    "fullSrc": "/assets/opt/project-plate-39-744.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__39__ffeb4246.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__39__ffeb4246.png",
    "width": 959,
    "height": 539,
    "widths": [
      480,
      768,
      959
    ],
    "basePath": "/assets/opt/villa-hera-39",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hera-39-240.webp",
    "fullWidth": 959,
    "fullSrc": "/assets/opt/villa-hera-39-959.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__3__5e463663.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__3__5e463663.png",
    "width": 826,
    "height": 566,
    "widths": [
      480,
      768,
      826
    ],
    "basePath": "/assets/opt/project-plate-3",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-3-240.webp",
    "fullWidth": 826,
    "fullSrc": "/assets/opt/project-plate-3-826.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__40__33fa9cd4.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__40__33fa9cd4.png",
    "width": 606,
    "height": 1076,
    "widths": [
      480,
      606
    ],
    "basePath": "/assets/opt/project-plate-40",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-40-240.webp",
    "fullWidth": 606,
    "fullSrc": "/assets/opt/project-plate-40-606.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__40__8a54b49e.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__40__8a54b49e.png",
    "width": 962,
    "height": 539,
    "widths": [
      480,
      768,
      962
    ],
    "basePath": "/assets/opt/villa-hera-40",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hera-40-240.webp",
    "fullWidth": 962,
    "fullSrc": "/assets/opt/villa-hera-40-962.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__41__9f42cb24.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__41__9f42cb24.png",
    "width": 1297,
    "height": 768,
    "widths": [
      480,
      768,
      1200,
      1297
    ],
    "basePath": "/assets/opt/villa-demeter-41",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-demeter-41-240.webp",
    "fullWidth": 1297,
    "fullSrc": "/assets/opt/villa-demeter-41-1297.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__41__ed79b38b.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__41__ed79b38b.png",
    "width": 607,
    "height": 1078,
    "widths": [
      480,
      607
    ],
    "basePath": "/assets/opt/project-plate-41",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-41-240.webp",
    "fullWidth": 607,
    "fullSrc": "/assets/opt/project-plate-41-607.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__42__1f211873.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__42__1f211873.png",
    "width": 705,
    "height": 1176,
    "widths": [
      480,
      705
    ],
    "basePath": "/assets/opt/project-plate-42",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-42-240.webp",
    "fullWidth": 705,
    "fullSrc": "/assets/opt/project-plate-42-705.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__42__83aa21f5.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__42__83aa21f5.png",
    "width": 905,
    "height": 540,
    "widths": [
      480,
      768,
      905
    ],
    "basePath": "/assets/opt/villa-demeter-42",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-demeter-42-240.webp",
    "fullWidth": 905,
    "fullSrc": "/assets/opt/villa-demeter-42-905.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__48__c273a63a.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__48__c273a63a.png",
    "width": 1038,
    "height": 540,
    "widths": [
      480,
      768,
      1038
    ],
    "basePath": "/assets/opt/villa-demeter-48",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-demeter-48-240.webp",
    "fullWidth": 1038,
    "fullSrc": "/assets/opt/villa-demeter-48-1038.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__49__95d18c41.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__49__95d18c41.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-demeter-49",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-demeter-49-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-demeter-49-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__4__82f69eed.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__4__82f69eed.png",
    "width": 1095,
    "height": 1080,
    "widths": [
      480,
      768,
      1095
    ],
    "basePath": "/assets/opt/project-plate-4",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-4-240.webp",
    "fullWidth": 1095,
    "fullSrc": "/assets/opt/project-plate-4-1095.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__50__8941ea4f.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__50__8941ea4f.png",
    "width": 1082,
    "height": 540,
    "widths": [
      480,
      768,
      1082
    ],
    "basePath": "/assets/opt/villa-demeter-50",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-demeter-50-240.webp",
    "fullWidth": 1082,
    "fullSrc": "/assets/opt/villa-demeter-50-1082.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__51__d1687d98.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__51__d1687d98.png",
    "width": 1920,
    "height": 312,
    "widths": [
      480,
      768,
      1200,
      1920
    ],
    "basePath": "/assets/opt/villa-demeter-51",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-demeter-51-240.webp",
    "fullWidth": 1920,
    "fullSrc": "/assets/opt/villa-demeter-51-1920.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__52__aba5c2f9.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__52__aba5c2f9.png",
    "width": 1304,
    "height": 795,
    "widths": [
      480,
      768,
      1200,
      1304
    ],
    "basePath": "/assets/opt/villa-hestia-52",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hestia-52-240.webp",
    "fullWidth": 1304,
    "fullSrc": "/assets/opt/villa-hestia-52-1304.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__53__0613b330.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__53__0613b330.png",
    "width": 963,
    "height": 539,
    "widths": [
      480,
      768,
      963
    ],
    "basePath": "/assets/opt/villa-hestia-53",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hestia-53-240.webp",
    "fullWidth": 963,
    "fullSrc": "/assets/opt/villa-hestia-53-963.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__54__1d87d3d7.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__54__1d87d3d7.png",
    "width": 958,
    "height": 539,
    "widths": [
      480,
      768,
      958
    ],
    "basePath": "/assets/opt/villa-hestia-54",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hestia-54-240.webp",
    "fullWidth": 958,
    "fullSrc": "/assets/opt/villa-hestia-54-958.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__55__fcb25b83.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__55__fcb25b83.png",
    "width": 963,
    "height": 539,
    "widths": [
      480,
      768,
      963
    ],
    "basePath": "/assets/opt/villa-hestia-55",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hestia-55-240.webp",
    "fullWidth": 963,
    "fullSrc": "/assets/opt/villa-hestia-55-963.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__56__f50c6bf2.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__56__f50c6bf2.png",
    "width": 958,
    "height": 539,
    "widths": [
      480,
      768,
      958
    ],
    "basePath": "/assets/opt/villa-hestia-56",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hestia-56-240.webp",
    "fullWidth": 958,
    "fullSrc": "/assets/opt/villa-hestia-56-958.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__57__b626222c.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__57__b626222c.png",
    "width": 1304,
    "height": 791,
    "widths": [
      480,
      768,
      1200,
      1304
    ],
    "basePath": "/assets/opt/villa-ares-57",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-ares-57-240.webp",
    "fullWidth": 1304,
    "fullSrc": "/assets/opt/villa-ares-57-1304.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__58__a7fd894a.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__58__a7fd894a.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-ares-58",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-ares-58-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-ares-58-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__59__43460c63.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__59__43460c63.png",
    "width": 960,
    "height": 586,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-ares-59",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-ares-59-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-ares-59-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__5__c1dd513f.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__5__c1dd513f.png",
    "width": 1184,
    "height": 666,
    "widths": [
      480,
      768,
      1184
    ],
    "basePath": "/assets/opt/project-plate-5",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-5-240.webp",
    "fullWidth": 1184,
    "fullSrc": "/assets/opt/project-plate-5-1184.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__60__2005e756.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__60__2005e756.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-ares-60",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-ares-60-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-ares-60-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__61__5f55ecfa.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__61__5f55ecfa.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-ares-61",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-ares-61-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-ares-61-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__62__344870e6.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__62__344870e6.png",
    "width": 1920,
    "height": 285,
    "widths": [
      480,
      768,
      1200,
      1920
    ],
    "basePath": "/assets/opt/villa-ares-62",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-ares-62-240.webp",
    "fullWidth": 1920,
    "fullSrc": "/assets/opt/villa-ares-62-1920.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__63__d12d2bab.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__63__d12d2bab.png",
    "width": 622,
    "height": 540,
    "widths": [
      480,
      622
    ],
    "basePath": "/assets/opt/villa-ares-63",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-ares-63-240.webp",
    "fullWidth": 622,
    "fullSrc": "/assets/opt/villa-ares-63-622.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__64__0bb1ac53.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__64__0bb1ac53.png",
    "width": 450,
    "height": 540,
    "widths": [
      450
    ],
    "basePath": "/assets/opt/villa-ares-64",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-ares-64-240.webp",
    "fullWidth": 450,
    "fullSrc": "/assets/opt/villa-ares-64-450.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__65__bac78867.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__65__bac78867.png",
    "width": 967,
    "height": 540,
    "widths": [
      480,
      768,
      967
    ],
    "basePath": "/assets/opt/villa-ares-65",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-ares-65-240.webp",
    "fullWidth": 967,
    "fullSrc": "/assets/opt/villa-ares-65-967.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__66__dba5670f.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__66__dba5670f.png",
    "width": 591,
    "height": 540,
    "widths": [
      480,
      591
    ],
    "basePath": "/assets/opt/villa-ares-66",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-ares-66-240.webp",
    "fullWidth": 591,
    "fullSrc": "/assets/opt/villa-ares-66-591.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__67__3a3f45a9.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__67__3a3f45a9.png",
    "width": 474,
    "height": 540,
    "widths": [
      474
    ],
    "basePath": "/assets/opt/villa-ares-67",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-ares-67-240.webp",
    "fullWidth": 474,
    "fullSrc": "/assets/opt/villa-ares-67-474.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__68__a9968db9.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__68__a9968db9.png",
    "width": 480,
    "height": 1080,
    "widths": [
      480
    ],
    "basePath": "/assets/opt/villa-ares-68",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-ares-68-240.webp",
    "fullWidth": 480,
    "fullSrc": "/assets/opt/villa-ares-68-480.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__69__20dd2c3a.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__69__20dd2c3a.png",
    "width": 1304,
    "height": 791,
    "widths": [
      480,
      768,
      1200,
      1304
    ],
    "basePath": "/assets/opt/villa-hebe-69",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hebe-69-240.webp",
    "fullWidth": 1304,
    "fullSrc": "/assets/opt/villa-hebe-69-1304.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__6__1e926579.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__6__1e926579.png",
    "width": 737,
    "height": 415,
    "widths": [
      480,
      737
    ],
    "basePath": "/assets/opt/project-plate-6",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-6-240.webp",
    "fullWidth": 737,
    "fullSrc": "/assets/opt/project-plate-6-737.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__70__0526ec13.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__70__0526ec13.png",
    "width": 963,
    "height": 539,
    "widths": [
      480,
      768,
      963
    ],
    "basePath": "/assets/opt/villa-hebe-70",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hebe-70-240.webp",
    "fullWidth": 963,
    "fullSrc": "/assets/opt/villa-hebe-70-963.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__71__6327184f.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__71__6327184f.png",
    "width": 958,
    "height": 539,
    "widths": [
      480,
      768,
      958
    ],
    "basePath": "/assets/opt/villa-hebe-71",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hebe-71-240.webp",
    "fullWidth": 958,
    "fullSrc": "/assets/opt/villa-hebe-71-958.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__72__83a0099c.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__72__83a0099c.png",
    "width": 963,
    "height": 542,
    "widths": [
      480,
      768,
      963
    ],
    "basePath": "/assets/opt/villa-hebe-72",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hebe-72-240.webp",
    "fullWidth": 963,
    "fullSrc": "/assets/opt/villa-hebe-72-963.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__73__403cce61.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__73__403cce61.png",
    "width": 958,
    "height": 539,
    "widths": [
      480,
      768,
      958
    ],
    "basePath": "/assets/opt/villa-hebe-73",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-hebe-73-240.webp",
    "fullWidth": 958,
    "fullSrc": "/assets/opt/villa-hebe-73-958.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__74__5aee2890.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__74__5aee2890.png",
    "width": 1304,
    "height": 694,
    "widths": [
      480,
      768,
      1200,
      1304
    ],
    "basePath": "/assets/opt/villa-persephone-74",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-persephone-74-240.webp",
    "fullWidth": 1304,
    "fullSrc": "/assets/opt/villa-persephone-74-1304.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__75__4f024f52.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__75__4f024f52.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-persephone-75",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-persephone-75-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-persephone-75-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__76__b942235d.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__76__b942235d.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-persephone-76",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-persephone-76-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-persephone-76-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__77__782610ba.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__77__782610ba.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-persephone-77",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-persephone-77-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-persephone-77-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__78__969fef58.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__78__969fef58.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-persephone-78",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-persephone-78-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-persephone-78-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__79__cc13a394.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__79__cc13a394.png",
    "width": 1920,
    "height": 382,
    "widths": [
      480,
      768,
      1200,
      1920
    ],
    "basePath": "/assets/opt/villa-persephone-79",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-persephone-79-240.webp",
    "fullWidth": 1920,
    "fullSrc": "/assets/opt/villa-persephone-79-1920.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__7__6b2f18d0.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__7__6b2f18d0.png",
    "width": 365,
    "height": 511,
    "widths": [
      365
    ],
    "basePath": "/assets/opt/project-plate-7",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-7-240.webp",
    "fullWidth": 365,
    "fullSrc": "/assets/opt/project-plate-7-365.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__80__401c4c57.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__80__401c4c57.png",
    "width": 1276,
    "height": 801,
    "widths": [
      480,
      768,
      1200,
      1276
    ],
    "basePath": "/assets/opt/villa-dionysos-80",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-dionysos-80-240.webp",
    "fullWidth": 1276,
    "fullSrc": "/assets/opt/villa-dionysos-80-1276.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__81__bf5049cc.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__81__bf5049cc.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-dionysos-81",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-dionysos-81-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-dionysos-81-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__82__6397233a.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__82__6397233a.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-dionysos-82",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-dionysos-82-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-dionysos-82-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__83__9e39375a.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__83__9e39375a.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-dionysos-83",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-dionysos-83-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-dionysos-83-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__84__72612400.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__84__72612400.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-dionysos-84",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-dionysos-84-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-dionysos-84-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__85__89934660.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__85__89934660.png",
    "width": 1235,
    "height": 1084,
    "widths": [
      480,
      768,
      1200,
      1235
    ],
    "basePath": "/assets/opt/villa-aphrodite-85",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-aphrodite-85-240.webp",
    "fullWidth": 1235,
    "fullSrc": "/assets/opt/villa-aphrodite-85-1235.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__86__40fc219b.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__86__40fc219b.png",
    "width": 960,
    "height": 960,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-aphrodite-86",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-aphrodite-86-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-aphrodite-86-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__87__8f286b69.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__87__8f286b69.png",
    "width": 960,
    "height": 960,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-aphrodite-87",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-aphrodite-87-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-aphrodite-87-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__8__aacc25d9.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__8__aacc25d9.png",
    "width": 676,
    "height": 507,
    "widths": [
      480,
      676
    ],
    "basePath": "/assets/opt/project-plate-8",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-8-240.webp",
    "fullWidth": 676,
    "fullSrc": "/assets/opt/project-plate-8-676.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__92__3006671e.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__92__3006671e.png",
    "width": 1235,
    "height": 879,
    "widths": [
      480,
      768,
      1200,
      1235
    ],
    "basePath": "/assets/opt/villa-rhea-92",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-rhea-92-240.webp",
    "fullWidth": 1235,
    "fullSrc": "/assets/opt/villa-rhea-92-1235.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__93__e4d636b1.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__93__e4d636b1.png",
    "width": 747,
    "height": 705,
    "widths": [
      480,
      747
    ],
    "basePath": "/assets/opt/villa-rhea-93",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-rhea-93-240.webp",
    "fullWidth": 747,
    "fullSrc": "/assets/opt/villa-rhea-93-747.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__94__e3afe7cf.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__94__e3afe7cf.png",
    "width": 587,
    "height": 705,
    "widths": [
      480,
      587
    ],
    "basePath": "/assets/opt/villa-rhea-94",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-rhea-94-240.webp",
    "fullWidth": 587,
    "fullSrc": "/assets/opt/villa-rhea-94-587.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__95__e35b0df9.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__95__e35b0df9.png",
    "width": 587,
    "height": 705,
    "widths": [
      480,
      587
    ],
    "basePath": "/assets/opt/villa-rhea-95",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-rhea-95-240.webp",
    "fullWidth": 587,
    "fullSrc": "/assets/opt/villa-rhea-95-587.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__96__1ca1fcee.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__96__1ca1fcee.png",
    "width": 1187,
    "height": 709,
    "widths": [
      480,
      768,
      1187
    ],
    "basePath": "/assets/opt/villa-jason-96",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-jason-96-240.webp",
    "fullWidth": 1187,
    "fullSrc": "/assets/opt/villa-jason-96-1187.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__97__cbab9d66.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__97__cbab9d66.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-jason-97",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-jason-97-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-jason-97-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__98__6d06ef96.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__98__6d06ef96.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-jason-98",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-jason-98-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-jason-98-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__99__a986bde5.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__99__a986bde5.png",
    "width": 960,
    "height": 540,
    "widths": [
      480,
      768,
      960
    ],
    "basePath": "/assets/opt/villa-jason-99",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/villa-jason-99-240.webp",
    "fullWidth": 960,
    "fullSrc": "/assets/opt/villa-jason-99-960.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__9__a2c1019e.png": {
    "sourcePath": "/assets/aistudio/Yassine_Mseddi_Architecte_Pr_sentation__9__a2c1019e.png",
    "width": 689,
    "height": 507,
    "widths": [
      480,
      689
    ],
    "basePath": "/assets/opt/project-plate-9",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/project-plate-9-240.webp",
    "fullWidth": 689,
    "fullSrc": "/assets/opt/project-plate-9-689.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/complexe-industriel-01.png": {
    "sourcePath": "/assets/aistudio/complexe-industriel-01.png",
    "width": 1188,
    "height": 784,
    "widths": [
      480,
      768,
      1188
    ],
    "basePath": "/assets/opt/complexe-industriel-01",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/complexe-industriel-01-240.webp",
    "fullWidth": 1188,
    "fullSrc": "/assets/opt/complexe-industriel-01-1188.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/complexe-industriel-02.png": {
    "sourcePath": "/assets/aistudio/complexe-industriel-02.png",
    "width": 901,
    "height": 507,
    "widths": [
      480,
      768,
      901
    ],
    "basePath": "/assets/opt/complexe-industriel-02",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/complexe-industriel-02-240.webp",
    "fullWidth": 901,
    "fullSrc": "/assets/opt/complexe-industriel-02-901.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/complexe-industriel-03.png": {
    "sourcePath": "/assets/aistudio/complexe-industriel-03.png",
    "width": 1020,
    "height": 512,
    "widths": [
      480,
      768,
      1020
    ],
    "basePath": "/assets/opt/complexe-industriel-03",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/complexe-industriel-03-240.webp",
    "fullWidth": 1020,
    "fullSrc": "/assets/opt/complexe-industriel-03-1020.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/complexe-industriel-04.png": {
    "sourcePath": "/assets/aistudio/complexe-industriel-04.png",
    "width": 901,
    "height": 574,
    "widths": [
      480,
      768,
      901
    ],
    "basePath": "/assets/opt/complexe-industriel-04",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/complexe-industriel-04-240.webp",
    "fullWidth": 901,
    "fullSrc": "/assets/opt/complexe-industriel-04-901.webp",
    "avif": false,
    "webp": true
  },
  "/assets/aistudio/complexe-industriel-05.png": {
    "sourcePath": "/assets/aistudio/complexe-industriel-05.png",
    "width": 1020,
    "height": 574,
    "widths": [
      480,
      768,
      1020
    ],
    "basePath": "/assets/opt/complexe-industriel-05",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/complexe-industriel-05-240.webp",
    "fullWidth": 1020,
    "fullSrc": "/assets/opt/complexe-industriel-05-1020.webp",
    "avif": false,
    "webp": true
  },
  "/assets/team/mariem-kachour.png": {
    "sourcePath": "/assets/team/mariem-kachour.png",
    "width": 232,
    "height": 236,
    "widths": [
      232
    ],
    "basePath": "/assets/opt/team-mariem-kachour",
    "thumbWidth": null,
    "thumbSrc": null,
    "fullWidth": 232,
    "fullSrc": "/assets/opt/team-mariem-kachour-232.webp",
    "avif": false,
    "webp": true
  },
  "/assets/team/mohamed-ali-dammak.png": {
    "sourcePath": "/assets/team/mohamed-ali-dammak.png",
    "width": 232,
    "height": 236,
    "widths": [
      232
    ],
    "basePath": "/assets/opt/team-mohamed-ali-dammak",
    "thumbWidth": null,
    "thumbSrc": null,
    "fullWidth": 232,
    "fullSrc": "/assets/opt/team-mohamed-ali-dammak-232.webp",
    "avif": false,
    "webp": true
  },
  "/assets/team/tayma-smaoui.png": {
    "sourcePath": "/assets/team/tayma-smaoui.png",
    "width": 232,
    "height": 236,
    "widths": [
      232
    ],
    "basePath": "/assets/opt/team-tayma-smaoui",
    "thumbWidth": null,
    "thumbSrc": null,
    "fullWidth": 232,
    "fullSrc": "/assets/opt/team-tayma-smaoui-232.webp",
    "avif": false,
    "webp": true
  },
  "/assets/team/yasmine-charfi.png": {
    "sourcePath": "/assets/team/yasmine-charfi.png",
    "width": 232,
    "height": 236,
    "widths": [
      232
    ],
    "basePath": "/assets/opt/team-yasmine-charfi",
    "thumbWidth": null,
    "thumbSrc": null,
    "fullWidth": 232,
    "fullSrc": "/assets/opt/team-yasmine-charfi-232.webp",
    "avif": false,
    "webp": true
  },
  "/assets/team/yassine-mseddi.png": {
    "sourcePath": "/assets/team/yassine-mseddi.png",
    "width": 232,
    "height": 236,
    "widths": [
      232
    ],
    "basePath": "/assets/opt/team-yassine-mseddi",
    "thumbWidth": null,
    "thumbSrc": null,
    "fullWidth": 232,
    "fullSrc": "/assets/opt/team-yassine-mseddi-232.webp",
    "avif": false,
    "webp": true
  }
};
