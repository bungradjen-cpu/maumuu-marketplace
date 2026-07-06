/*
  MauMuu product data is intentionally centralized here.

  Image replacement guide:
  1. Current site uses optimized local files in /assets/images.
  2. To use Google Drive direct images later, replace any `src: localAsset("...")`
     with `src: driveImage("GOOGLE_DRIVE_FILE_ID")`.
  3. Direct image template requested in the brief:
     https://lh3.googleusercontent.com/d/[FILE_ID]
  4. Keep `driveImageIds` on each product as a reference to the original files
     from the "Maumuu Aset" Drive folder.
*/

const localAsset = (path) => `assets/images/${path}`;
const driveImage = (fileId) => `https://lh3.googleusercontent.com/d/${fileId}`;

window.MAUMUU_CONFIG = {
  brand: "MauMuu",
  whatsappFallback: "https://wa.link/pcxsq6",
  checkoutLinks: {
    "one-set": "https://wa.link/pcxsq6",
    tunik: "https://wa.link/xx5p5k",
    gamis: "https://wa.link/wj3err",
  },
  whatsappPhone: "",
  sizeLabel: "All Size (LD 100-120 cm)",
  sizeDetail: "All Size (Fit from S to XL) | Lingkar Dada (LD): 100 - 120 cm | Panjang Baju (PB): 140 cm",
  weightBadge: "Cocok untuk BB 45 kg - 78 kg",
  material: "Premium Santorini Semi Sutra",
  materialShort: "Santorini Semi Sutra",
  fabricCopy: "Glossy, flowy, adem, elegant, dan ironless.",
};

window.MAUMUU_CATEGORIES = [
  {
    slug: "one-set",
    label: "ONE SET",
    title: "One Set",
    folderId: "1hz7XEu5Xi6kzznXhWg_LwoR6AtWAovn2",
    cover: localAsset("one-set/tiedie-02.webp"),
    driveCoverId: "1_VuQG-MtrhQYhe_ylEJGOUY9u8vqsIYm",
    description: "Set atasan dan bawahan yang praktis untuk aktivitas harian.",
  },
  {
    slug: "tunik",
    label: "TUNIK",
    title: "Tunik",
    folderId: "1MLna_SWJml2iQOxEZTbC8k1qZ4T1jViR",
    cover: localAsset("tunik/garis-samping-01.webp"),
    driveCoverId: "1xEpo54J8z9bLoIIQ3zLo8-GoLxXQwfRv",
    description: "Mapped dari folder Semi Rok karena Drive belum punya folder Tunik eksplisit.",
  },
  {
    slug: "gamis",
    label: "GAMIS",
    title: "Gamis",
    folderId: "1a-sx76FgmAsYr0Q5bKpFcwAnRbyC3lng",
    cover: localAsset("gamis/mawar-01.webp"),
    driveCoverId: "1O6_Sjt98HhIkbAluzPL2cAjPrv9mDeAs",
    description: "Gamis santun dengan motif visual yang jelas dan elegan.",
  },
];

