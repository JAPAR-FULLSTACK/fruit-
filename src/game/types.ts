// ==================================================
// 1. INTERFACE GAMESTATS
// ==================================================

// Interface GameStats digunakan untuk menentukan
// struktur data informasi permainan yang ditampilkan
// kepada pemain, seperti skor, level, nyawa, dan nama map.
export interface GameStats {

  // Menyimpan jumlah skor yang diperoleh pemain.
  // Tipe number digunakan karena skor berupa angka.
  score: number;

  // Menyimpan level permainan saat ini.
  level: number;

  // Menyimpan jumlah nyawa pemain.
  lives: number;

  // Menyimpan nama map yang sedang digunakan.
  // Tipe string digunakan karena nama map berupa teks.
  mapName: string;
}


// ==================================================
// 2. INTERFACE MAPTHEME
// ==================================================

// Interface MapTheme digunakan untuk menentukan
// struktur data setiap tema map dalam permainan.
// Setiap map memiliki nama dan beberapa warna.
export interface MapTheme {

  // Nama atau identitas map.
  name: string;

  // Warna langit pada map.
  sky: string;

  // Warna tanah pada map.
  ground: string;

  // Warna bukit pada map.
  hill: string;

  // Warna aksen untuk objek hiasan seperti
  // matahari dan daun pohon.
  accent: string;
}