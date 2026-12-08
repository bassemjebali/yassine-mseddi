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
  "/src/assets/images/hero_mediterranean_villa_1795872421996.jpg": {
    "sourcePath": "/src/assets/images/hero_mediterranean_villa_1795872421996.jpg",
    "width": 1376,
    "height": 768,
    "widths": [
      480,
      768,
      1200,
      1376
    ],
    "basePath": "/assets/opt/hero-mediterranean-villa",
    "thumbWidth": 240,
    "thumbSrc": "/assets/opt/hero-mediterranean-villa-240.webp",
    "fullWidth": 1376,
    "fullSrc": "/assets/opt/hero-mediterranean-villa-1376.webp",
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