window.MAUMUU_PRODUCTS = [
  {
    id: "one-set-tiedie-pastel",
    title: "One Set Tiedie Pastel",
    category: "one-set",
    price: 335000,
    motif: "Pastel Cream",
    folderLabel: "OneSet Tiedie",
    folderId: "1Z-ynX_nid8Rx0-xHKlNTFQpz6vk4Ry1B",
    swatches: ["#ead6c7", "#b7d1c8", "#f2e9d9"],
    images: [
      { src: localAsset("one-set/tiedie-01.webp"), id: "1X38dxry-2xU1D51ubZRI3GbkBTVl5CYf", alt: "One Set Tiedie Pastel tampak depan" },
      { src: localAsset("one-set/tiedie-02.webp"), id: "1_VuQG-MtrhQYhe_ylEJGOUY9u8vqsIYm", alt: "One Set Tiedie Pastel variasi cream" },
      { src: localAsset("one-set/tiedie-06.webp"), id: "1Qn6Pgz71epi-7XSz0NupZKSNOHJCKO35", alt: "One Set Tiedie Pastel variasi biru" },
    ],
    driveImageIds: ["1X38dxry-2xU1D51ubZRI3GbkBTVl5CYf", "1_VuQG-MtrhQYhe_ylEJGOUY9u8vqsIYm", "1Qn6Pgz71epi-7XSz0NupZKSNOHJCKO35"],
  },
  {
    id: "one-set-tiedie-sage",
    title: "One Set Tiedie Sage",
    category: "one-set",
    price: 335000,
    motif: "Sage Pink",
    folderLabel: "OneSet Tiedie",
    folderId: "1Z-ynX_nid8Rx0-xHKlNTFQpz6vk4Ry1B",
    swatches: ["#a9c1b4", "#e6b5c4", "#fff4e5"],
    images: [
      { src: localAsset("one-set/tiedie-03.webp"), id: "1ZW8_hg37dpysF3SJAMP5_hhDh1dINIr_", alt: "One Set Tiedie Sage Pink" },
      { src: localAsset("one-set/tiedie-04.webp"), id: "1MJJ1dCWTcfXtLd2NHQKnR7zhQ0DtxN5z", alt: "One Set Tiedie Sage variasi pink" },
      { src: localAsset("one-set/tiedie-07.webp"), id: "1Qn6Pgz71epi-7XSz0NupZKSNOHJCKO35", alt: "One Set Tiedie Sage variasi hijau" },
    ],
    driveImageIds: ["1ZW8_hg37dpysF3SJAMP5_hhDh1dINIr_", "1MJJ1dCWTcfXtLd2NHQKnR7zhQ0DtxN5z", "1Qn6Pgz71epi-7XSz0NupZKSNOHJCKO35"],
  },
  {
    id: "one-set-tiedie-dust-blue",
    title: "One Set Tiedie Dust Blue",
    category: "one-set",
    price: 335000,
    motif: "Dust Blue",
    folderLabel: "OneSet Tiedie",
    folderId: "1Z-ynX_nid8Rx0-xHKlNTFQpz6vk4Ry1B",
    swatches: ["#94b6bc", "#f2cdbc", "#ded8ca"],
    images: [
      { src: localAsset("one-set/tiedie-06.webp"), id: "1Qn6Pgz71epi-7XSz0NupZKSNOHJCKO35", alt: "One Set Tiedie Dust Blue" },
      { src: localAsset("one-set/tiedie-05.webp"), id: "14T-YR8qDs1Q9Q5FkDdxGB2SeXVGNPxsl", alt: "One Set Tiedie Dust Blue variasi soft" },
      { src: localAsset("one-set/tiedie-02.webp"), id: "1_VuQG-MtrhQYhe_ylEJGOUY9u8vqsIYm", alt: "One Set Tiedie Dust Blue variasi cream" },
    ],
    driveImageIds: ["1Qn6Pgz71epi-7XSz0NupZKSNOHJCKO35", "14T-YR8qDs1Q9Q5FkDdxGB2SeXVGNPxsl", "1_VuQG-MtrhQYhe_ylEJGOUY9u8vqsIYm"],
  },
  {
    id: "one-set-tiedie-soft-olive",
    title: "One Set Tiedie Soft Olive",
    category: "one-set",
    price: 335000,
    motif: "Soft Olive",
    folderLabel: "OneSet Tiedie",
    folderId: "1Z-ynX_nid8Rx0-xHKlNTFQpz6vk4Ry1B",
    swatches: ["#b8c0a9", "#f7efe3", "#d9c8b8"],
    images: [
      { src: localAsset("one-set/tiedie-07.webp"), id: "1Qn6Pgz71epi-7XSz0NupZKSNOHJCKO35", alt: "One Set Tiedie Soft Olive" },
      { src: localAsset("one-set/tiedie-05.webp"), id: "14T-YR8qDs1Q9Q5FkDdxGB2SeXVGNPxsl", alt: "One Set Tiedie Soft Olive detail motif" },
      { src: localAsset("one-set/tiedie-03.webp"), id: "1ZW8_hg37dpysF3SJAMP5_hhDh1dINIr_", alt: "One Set Tiedie Soft Olive variasi" },
    ],
    driveImageIds: ["1Qn6Pgz71epi-7XSz0NupZKSNOHJCKO35", "14T-YR8qDs1Q9Q5FkDdxGB2SeXVGNPxsl", "1ZW8_hg37dpysF3SJAMP5_hhDh1dINIr_"],
  },
  {
    id: "tunik-garis-samping",
    title: "Tunik Semi Rok Garis Samping",
    category: "tunik",
    price: 315000,
    motif: "Garis Samping",
    folderLabel: "Semi Rok garis Samping",
    folderId: "1Yy4Ebz-NvFL0sbGQ_EKd1tP54sRpC3qR",
    swatches: ["#d8c0b7", "#929b88", "#f4eadf"],
    images: [
      { src: localAsset("tunik/garis-samping-01.webp"), id: "1xEpo54J8z9bLoIIQ3zLo8-GoLxXQwfRv", alt: "Tunik Semi Rok Garis Samping" },
      { src: localAsset("tunik/garis-samping-02.webp"), id: "10_qEU0HKe3IsATHb3UBltXfMg0TfVec6", alt: "Tunik Semi Rok Garis Samping variasi" },
      { src: localAsset("tunik/garis-samping-03.webp"), id: "1xxGHGeqHQytYs99s889lnqlH-iUqlg3D", alt: "Tunik Semi Rok Garis Samping detail motif" },
    ],
    driveImageIds: ["1xEpo54J8z9bLoIIQ3zLo8-GoLxXQwfRv", "10_qEU0HKe3IsATHb3UBltXfMg0TfVec6", "1xxGHGeqHQytYs99s889lnqlH-iUqlg3D"],
  },
  {
    id: "tunik-abstrak",
    title: "Tunik Semi Rok Abstrak",
    category: "tunik",
    price: 315000,
    motif: "Abstrak",
    folderLabel: "semi rok abstrak",
    folderId: "1N5pDVliVCOj-pD5WdFaueS4CD6btfsvX",
    swatches: ["#e8d7c6", "#87958b", "#c1b8a5"],
    images: [
      { src: localAsset("tunik/abstrak-01.webp"), id: "1dSBiwCXOfiBLULBZ6YHDiP8oQwra5fyz", alt: "Tunik Semi Rok Abstrak" },
      { src: localAsset("tunik/abstrak-02.webp"), id: "15a4U2ssA6eV-hnB7F328MK5xyFmLuG7K", alt: "Tunik Semi Rok Abstrak variasi" },
      { src: localAsset("tunik/abstrak-03.webp"), id: "1pvClwkyz2Hvlk6o1Uf4dyd9WOF6e1h95", alt: "Tunik Semi Rok Abstrak detail motif" },
    ],
    driveImageIds: ["1dSBiwCXOfiBLULBZ6YHDiP8oQwra5fyz", "15a4U2ssA6eV-hnB7F328MK5xyFmLuG7K", "1pvClwkyz2Hvlk6o1Uf4dyd9WOF6e1h95"],
  },
  {
    id: "tunik-square",
    title: "Tunik Semi Rok Square",
    category: "tunik",
    price: 315000,
    motif: "Square",
    folderLabel: "Semi rok square",
    folderId: "1AkCLx3-kgcMwheSTTA82VomR5LLdK9oe",
    swatches: ["#f0d9c8", "#b3beb8", "#efe8dc"],
    images: [
      { src: localAsset("tunik/square-01.webp"), id: "15SfcY_xfqQ3Bnc6MB8B_gR53UZmeT462", alt: "Tunik Semi Rok Square" },
      { src: localAsset("tunik/square-02.webp"), id: "144Qtc0FuFL7BYbNJvwET0qPyc1k1zLDi", alt: "Tunik Semi Rok Square variasi" },
      { src: localAsset("tunik/square-03.webp"), id: "1IDebx5vhj5APc2O-JTuw36AXM20jma0E", alt: "Tunik Semi Rok Square detail motif" },
    ],
    driveImageIds: ["15SfcY_xfqQ3Bnc6MB8B_gR53UZmeT462", "144Qtc0FuFL7BYbNJvwET0qPyc1k1zLDi", "1IDebx5vhj5APc2O-JTuw36AXM20jma0E"],
  },
  {
    id: "tunik-daru",
    title: "Tunik Semi Rok Daru",
    category: "tunik",
    price: 315000,
    motif: "Daru",
    folderLabel: "semi rok daru",
    folderId: "1sJ9SkkjNjw5AAJxBZ_zrAFTEDPNLRyCw",
    swatches: ["#d7b59f", "#9eada4", "#f2ede6"],
    images: [
      { src: localAsset("tunik/daru-01.webp"), id: "1RY09P_qAnw-WpnFeD6_NZx9XmtgRJa5j", alt: "Tunik Semi Rok Daru" },
      { src: localAsset("tunik/daru-02.webp"), id: "1uZVUuWFm_Gk-PaLcgRMP2tU7-zSp0t0M", alt: "Tunik Semi Rok Daru variasi" },
      { src: localAsset("tunik/daru-03.webp"), id: "1jeQMQ2sErQQ0m1ELToQq7lnrdZEGE-_N", alt: "Tunik Semi Rok Daru detail motif" },
    ],
    driveImageIds: ["1RY09P_qAnw-WpnFeD6_NZx9XmtgRJa5j", "1uZVUuWFm_Gk-PaLcgRMP2tU7-zSp0t0M", "1jeQMQ2sErQQ0m1ELToQq7lnrdZEGE-_N"],
  },
  {
    id: "gamis-mawar",
    title: "Gamis Mawar",
    category: "gamis",
    price: 275500,
    motif: "Mawar",
    folderLabel: "Gamis Mawar",
    folderId: "1LnVIHwq4mORh898bsFZW0Cw6UkIwHRUO",
    swatches: ["#e7c2bb", "#c7d7c9", "#f8efdf"],
    images: [
      { src: localAsset("gamis/mawar-01.webp"), id: "1O6_Sjt98HhIkbAluzPL2cAjPrv9mDeAs", alt: "Gamis Mawar" },
      { src: localAsset("gamis/mawar-02.webp"), id: "1X--J5e5K7UsANJK8DpBcY0u9jGWGVi7-", alt: "Gamis Mawar variasi" },
      { src: localAsset("gamis/mawar-03.webp"), id: "1BiWIPnDny3PBEF6SwFQt6HKRQkNzagwj", alt: "Gamis Mawar detail motif" },
    ],
    driveImageIds: ["1O6_Sjt98HhIkbAluzPL2cAjPrv9mDeAs", "1X--J5e5K7UsANJK8DpBcY0u9jGWGVi7-", "1BiWIPnDny3PBEF6SwFQt6HKRQkNzagwj"],
  },
  {
    id: "gamis-salur",
    title: "Gamis Salur",
    category: "gamis",
    price: 275500,
    motif: "Salur",
    folderLabel: "Gamis Salur",
    folderId: "1HHwK2ONYaQ4FIKWndmAsEPlXY9w1PBGl",
    swatches: ["#d5c2aa", "#9a8e7d", "#f1eadc"],
    images: [
      { src: localAsset("gamis/salur-01.webp"), id: "1baPjFc5UnTWI1FGj9YW6bolf3FyHQeqT", alt: "Gamis Salur" },
      { src: localAsset("gamis/salur-02.webp"), id: "1Jg5KZgOMH3ztRQVxeS1PaS-idZvynaSW", alt: "Gamis Salur variasi" },
      { src: localAsset("gamis/salur-03.webp"), id: "1IKOyvMk84BDlGozpRo-oB9fuvThbK6_R", alt: "Gamis Salur detail motif" },
    ],
    driveImageIds: ["1baPjFc5UnTWI1FGj9YW6bolf3FyHQeqT", "1Jg5KZgOMH3ztRQVxeS1PaS-idZvynaSW", "1IKOyvMk84BDlGozpRo-oB9fuvThbK6_R"],
  },
  {
    id: "gamis-polkadot",
    title: "Gamis Polkadot",
    category: "gamis",
    price: 275500,
    motif: "Polkadot",
    folderLabel: "Gamis Polkadot",
    folderId: "1DRJ4E_poQjHK-GA1n5OpdUEDLx7exx66",
    swatches: ["#d1b59d", "#efe3d3", "#a2a895"],
    images: [
      { src: localAsset("gamis/polkadot-01.webp"), id: "1pwbV02Jr7NYHW2jvM1cd3c196iMJP5Fy", alt: "Gamis Polkadot" },
      { src: localAsset("gamis/polkadot-02.webp"), id: "1dj4QHsIaxQcLYUKCewVAvyaqQp8JDCP2", alt: "Gamis Polkadot variasi" },
      { src: localAsset("gamis/polkadot-03.webp"), id: "1IOMP5drazfi5ARUFLGHuNAOvKksy32lO", alt: "Gamis Polkadot detail motif" },
    ],
    driveImageIds: ["1pwbV02Jr7NYHW2jvM1cd3c196iMJP5Fy", "1dj4QHsIaxQcLYUKCewVAvyaqQp8JDCP2", "1IOMP5drazfi5ARUFLGHuNAOvKksy32lO"],
  },
  {
    id: "gamis-triwarna-busui",
    title: "Gamis Triwarna Busui",
    category: "gamis",
    price: 275500,
    motif: "Triwarna",
    folderLabel: "gamis triwarna (Busui Friendly)",
    folderId: "1ul7g_FowEX_hRJdPd58L0m3RLvL_pqXF",
    swatches: ["#f2dcc6", "#9baaa2", "#d4b49a"],
    images: [
      { src: localAsset("gamis/triwarnabusui-01.webp"), id: "1u6fwZhP4kMvcsea24X2Yb693CcetDVju", alt: "Gamis Triwarna Busui" },
      { src: localAsset("gamis/triwarnabusui-02.webp"), id: "1vRJnjrJxwxTHM-VnInDMsu9FIwa85oy6", alt: "Gamis Triwarna Busui variasi" },
      { src: localAsset("gamis/triwarnabusui-03.webp"), id: "1w-vCV5DRQ1Vk0_7H12mSyYPCIZ83LSML", alt: "Gamis Triwarna Busui detail motif" },
    ],
    driveImageIds: ["1u6fwZhP4kMvcsea24X2Yb693CcetDVju", "1vRJnjrJxwxTHM-VnInDMsu9FIwa85oy6", "1w-vCV5DRQ1Vk0_7H12mSyYPCIZ83LSML"],
  },
];
