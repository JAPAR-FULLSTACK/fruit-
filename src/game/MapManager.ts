// ==================================================
// 1. IMPORT FILE YANG DIBUTUHKAN
// ==================================================

// Mengambil daftar tema map dari constants.ts.
// Di dalamnya terdapat lima tema map permainan.
import { MAP_THEMES } from "../utils/constants";

// Mengambil interface MapTheme untuk menentukan
// struktur data tema map yang digunakan.
import type { MapTheme } from "./types";


// ==================================================
// 2. CLASS MAPMANAGER
// ==================================================

// Class MapManager digunakan untuk mengatur pergantian map
// dan menggambar background permainan menggunakan Canvas API.
export class MapManager {

  // ==================================================
  // 3. FUNCTION GETTHEME
  // ==================================================

  // Mengambil tema map berdasarkan level permainan.
  getTheme(level: number): MapTheme {

    // Menghitung index map berdasarkan level.
    // Level 1 menggunakan index 0, level 2 index 1, dan seterusnya.
    // Operator % (modulo) membuat urutan kembali ke awal
    // setelah semua map digunakan.
    const index = (level - 1) % MAP_THEMES.length;

    // Mengembalikan tema map sesuai index yang diperoleh.
    return MAP_THEMES[index];
  }


  // ==================================================
  // 4. FUNCTION DRAW
  // ==================================================

  // Function draw digunakan untuk menggambar background permainan.
  // Parameter:
  // ctx    = context Canvas untuk menggambar.
  // width  = lebar area Canvas.
  // height = tinggi area Canvas.
  // level  = level permainan untuk menentukan tema map.
  draw(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    level: number
  ): void {

    // Mengambil tema map sesuai level permainan.
    const theme = this.getTheme(level);


    // ==================================================
    // 5. MENGGAMBAR LANGIT DAN TANAH
    // ==================================================

    // Mengatur warna langit sesuai tema map.
    ctx.fillStyle = theme.sky;

    // Menggambar background langit memenuhi seluruh Canvas.
    ctx.fillRect(0, 0, width, height);

    // Mengatur warna bukit sesuai tema map.
    ctx.fillStyle = theme.hill;

    // Memulai jalur gambar baru.
    ctx.beginPath();

    // Menggambar bukit pertama berbentuk oval.
    // Posisi dan ukuran dihitung berdasarkan lebar dan tinggi Canvas.
    ctx.ellipse(
      width * 0.22,
      height * 0.82,
      260,
      85,
      0,
      0,
      Math.PI * 2
    );

    // Menggambar bukit kedua berbentuk oval.
    ctx.ellipse(
      width * 0.78,
      height * 0.84,
      300,
      95,
      0,
      0,
      Math.PI * 2
    );

    // Memberikan warna pada kedua bentuk bukit.
    ctx.fill();

    // Mengatur warna tanah sesuai tema map.
    ctx.fillStyle = theme.ground;

    // Menggambar tanah pada bagian bawah Canvas.
    // Tinggi tanah adalah 78 pixel.
    ctx.fillRect(0, height - 78, width, 78);


    // ==================================================
    // 6. MENGGAMBAR MATAHARI
    // ==================================================

    // Menggunakan warna aksen dari tema map.
    ctx.fillStyle = theme.accent;

    // Mengatur tingkat transparansi matahari sebesar 75%.
    ctx.globalAlpha = 0.75;

    // Memulai jalur gambar baru.
    ctx.beginPath();

    // Membuat matahari berbentuk lingkaran.
    // Posisi matahari berada di kanan atas Canvas.
    ctx.arc(
      width - 90,
      75,
      34,
      0,
      Math.PI * 2
    );

    // Memberikan warna pada bentuk matahari.
    ctx.fill();

    // Mengembalikan transparansi menjadi normal (100%).
    ctx.globalAlpha = 1;


    // ==================================================
    // 7. MENGGAMBAR POHON
    // ==================================================

    // Memanggil function drawTree untuk menggambar pohon
    // di bagian kiri Canvas.
    this.drawTree(ctx, 80, height - 78, theme.accent, 0.9);

    // Menggambar pohon kedua di bagian kanan Canvas.
    // Nilai 1.1 membuat pohon kanan sedikit lebih besar.
    this.drawTree(ctx, width - 80, height - 78, theme.accent, 1.1);


    // ==================================================
    // 8. MENGGAMBAR GARIS TANAH
    // ==================================================

    // Menentukan warna garis tanah dengan transparansi.
    ctx.fillStyle = "rgba(35, 62, 42, 0.12)";

    // Menggambar garis tipis pada bagian atas tanah
    // sebagai pembatas antara bukit dan tanah.
    ctx.fillRect(0, height - 78, width, 4);
  }


  // ==================================================
  // 9. FUNCTION DRAWTREE
  // ==================================================

  // Function drawTree digunakan untuk menggambar pohon.
  // Function ini bersifat private karena hanya digunakan
  // di dalam class MapManager.
  //
  // Parameter:
  // ctx     = context Canvas.
  // x       = posisi horizontal pohon.
  // groundY = posisi tanah tempat pohon berdiri.
  // color   = warna daun pohon.
  // scale   = ukuran atau skala pohon.
  private drawTree(
    ctx: CanvasRenderingContext2D,
    x: number,
    groundY: number,
    color: string,
    scale: number
  ): void {

    // Menyimpan kondisi Canvas sebelum menggambar pohon.
    ctx.save();

    // Memindahkan titik koordinat gambar ke posisi pohon.
    ctx.translate(x, groundY);

    // Mengatur ukuran pohon berdasarkan nilai scale.
    // Nilai lebih besar membuat pohon terlihat lebih besar.
    ctx.scale(scale, scale);


    // ==================================================
    // 10. MENGGAMBAR BATANG POHON
    // ==================================================

    // Mengatur warna batang pohon menjadi cokelat.
    ctx.fillStyle = "#79543a";

    // Menggambar batang pohon berbentuk persegi panjang.
    // Posisi batang berada di tengah dan menempel pada tanah.
    ctx.fillRect(-7, -55, 14, 55);


    // ==================================================
    // 11. MENGGAMBAR DAUN POHON
    // ==================================================

    // Mengatur warna daun sesuai warna aksen tema map.
    ctx.fillStyle = color;

    // Memulai jalur gambar daun.
    ctx.beginPath();

    // Membuat lingkaran pertama sebagai bagian atas daun.
    ctx.arc(0, -66, 28, 0, Math.PI * 2);

    // Membuat lingkaran kedua di sisi kiri daun.
    ctx.arc(-18, -49, 19, 0, Math.PI * 2);

    // Membuat lingkaran ketiga di sisi kanan daun.
    ctx.arc(18, -49, 19, 0, Math.PI * 2);

    // Mengisi seluruh bentuk daun dengan warna yang ditentukan.
    ctx.fill();


    // ==================================================
    // 12. MENGEMBALIKAN KONDISI CANVAS
    // ==================================================

    // Mengembalikan kondisi Canvas seperti sebelum pohon digambar.
    // Tujuannya agar perubahan posisi dan skala pohon
    // tidak memengaruhi gambar objek lainnya.
    ctx.restore();
  }
}