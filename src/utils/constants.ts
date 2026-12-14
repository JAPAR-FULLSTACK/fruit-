// ==================================================
// 1. MENGAMBIL TIPE DATA MAPTHEME
// ==================================================

// Mengambil interface MapTheme dari file types.ts.
// Interface ini digunakan untuk menentukan bentuk data tema map.
import type { MapTheme } from "../game/types";


// ==================================================
// 2. MENENTUKAN UKURAN CANVAS
// ==================================================

// Menentukan lebar area permainan sebesar 800 pixel.
export const CANVAS_WIDTH = 800;

// Menentukan tinggi area permainan sebesar 500 pixel.
export const CANVAS_HEIGHT = 500;

// export digunakan agar variabel ini bisa digunakan
// oleh file TypeScript lainnya.


// ==================================================
// 3. DAFTAR TEMA MAP PERMAINAN
// ==================================================

// MAP_THEMES merupakan array yang menyimpan lima tema map.
// Setiap map memiliki nama dan warna yang berbeda.
// Tipe MapTheme memastikan setiap tema mengikuti struktur yang ditentukan.
export const MAP_THEMES: MapTheme[] = [

  // Map pertama: kebun hijau dengan suasana cerah.
  {
    name: "Green Orchard",
    sky: "#dceccf",
    ground: "#87ad65",
    hill: "#b3cd8d",
    accent: "#527b45"
  },

  // Map kedua: pulau tropis dengan warna laut dan alam.
  {
    name: "Tropical Island",
    sky: "#d8eee9",
    ground: "#83bca9",
    hill: "#a8d3bd",
    accent: "#397c70"
  },

  // Map ketiga: taman dengan suasana musim gugur.
  {
    name: "Autumn Garden",
    sky: "#f3dfc4",
    ground: "#c68c57",
    hill: "#e4b77f",
    accent: "#9d603b"
  },

  // Map keempat: pasar buah dengan suasana malam.
  {
    name: "Night Fruit Market",
    sky: "#34485c",
    ground: "#526d68",
    hill: "#607b79",
    accent: "#e5bd6c"
  },

  // Map kelima: perkebunan dengan suasana matahari terbenam.
  {
    name: "Sunset Farm",
    sky: "#f2c9a6",
    ground: "#a8a06a",
    hill: "#d7a16e",
    accent: "#a85f43"
  }
];


// ==================================================
// 4. DAFTAR WARNA BUAH
// ==================================================

// Array FRUIT_COLORS menyimpan pilihan warna buah.
// Warna ini dapat dipilih secara acak ketika buah muncul.
export const FRUIT_COLORS = [
  "#df5547",
  "#e99c35",
  "#7b9c4b",
  "#d9bd43",
  "#b76c9a"
];


// ==================================================
// 5. MENENTUKAN JUMLAH NYAWA AWAL
// ==================================================

// Pemain memulai permainan dengan 3 nyawa.
export const STARTING_LIVES = 3;


// ==================================================
// 6. MENENTUKAN POIN SETIAP BUAH
// ==================================================

// Setiap buah yang berhasil ditangkap memberikan 10 poin.
export const POINTS_PER_FRUIT = 10;


// ==================================================
// 7. MENENTUKAN POIN UNTUK NAIK LEVEL
// ==================================================

// Setiap mencapai tambahan 50 poin,
// pemain akan naik ke level berikutnya.
export const POINTS_PER_LEVEL = 50;